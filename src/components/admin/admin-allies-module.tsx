"use client"

import React, {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { createPortal } from "react-dom"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  MessageCircle,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react"
import {
  ALLY_ACCENT_OPTIONS,
  ALLY_ICON_OPTIONS,
  DEFAULT_ALLY_WHATSAPP_MESSAGE,
  buildAllyWhatsAppHref,
  type AllyAccent,
  type AllyIconName,
  type AllyPartner,
} from "@/data/allies"
import { AllyIcon } from "@/components/allies/ally-icon"
import { Button } from "@/components/ui/button"

interface AllyFormState {
  isEditing: boolean
  id: string
  name: string
  category: string
  description: string
  whatsappInput: string
  whatsappMessage: string
  ctaLabel: string
  accent: AllyAccent
  icon: AllyIconName
}

const EMPTY_ALLY_FORM: AllyFormState = {
  isEditing: false,
  id: "",
  name: "",
  category: "",
  description: "",
  whatsappInput: "",
  whatsappMessage: DEFAULT_ALLY_WHATSAPP_MESSAGE,
  ctaLabel: "",
  accent: "sky",
  icon: "sparkles",
}

const ALLY_ACCENT_CARD_CLASS: Record<AllyAccent, string> = {
  pink: "da-admin-ally-card da-admin-ally-card--pink",
  sky: "da-admin-ally-card da-admin-ally-card--sky",
  peach: "da-admin-ally-card da-admin-ally-card--peach",
  lavender: "da-admin-ally-card da-admin-ally-card--lavender",
}

const ALLY_SWATCH_CLASS: Record<AllyAccent, string> = {
  pink: "da-admin-swatch da-admin-swatch--pink",
  sky: "da-admin-swatch da-admin-swatch--sky",
  peach: "da-admin-swatch da-admin-swatch--peach",
  lavender: "da-admin-swatch da-admin-swatch--lavender",
}

const ALLY_PREVIEW_CLASS: Record<AllyAccent, string> = {
  pink: "da-admin-ally-preview da-admin-ally-card--pink",
  sky: "da-admin-ally-preview da-admin-ally-card--sky",
  peach: "da-admin-ally-preview da-admin-ally-card--peach",
  lavender: "da-admin-ally-preview da-admin-ally-card--lavender",
}

interface AdminAlliesModuleProps {
  onShowToast: (type: "ok" | "err", text: string) => void
  onCountChange?: (count: number) => void
  onSessionExpired?: () => void
  createTrigger?: number
}

export function AdminAlliesModule({
  onShowToast,
  onCountChange,
  onSessionExpired,
  createTrigger = 0,
}: AdminAlliesModuleProps) {
  const [allies, setAllies] = useState<AllyPartner[]>([])
  const [deletedBaseAllies, setDeletedBaseAllies] = useState<AllyPartner[]>([])
  const [customIds, setCustomIds] = useState<string[]>([])
  const [modifiedIds, setModifiedIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [busyId, setBusyId] = useState<string | null>(null)

  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<AllyFormState>(EMPTY_ALLY_FORM)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState("")
  const [allyToDelete, setAllyToDelete] = useState<AllyPartner | null>(null)

  const callbacksRef = useRef({
    onShowToast,
    onCountChange,
    onSessionExpired,
  })
  callbacksRef.current = { onShowToast, onCountChange, onSessionExpired }

  const fetchAllies = useCallback(async (silent = false) => {
    if (!silent) setLoading(true)
    try {
      const res = await fetch("/api/admin/allies", { cache: "no-store" })
      if (!res.ok) {
        if (res.status === 401) callbacksRef.current.onSessionExpired?.()
        return
      }
      const data = (await res.json()) as {
        allies: AllyPartner[]
        deletedBaseAllies: AllyPartner[]
        customIds: string[]
        modifiedIds: string[]
      }
      const list = data.allies ?? []
      setAllies(list)
      setDeletedBaseAllies(data.deletedBaseAllies ?? [])
      setCustomIds(data.customIds ?? [])
      setModifiedIds(data.modifiedIds ?? [])
      callbacksRef.current.onCountChange?.(list.length)
    } catch {
      if (!silent) {
        callbacksRef.current.onShowToast(
          "err",
          "No se pudo cargar la lista de aliados."
        )
      }
    } finally {
      if (!silent) setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAllies(false)
  }, [fetchAllies])

  useEffect(() => {
    if (!modalOpen && !allyToDelete) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false)
        setAllyToDelete(null)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [modalOpen, allyToDelete])

  const openCreateModal = useCallback(() => {
    setFormError("")
    setForm(EMPTY_ALLY_FORM)
    setModalOpen(true)
  }, [])

  const prevCreateTriggerRef = useRef(createTrigger)

  useEffect(() => {
    if (createTrigger > prevCreateTriggerRef.current) {
      prevCreateTriggerRef.current = createTrigger
      openCreateModal()
    }
  }, [createTrigger, openCreateModal])

  const openEditModal = (ally: AllyPartner) => {
    setFormError("")
    setForm({
      isEditing: true,
      id: ally.id,
      name: ally.name,
      category: ally.category,
      description: ally.description,
      whatsappInput: ally.whatsappInput,
      whatsappMessage: ally.whatsappMessage,
      ctaLabel: ally.ctaLabel,
      accent: ally.accent,
      icon: ally.icon,
    })
    setModalOpen(true)
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    setFormError("")
    setSaving(true)

    try {
      const res = await fetch("/api/admin/allies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: form.isEditing ? form.id : undefined,
          name: form.name,
          category: form.category,
          description: form.description,
          whatsappInput: form.whatsappInput,
          whatsappMessage: form.whatsappMessage,
          ctaLabel: form.ctaLabel,
          accent: form.accent,
          icon: form.icon,
        }),
      })

      const data = (await res.json()) as {
        ok?: boolean
        ally?: AllyPartner
        error?: string
      }

      if (!res.ok || !data.ok) {
        if (res.status === 401) onSessionExpired?.()
        setFormError(data.error || "No se pudo guardar el aliado.")
        return
      }

      await fetchAllies(true)
      setModalOpen(false)
      onShowToast(
        "ok",
        form.isEditing
          ? `Aliado «${form.name.trim()}» actualizado en el Home.`
          : `Nuevo aliado «${form.name.trim()}» publicado en el Home.`
      )
    } catch {
      setFormError("Error de conexión al guardar el aliado.")
    } finally {
      setSaving(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!allyToDelete) return
    const target = allyToDelete
    setAllyToDelete(null)
    setBusyId(target.id)

    try {
      const res = await fetch(
        `/api/admin/allies?id=${encodeURIComponent(target.id)}`,
        { method: "DELETE" }
      )
      if (!res.ok) {
        if (res.status === 401) onSessionExpired?.()
        onShowToast("err", "No se pudo eliminar el aliado.")
        return
      }
      await fetchAllies(true)
      onShowToast("ok", `Aliado «${target.name}» retirado del sitio web.`)
    } catch {
      onShowToast("err", "Error de conexión al eliminar el aliado.")
    } finally {
      setBusyId(null)
    }
  }

  const handleRestoreBase = async (ally: AllyPartner) => {
    setBusyId(ally.id)
    try {
      const res = await fetch("/api/admin/allies", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "restore", id: ally.id }),
      })
      if (!res.ok) {
        if (res.status === 401) onSessionExpired?.()
        onShowToast("err", "No se pudo restaurar el aliado.")
        return
      }
      await fetchAllies(true)
      onShowToast("ok", `Aliado «${ally.name}» restaurado a su versión base.`)
    } catch {
      onShowToast("err", "Error de conexión al restaurar el aliado.")
    } finally {
      setBusyId(null)
    }
  }

  const handleMoveOrder = async (index: number, direction: -1 | 1) => {
    const swapIdx = index + direction
    if (swapIdx < 0 || swapIdx >= allies.length) return
    const nextList = [...allies]
    const [moved] = nextList.splice(index, 1)
    nextList.splice(swapIdx, 0, moved)

    setAllies(nextList)
    setBusyId(moved.id)
    try {
      const res = await fetch("/api/admin/allies", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "reorder",
          orderedIds: nextList.map((a) => a.id),
        }),
      })
      if (!res.ok) {
        if (res.status === 401) onSessionExpired?.()
        await fetchAllies(true)
        onShowToast("err", "No se pudo actualizar el orden.")
        return
      }
      onShowToast("ok", "Orden de aliados actualizado en el Home.")
    } catch {
      await fetchAllies(true)
      onShowToast("err", "Error de conexión al reordenar.")
    } finally {
      setBusyId(null)
    }
  }

  const filteredAllies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return allies
    return allies.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
    )
  }, [allies, searchQuery])

  const previewCtaLabel =
    form.ctaLabel.trim() ||
    (form.name.trim() ? `WhatsApp ${form.name.trim()}` : "WhatsApp Aliado")

  return (
    <div className="da-admin-allies">
      <div className="da-admin-allies__toolbar">
        <div className="da-admin-allies__summary">
          <h2 className="da-admin-allies__heading">Nuestros aliados</h2>
          <p className="da-admin-allies__sub">
            {allies.length === 1
              ? "1 aliado visible antes del pie de página en el Home."
              : `${allies.length} aliados visibles antes del pie de página en el Home.`}
          </p>
        </div>

        <div className="da-admin-allies__controls">
          <label className="da-admin-allies__search-wrap">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre o rubro..."
              aria-label="Buscar aliados"
              className="da-admin-allies__search"
            />
          </label>
          <Button
            type="button"
            variant="primary"
            onClick={openCreateModal}
            className="da-admin-allies__primary-btn"
          >
            <Plus size={17} aria-hidden="true" />
            <span>Agregar aliado</span>
          </Button>
        </div>
      </div>

      {loading && allies.length === 0 ? (
        <div className="da-admin-allies__empty">
          Cargando aliados registrados...
        </div>
      ) : filteredAllies.length === 0 ? (
        <div className="da-admin-allies__empty">
          <p>
            {searchQuery.trim()
              ? "No hay aliados que coincidan con tu búsqueda."
              : "Aún no hay aliados activos en la página principal."}
          </p>
          {!searchQuery.trim() && (
            <Button
              type="button"
              variant="primary"
              onClick={openCreateModal}
              className="da-admin-allies__primary-btn"
            >
              <Plus size={17} aria-hidden="true" />
              <span>Agregar primer aliado</span>
            </Button>
          )}
        </div>
      ) : (
        <div className="da-admin-allies__grid">
          {filteredAllies.map((ally) => {
            const realIndex = allies.findIndex((item) => item.id === ally.id)
            const isModified = modifiedIds.includes(ally.id)
            const isCustom = customIds.includes(ally.id)
            const isBusy = busyId === ally.id
            const fullWhatsAppUrl = buildAllyWhatsAppHref(
              ally.whatsappInput,
              ally.whatsappMessage
            )

            return (
              <article
                key={ally.id}
                className={ALLY_ACCENT_CARD_CLASS[ally.accent]}
              >
                <div className="da-admin-ally-card__head">
                  <span className="da-admin-ally-card__icon">
                    <AllyIcon name={ally.icon} size={20} />
                  </span>
                  <div className="da-admin-ally-card__badges">
                    <span className="da-admin-ally-card__category">
                      {ally.category}
                    </span>
                    {isCustom && (
                      <span className="da-admin-ally-card__tag">Nuevo</span>
                    )}
                    {isModified && !isCustom && (
                      <span className="da-admin-ally-card__tag">Editado</span>
                    )}
                  </div>
                </div>

                <div className="da-admin-ally-card__content">
                  <h3 className="da-admin-ally-card__name">{ally.name}</h3>
                  <p className="da-admin-ally-card__desc">{ally.description}</p>
                  <p className="da-admin-ally-card__msg">
                    Mensaje: «{ally.whatsappMessage || "Sin mensaje predeterminado"}»
                  </p>
                  <a
                    href={fullWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="da-admin-ally-card__test-link"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>Probar botón ({ally.ctaLabel})</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>

                <div className="da-admin-ally-card__actions">
                  <div className="da-admin-ally-card__order">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      disabled={isBusy || realIndex <= 0 || Boolean(searchQuery.trim())}
                      onClick={() => handleMoveOrder(realIndex, -1)}
                      aria-label={`Subir posición de ${ally.name}`}
                      className="da-admin-icon-btn"
                    >
                      <ArrowUp size={16} aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      disabled={
                        isBusy ||
                        realIndex < 0 ||
                        realIndex >= allies.length - 1 ||
                        Boolean(searchQuery.trim())
                      }
                      onClick={() => handleMoveOrder(realIndex, 1)}
                      aria-label={`Bajar posición de ${ally.name}`}
                      className="da-admin-icon-btn"
                    >
                      <ArrowDown size={16} aria-hidden="true" />
                    </Button>
                  </div>

                  <div className="da-admin-ally-card__main-btns">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={isBusy}
                      onClick={() => openEditModal(ally)}
                      className="da-admin-secondary-btn"
                    >
                      <Pencil size={15} aria-hidden="true" />
                      <span>Editar</span>
                    </Button>
                    {isModified && !isCustom && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        disabled={isBusy}
                        onClick={() => handleRestoreBase(ally)}
                        aria-label={`Restaurar versión original de ${ally.name}`}
                        className="da-admin-icon-btn"
                      >
                        <RotateCcw size={15} aria-hidden="true" />
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="pink"
                      disabled={isBusy}
                      onClick={() => setAllyToDelete(ally)}
                      aria-label={`Eliminar aliado ${ally.name}`}
                      className="da-admin-danger-btn"
                    >
                      <Trash2 size={15} aria-hidden="true" />
                      <span>Eliminar</span>
                    </Button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {deletedBaseAllies.length > 0 && (
        <section
          className="da-admin-allies__deleted"
          aria-label="Aliados iniciales eliminados"
        >
          <p className="da-admin-allies__deleted-title">
            Aliados iniciales retirados ({deletedBaseAllies.length})
          </p>
          <div className="da-admin-allies__deleted-list">
            {deletedBaseAllies.map((ally) => (
              <div key={ally.id} className="da-admin-allies__deleted-chip">
                <span>
                  {ally.name} ({ally.category})
                </span>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={busyId === ally.id}
                  onClick={() => handleRestoreBase(ally)}
                  className="da-admin-restore-btn"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Restaurar</span>
                </Button>
              </div>
            ))}
          </div>
        </section>
      )}

      {modalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="da-ally-modal-title"
            className="da-admin-modal-backdrop"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="da-admin-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="da-admin-modal__header">
                <div>
                  <h3 id="da-ally-modal-title" className="da-admin-modal__title">
                    {form.isEditing ? "Editar aliado" : "Nuevo aliado"}
                  </h3>
                  <p className="da-admin-modal__subtitle">
                    Se publicará en la sección Nuestros aliados del Home.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setModalOpen(false)}
                  aria-label="Cerrar ventana"
                  className="da-admin-icon-btn"
                >
                  <X size={18} aria-hidden="true" />
                </Button>
              </div>

              {formError && (
                <div role="alert" className="da-admin-alert-err">
                  {formError}
                </div>
              )}

              <form onSubmit={handleSave} className="da-admin-modal__form">
                <div className="da-admin-form-grid">
                  <div className="da-admin-field">
                    <label htmlFor="ally-name">Nombre del negocio</label>
                    <input
                      id="ally-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Ej: KM Eventos"
                    />
                  </div>

                  <div className="da-admin-field">
                    <label htmlFor="ally-category">Rubro o categoría</label>
                    <input
                      id="ally-category"
                      type="text"
                      required
                      value={form.category}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          category: e.target.value,
                        }))
                      }
                      placeholder="Ej: Decoración, Snacks Corporativos"
                    />
                  </div>
                </div>

                <div className="da-admin-field">
                  <label htmlFor="ally-description">Descripción breve</label>
                  <textarea
                    id="ally-description"
                    rows={2}
                    required
                    value={form.description}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Resume en 1 o 2 líneas el servicio que ofrece este aliado."
                  />
                </div>

                <div className="da-admin-form-grid">
                  <div className="da-admin-field">
                    <label htmlFor="ally-whatsapp">
                      Número o enlace de WhatsApp
                    </label>
                    <input
                      id="ally-whatsapp"
                      type="text"
                      required
                      value={form.whatsappInput}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          whatsappInput: e.target.value,
                        }))
                      }
                      placeholder="Ej: 997 182 458 o https://wa.me/51997182458"
                    />
                    <span className="da-admin-field__hint">
                      Acepta número peruano de 9 dígitos o enlace wa.me.
                    </span>
                  </div>

                  <div className="da-admin-field">
                    <label htmlFor="ally-cta-label">
                      Texto del botón (opcional)
                    </label>
                    <input
                      id="ally-cta-label"
                      type="text"
                      value={form.ctaLabel}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          ctaLabel: e.target.value,
                        }))
                      }
                      placeholder={
                        form.name.trim()
                          ? `WhatsApp ${form.name.trim()}`
                          : "Ej: WhatsApp KM Eventos"
                      }
                    />
                  </div>
                </div>

                <div className="da-admin-field">
                  <label htmlFor="ally-wa-message">
                    Mensaje predeterminado de WhatsApp
                  </label>
                  <textarea
                    id="ally-wa-message"
                    rows={2}
                    value={form.whatsappMessage}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        whatsappMessage: e.target.value,
                      }))
                    }
                    placeholder="Buen día, los contacto desde la web de Diamante Azul..."
                  />
                </div>

                <div className="da-admin-form-grid">
                  <div className="da-admin-field">
                    <span className="da-admin-field__label">Color pastel</span>
                    <div className="da-admin-swatches">
                      {ALLY_ACCENT_OPTIONS.map((opt) => (
                        <Button
                          key={opt.value}
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setForm((prev) => ({ ...prev, accent: opt.value }))
                          }
                          aria-pressed={form.accent === opt.value}
                          className={`${ALLY_SWATCH_CLASS[opt.value]}${
                            form.accent === opt.value
                              ? " da-admin-swatch--active"
                              : ""
                          }`}
                        >
                          {opt.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="da-admin-field">
                    <label htmlFor="ally-icon">Ícono del rubro</label>
                    <select
                      id="ally-icon"
                      value={form.icon}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          icon: e.target.value as AllyIconName,
                        }))
                      }
                    >
                      {ALLY_ICON_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={ALLY_PREVIEW_CLASS[form.accent]}>
                  <div className="da-admin-ally-card__head">
                    <span className="da-admin-ally-card__icon">
                      <AllyIcon name={form.icon} size={19} />
                    </span>
                    <span className="da-admin-ally-card__category">
                      {form.category.trim() || "Rubro"}
                    </span>
                  </div>
                  <p className="da-admin-ally-preview__name">
                    {form.name.trim() || "Nombre del aliado"}
                  </p>
                  <p className="da-admin-ally-preview__desc">
                    {form.description.trim() ||
                      "Vista previa de la tarjeta en la página Home."}
                  </p>
                  <span className="da-admin-ally-preview__cta">
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>{previewCtaLabel}</span>
                  </span>
                </div>

                <div className="da-admin-modal__footer">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setModalOpen(false)}
                    className="da-admin-secondary-btn"
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={saving}
                    className="da-admin-allies__primary-btn"
                  >
                    {saving
                      ? "Guardando..."
                      : form.isEditing
                        ? "Guardar cambios"
                        : "Publicar aliado"}
                  </Button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      {allyToDelete &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="da-ally-delete-title"
            className="da-admin-modal-backdrop"
            onClick={() => setAllyToDelete(null)}
          >
            <div
              className="da-admin-modal da-admin-modal--narrow"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 id="da-ally-delete-title" className="da-admin-modal__title">
                ¿Eliminar a {allyToDelete.name}?
              </h3>
              <p className="da-admin-modal__subtitle">
                Dejará de aparecer en la sección Nuestros aliados del sitio web.
              </p>
              <div className="da-admin-modal__footer">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setAllyToDelete(null)}
                  className="da-admin-secondary-btn"
                >
                  Cancelar
                </Button>
                <Button
                  type="button"
                  variant="pink"
                  onClick={handleConfirmDelete}
                  className="da-admin-danger-solid-btn"
                >
                  Sí, eliminar aliado
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}
