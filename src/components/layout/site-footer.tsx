"use client"

import Link from "next/link"
import { buildWhatsAppUrl, SOCIAL_LINKS } from "@/data/packages"
import { useCity } from "@/lib/city-context"

export function SiteFooter() {
  const { cityConfig } = useCity()

  return (
    <>
      <footer id="contactanos" className="hbf-footer">
        <div className="hbf-footer__shell hbf-footer__inner">
          <div className="hbf-footer__main">
            <div className="hbf-footer__info">
              <nav
                className="hbf-footer__nav"
                aria-label="Enlaces de pie de página"
              >
                <ul className="hbf-footer__links">
                  <li>
                    <Link href={`${cityConfig.homePath}#hbr-home-range`}>
                      Todos los Paquetes
                    </Link>
                  </li>
                  <li>
                    <Link href="/quienes-somos">Quiénes Somos</Link>
                  </li>
                  <li>
                    <Link href="/faqs">FAQs</Link>
                  </li>
                  <li>
                    <Link href="/contactanos">Contáctanos</Link>
                  </li>
                </ul>
              </nav>

              <div className="hbf-footer__reassurance">
                <div className="hbf-footer__safety hbf-footer__standards">
                  <div className="hbf-footer__standards-badge">
                    CE · EN71 · SAFE
                  </div>
                  <div>
                    <p className="hbf-footer__safety-title hbf-footer__standards-title">
                      Hecho para días felices en casa
                    </p>
                    <p className="hbf-footer__safety-copy hbf-footer__standards-copy">
                      Nuestros castillos inflables cumplen estándares de
                      seguridad infantil, costuras reforzadas y desinfección
                      certificada antes de cada evento.
                    </p>
                  </div>
                </div>
              </div>

              <div className="hbf-footer__socials">
                <span className="hbf-footer__social-label">Síguenos</span>
                <a
                  className="hbf-footer__social"
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  IG
                </a>
                <a
                  className="hbf-footer__social"
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                >
                  TK
                </a>
                <a
                  className="hbf-footer__social"
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  FB
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal */}
          <div className="hbf-footer__bottom">
            <span>
              © 2026 Diamante Azul — Alquiler de Inflables y Eventos en Lima y
              Arequipa. Todos los derechos reservados.
            </span>
            <nav className="hbf-footer__legal" aria-label="Información legal">
              <Link href="/politica-de-privacidad">Política de Privacidad</Link>
              <Link href="/terminos-y-condiciones">Términos y Condiciones</Link>
            </nav>
          </div>
        </div>
      </footer>

      {/* Floating Chat / WhatsApp Launcher (#hbr-chat-tab) */}
      <a
        id="hbr-chat-tab"
        href={buildWhatsAppUrl(
          `Buen día, quisiera orientación para elegir un inflable en ${cityConfig.name}.`
        )}
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span className="hbr-chat-tab__label">¿Te ayudamos?</span>
      </a>
    </>
  )
}
