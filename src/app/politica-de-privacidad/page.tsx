import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title:
    "Política de Privacidad | Diamante Azul — Alquiler de Inflables Pastel en Lima",
  description:
    "Política de Privacidad y Tratamiento de Datos Personales de Diamante Azul conforme a la Ley N° 29733 (Ley de Protección de Datos Personales del Perú) y su Reglamento (D.S. N° 003-2013-JUS).",
}

export default function PoliticaDePrivacidadPage() {
  return (
    <main className="hb-legal-page" id="politica-privacidad-page">
      <div className="hb-legal-shell">
        <article className="hb-legal" aria-labelledby="hb-privacy-title">
          <header className="hb-legal__header">
            <p className="hb-legal__eyebrow">Los detalles</p>
            <h1 id="hb-privacy-title">Política de Privacidad</h1>
            <p className="hb-legal__summary">
              La parte legal importante... ¡asegúrate de leerla con tranquilidad!
            </p>
            <p className="hb-legal__updated">
              Última actualización{" "}
              <time dateTime="2026-11-06">6 de noviembre de 2026</time>
            </p>
          </header>

          <div className="hb-legal__body">
            <p>
              El presente aviso de privacidad de <strong>Diamante Azul</strong>{" "}
              (en adelante, la «<strong>Empresa</strong>», «
              <strong>nosotros</strong>», «<strong>nos</strong>» o «
              <strong>nuestro</strong>»), describe cómo y por qué recopilamos,
              almacenamos, conservamos, utilizamos y/o compartimos («
              <strong>tratamos</strong>») tus datos personales en estricto
              cumplimiento de la{" "}
              <strong>
                Ley N° 29733 — Ley de Protección de Datos Personales del Perú
              </strong>
              , su Reglamento aprobado por{" "}
              <strong>Decreto Supremo N° 003-2013-JUS</strong> y la Directiva de
              Seguridad de la Información emitida por la Autoridad Nacional de
              Protección de Datos Personales (ANPDP), cuando utilizas nuestros
              servicios («<strong>Servicios</strong>»), tales como cuando:
            </p>
            <ul>
              <li>
                Visitas nuestro sitio web en{" "}
                <Link href="/">https://somosdiamanteazul.com</Link>, o cualquier
                página o canal digital nuestro que enlace a esta Política de
                Privacidad
              </li>
              <li>
                Interactúas con nosotros para cotizar, reservar paquetes de
                alquiler de castillos inflables («Los Inflables»), coordinar la
                entrega e instalación en tu domicilio o evento en Lima, o
                participar en nuestras comunicaciones, promociones o eventos
              </li>
            </ul>
            <p>
              <strong>¿Tienes dudas o consultas? </strong>La lectura de esta
              Política de Privacidad te ayudará a comprender tus derechos sobre
              tus datos personales (Derechos ARCO) y las opciones que tienes
              como titular de la información. Si no estás de acuerdo con
              nuestras políticas y prácticas, por favor abstente de utilizar
              nuestros Servicios. Si aún tienes alguna pregunta o consulta,
              escríbenos a{" "}
              <a href="mailto:Diamanteazulaqp@gmail.com">
                Diamanteazulaqp@gmail.com
              </a> o a
              través de nuestra página de{" "}
              <Link href="/contactanos">Contáctanos</Link>.
            </p>

            <h2>1. ¿QUÉ INFORMACIÓN PERSONAL RECOPILAMOS?</h2>
            <h3>Información personal que nos proporcionas directamente</h3>
            <p>
              <strong>En resumen: </strong>Recopilamos los datos personales que
              nos proporcionas de manera libre y voluntaria al cotizar, reservar
              un inflable o comunicarte con nosotros.
            </p>
            <p>
              Recopilamos información personal que nos entregas voluntariamente
              cuando solicitas una cotización en los Servicios, expresas interés
              en obtener información sobre nuestros paquetes de alquiler de
              castillos inflables pastel, suscribes tu correo o número de
              WhatsApp en nuestro boletín, completas el formulario de contacto o
              te comunicas con nuestro equipo de atención.
            </p>
            <p>
              <strong>Información personal proporcionada por ti.</strong> Los
              datos personales que recopilamos dependen del contexto de tu
              interacción con nosotros y con los Servicios, las elecciones que
              realizas y los paquetes o funciones que solicitas. Los datos
              personales que podemos recopilar incluyen los siguientes:
            </p>
            <ul>
              <li>nombres y apellidos completos del contratante</li>
              <li>
                número de documento de identidad (DNI, Carné de Extranjería o
                RUC para la emisión de comprobantes de pago electrónicos según
                normativa SUNAT)
              </li>
              <li>números de teléfono móvil y WhatsApp</li>
              <li>direcciones de correo electrónico</li>
              <li>
                dirección exacta del domicilio o local del evento en Lima
                Metropolitana (para evaluación de acceso, entrega, instalación y
                recojo del inflable)
              </li>
              <li>
                dirección de facturación y datos para emisión de boleta o
                factura electrónica
              </li>
              <li>
                detalles logísticos del evento (fecha, horario, tipo de
                superficie interior o exterior, medidas referenciales y
                fotografías opcionales del espacio enviadas voluntariamente)
              </li>
            </ul>
            <p>
              <strong>Información sensible.</strong> No solicitamos ni tratamos
              datos personales sensibles en los términos del artículo 2, numeral
              5 de la Ley N° 29733 (tales como origen racial, ingresos
              económicos, opiniones políticas, convicciones religiosas o datos
              de salud).
            </p>
            <p>
              <strong>Datos de pago.</strong> Podemos recopilar los datos y
              constancias necesarias para validar y procesar el pago de tu
              reserva cuando contratas nuestros Servicios, tales como número de
              operación, constancias de transferencia bancaria (BCP, Interbank),
              billeteras digitales (Yape, Plin) o pasarelas de pago autorizadas
              en el Perú. Diamante Azul no almacena números completos de
              tarjetas de crédito o débito ni códigos de seguridad (CVV) en sus
              servidores.
            </p>
            <p>
              Toda la información personal que nos proporciones debe ser veraz,
              completa, exacta y actualizada, conforme al principio de calidad
              establecido en el artículo 8 de la Ley N° 29733, debiendo
              notificarnos cualquier cambio relevante para la correcta
              ejecución de tu reserva.
            </p>

            <h3>Información recopilada automáticamente</h3>
            <p>
              <strong>En resumen: </strong>Cierta información técnica —como tu
              dirección de Protocolo de Internet (IP) y las características de
              tu navegador y dispositivo— se recopila automáticamente cuando
              visitas nuestros Servicios.
            </p>
            <p>
              Recopilamos automáticamente determinada información técnica cuando
              visitas, utilizas o navegas por nuestro sitio web. Esta
              información no revela tu identidad específica (como tu nombre o
              datos de contacto directos), pero puede incluir información sobre
              el dispositivo y el uso, como tu dirección IP, características del
              navegador y del dispositivo, sistema operativo, preferencias de
              idioma, URLs de referencia, país, ubicación aproximada en Lima o
              el Perú, información sobre cómo y cuándo utilizas nuestros
              Servicios y otros datos técnicos. Esta información se necesita
              principalmente para mantener la seguridad y el funcionamiento de
              nuestro sitio web, así como para fines de análisis interno y
              mejora de experiencia.
            </p>
            <p>
              Al igual que muchas empresas digitales, también recopilamos
              información a través de cookies y tecnologías similares.
            </p>
            <p>La información que recopilamos automáticamente incluye:</p>
            <ul>
              <li>
                Datos de registro y uso (Log and Usage Data). Son datos
                relacionados con el servicio, diagnóstico, uso y rendimiento que
                nuestros servidores recopilan automáticamente cuando accedes o
                utilizas nuestros Servicios y que registramos en archivos de
                actividad, incluyendo marcas de fecha y hora, páginas y paquetes
                visualizados, búsquedas internas y estabilidad del sitio.
              </li>
              <li>
                Datos del dispositivo (Device Data). Recopilamos datos sobre la
                computadora, teléfono móvil, tablet u otro dispositivo que
                utilices para acceder a nuestros Servicios, como tipo de
                navegador, modelo de hardware, proveedor de servicios de
                Internet y sistema operativo.
              </li>
              <li>
                Datos de ubicación aproximada (Location Data). Podemos recopilar
                información imprecisa sobre la ubicación de tu dispositivo
                (basada en tu dirección IP) para mostrar información relevante
                sobre nuestra cobertura de entrega e instalación en los
                distritos de Lima Metropolitana. Puedes desactivar el acceso a
                la ubicación en la configuración de tu navegador o dispositivo
                en cualquier momento.
              </li>
            </ul>

            <h2>2. ¿CÓMO Y PARA QUÉ PROCESAMOS TU INFORMACIÓN?</h2>
            <p>
              <strong>En resumen: </strong>Tratamos tu información para cotizar,
              programar, entregar e instalar nuestros castillos inflables,
              comunicarnos contigo, asegurar la calidad y seguridad del
              servicio, prevenir fraudes y cumplir con las leyes peruanas.
              También podemos tratar tus datos para otras finalidades con tu
              consentimiento previo.
            </p>
            <p>
              <strong>
                Tratamos tus datos personales por diversas razones legítimas,
                dependiendo de cómo interactúes con nuestros Servicios,
                incluyendo:
              </strong>
            </p>
            <ul>
              <li>
                <strong>
                  Para cotizar, prestar y gestionar el servicio de alquiler de
                  inflables.{" "}
                </strong>
                Tratamos tu información para verificar disponibilidad de fechas,
                evaluar que el espacio físico sea apto y seguro, y coordinar el
                traslado, montaje, inflado, desinfección y recojo puntual del
                castillo inflable reservado.
              </li>
              <li>
                <strong>
                  Para responder a tus consultas y brindar soporte al cliente.{" "}
                </strong>
                Tratamos tu información para atender tus mensajes recibidos por
                el formulario web, WhatsApp o correo electrónico, y resolver
                cualquier duda antes, durante y después de tu evento.
              </li>
              <li>
                <strong>
                  Para enviarte información operativa y administrativa.{" "}
                </strong>
                Podemos utilizar tus datos para enviarte confirmaciones de
                reserva, recomendaciones de seguridad de uso infantil, horarios
                de llegada de nuestro personal técnico uniformado y cambios en
                nuestros términos o políticas.
              </li>
              <li>
                <strong>
                  Para gestionar reservas, pagos y facturación electrónica.{" "}
                </strong>
                Tratamos tus datos para registrar pagos, validar depósitos de
                garantía o adelantos, y emitir boletas de venta o facturas
                electrónicas conforme al Reglamento de Comprobantes de Pago de
                la SUNAT.
              </li>
              <li>
                <strong>
                  Para solicitar comentarios y reseñas de tu experiencia.{" "}
                </strong>
                Podemos comunicarnos contigo tras finalizar el alquiler para
                conocer tu nivel de satisfacción con el servicio de Diamante
                Azul.
              </li>
              <li>
                <strong>
                  Para enviarte comunicaciones comerciales, novedades y
                  promociones.{" "}
                </strong>
                Si nos has otorgado tu consentimiento expreso (por ejemplo, al
                unirte a «Nuestra familia feliz» en el boletín del pie de
                página), podremos enviarte información sobre nuevos modelos
                pastel, paquetes de temporada y fechas disponibles. Puedes
                revocar este consentimiento en cualquier momento (consulta «
                <a href="#derechos-arco">
                  ¿CUÁLES SON TUS DERECHOS DE PRIVACIDAD (DERECHOS ARCO)?
                </a>
                » más abajo).
              </li>
              <li>
                <strong>
                  Para identificar tendencias de uso y mejorar nuestros
                  Servicios.{" "}
                </strong>
                Analizamos de forma agregada cómo se navega por nuestro catálogo
                de paquetes para optimizar el diseño, la claridad de las medidas
                y la experiencia de usuario.
              </li>
              <li>
                <strong>
                  Para cumplir obligaciones legales y proteger intereses vitales
                  o de seguridad.{" "}
                </strong>
                Tratamos información cuando sea necesario para atender
                requerimientos de autoridades peruanas (como INDECOPI, SUNAT o
                el Ministerio de Justicia y Derechos Humanos) o para prevenir
                incidentes de seguridad durante la operación del servicio.
              </li>
            </ul>

            <h2>
              3. ¿QUÉ BASES LEGALES SUSTENTAN EL TRATAMIENTO DE TUS DATOS EN EL
              PERÚ?
            </h2>
            <p>
              <strong>En resumen: </strong>Solo tratamos tus datos personales
              cuando contamos con una base legal válida conforme a la{" "}
              <strong>Ley N° 29733</strong> y su Reglamento (
              <strong>D.S. N° 003-2013-JUS</strong>): tu consentimiento libre,
              previo, expreso, informado e inequívoco, la ejecución de una
              relación contractual o el cumplimiento de obligaciones legales en
              el Perú.
            </p>
            <p>
              De acuerdo con la legislación peruana de protección de datos
              personales, nos sustentamos en las siguientes bases legales para
              tratar tu información:
            </p>
            <ul>
              <li>
                <strong>
                  Consentimiento del titular (Artículo 13.5 de la Ley N° 29733).{" "}
                </strong>
                Tratamos tus datos personales cuando nos has otorgado tu
                consentimiento libre, previo, expreso, informado e inequívoco
                para una finalidad determinada (como suscribirte a nuestras
                novedades o enviarnos una consulta). Tienes derecho a revocar tu
                consentimiento en cualquier momento sin efectos retroactivos.
              </li>
              <li>
                <strong>
                  Ejecución de una relación contractual o precontractual
                  (Artículo 14, numeral 5 de la Ley N° 29733).{" "}
                </strong>
                No se requiere consentimiento adicional cuando los datos
                personales sean necesarios para la preparación, celebración y
                ejecución de la reserva o contrato de alquiler de juegos
                inflables solicitado por ti, incluyendo la coordinación de
                entrega, instalación y recojo en domicilio.
              </li>
              <li>
                <strong>
                  Cumplimiento de obligaciones legales (Artículo 14 de la Ley N°
                  29733).{" "}
                </strong>
                Tratamos tu información cuando resulta indispensable para el
                cumplimiento de mandatos legales aplicables a Diamante Azul en
                el Perú, tales como:
                <ul>
                  <li>
                    Emisión y conservación de comprobantes de pago electrónicos
                    ante la Superintendencia Nacional de Aduanas y de
                    Administración Tributaria (SUNAT)
                  </li>
                  <li>
                    Atención de consultas, reclamos o requerimientos conforme a
                    la Ley N° 29571 — Código de Protección y Defensa del
                    Consumidor (INDECOPI)
                  </li>
                  <li>
                    Cumplimiento de disposiciones de la Autoridad Nacional de
                    Protección de Datos Personales (ANPDP)
                  </li>
                </ul>
              </li>
              <li>
                <strong>
                  Salvaguarda de intereses legítimos y seguridad del servicio.{" "}
                </strong>
                Para garantizar la seguridad física de los usuarios durante el
                uso de nuestros castillos inflables y prevenir usos fraudulentos
                de nuestros canales digitales.
              </li>
            </ul>

            <h2>
              4. ¿CUÁNDO Y CON QUIÉN COMPARTIMOS TUS DATOS PERSONALES?
            </h2>
            <p>
              <strong>En resumen: </strong>No vendemos, alquilamos ni
              comercializamos tus datos personales con terceros. Solo
              compartimos información en situaciones específicas descritas en
              esta sección con proveedores que actúan como encargados de
              tratamiento bajo estrictos compromisos de confidencialidad.
            </p>
            <p>
              <strong>
                Proveedores de servicios y encargados de tratamiento.
              </strong>{" "}
              Podemos compartir o encargar el tratamiento de tus datos con
              proveedores externos o contratistas («<strong>terceros</strong>»)
              que prestan servicios técnicos o logísticos en nuestro nombre y
              que requieren acceso estrictamente limitado a dicha información
              para realizar su labor conforme a nuestras instrucciones y a la
              Ley N° 29733. Estos terceros están obligados a proteger los datos
              que tratan en nuestro nombre y a no utilizarlos para fines
              distintos. Las categorías de encargados con los que podemos
              compartir información incluyen:
            </p>
            <ul>
              <li>
                Proveedores de alojamiento web (Web Hosting) e infraestructura
                en la nube (lo cual puede implicar flujo transfronterizo de
                datos hacia servidores seguros ubicados en el exterior, conforme
                al artículo 15 de la Ley N° 29733)
              </li>
              <li>
                Herramientas de comunicación y mensajería de atención al cliente
                (WhatsApp Business y servicios de correo corporativo)
              </li>
              <li>
                Proveedores de facturación electrónica (OSE / PSE autorizados
                por SUNAT) y gestión contable
              </li>
              <li>
                Pasarelas de pago y entidades financieras del sistema bancario
                peruano
              </li>
              <li>
                Personal técnico y logístico acreditado de Diamante Azul
                encargado del transporte, montaje, desinfección y desmontaje de
                los inflables en el lugar del evento
              </li>
              <li>
                Servicios de analítica web y monitoreo de rendimiento del sitio
              </li>
            </ul>
            <p>
              También podríamos compartir tu información personal en las
              siguientes situaciones:
            </p>
            <ul>
              <li>
                <strong>Requerimientos de autoridades competentes.</strong>{" "}
                Cuando sea exigido por mandato legal, judicial o administrativo
                de una entidad pública competente en la República del Perú.
              </li>
              <li>
                <strong>Transferencias empresariales.</strong> En conexión con
                cualquier reorganización societaria, fusión o transferencia de
                activos de nuestra unidad de negocio, garantizando siempre la
                continuidad en la protección de tus datos personales.
              </li>
            </ul>

            <h2>
              5. ¿UTILIZAMOS COOKIES Y OTRAS TECNOLOGÍAS DE SEGUIMIENTO?
            </h2>
            <p>
              <strong>En resumen: </strong>Podemos utilizar cookies técnicas,
              funcionales y analíticas para almacenar información de navegación
              y mejorar el funcionamiento de nuestro sitio web.
            </p>
            <p>
              Utilizamos cookies y tecnologías similares para garantizar que el
              catálogo de paquetes, las galerías interactivas y los formularios
              de contacto funcionen de manera fluida y segura. La mayoría de los
              navegadores web están configurados para aceptar cookies de forma
              predeterminada. Si lo prefieres, puedes configurar tu navegador en
              cualquier momento para eliminar o rechazar las cookies no
              esenciales; ten en cuenta que ello solo podría afectar algunas
              preferencias visuales del sitio, sin impedirte consultar nuestros
              paquetes.
            </p>

            <h2>
              6. ¿POR CUÁNTO TIEMPO CONSERVAMOS TU INFORMACIÓN Y EN QUÉ BANCO DE
              DATOS SE REGISTRA?
            </h2>
            <p>
              <strong>En resumen: </strong>Conservamos tu información únicamente
              durante el tiempo necesario para cumplir con las finalidades
              descritas en esta Política de Privacidad, salvo que la ley peruana
              exija o permita un plazo de conservación mayor.
            </p>
            <p>
              Tus datos personales serán almacenados en el banco de datos
              personales denominado «<strong>Clientes y Usuarios Web</strong>» de
              titularidad de <strong>Diamante Azul</strong>, gestionado conforme
              a las disposiciones del Registro Nacional de Protección de Datos
              Personales de la Autoridad Nacional de Protección de Datos
              Personales (ANPDP – MINJUS).
            </p>
            <p>
              Conservaremos tus datos personales mientras se mantenga vigente la
              relación contractual derivada de tu reserva de alquiler y, una vez
              finalizada esta, durante los plazos legales de prescripción
              aplicables en el Perú (por ejemplo, hasta cinco (5) años para
              documentación con relevancia tributaria y contable según el Código
              Tributario peruano). Para el caso de datos tratados con fines
              informativos o promocionales bajo tu consentimiento, estos se
              conservarán hasta que solicites su cancelación o revoques tu
              consentimiento.
            </p>
            <p>
              Cuando ya no exista una necesidad legítima ni obligación legal de
              conservar tu información personal, procederemos a su eliminación o
              anonimización segura en nuestras bases de datos activas.
            </p>

            <h2>7. ¿CÓMO PROTEGEMOS LA SEGURIDAD DE TU INFORMACIÓN?</h2>
            <p>
              <strong>En resumen: </strong>Protegemos tu información personal
              mediante un sistema de medidas de seguridad técnicas,
              organizativas y legales conforme a la Directiva de Seguridad de la
              Información de la ANPDP.
            </p>
            <p>
              Hemos implementado medidas de seguridad técnicas, legales y
              organizativas apropiadas y razonables conforme al artículo 16 de
              la Ley N° 29733 y los artículos 39 al 46 de su Reglamento,
              diseñadas para proteger la confidencialidad, integridad y
              disponibilidad de cualquier dato personal que tratemos, evitando
              su alteración, pérdida, tratamiento o acceso no autorizado. Sin
              embargo, a pesar de nuestras salvaguardas y controles, ninguna
              transmisión electrónica a través de Internet puede garantizarse al
              100% como infalible, por lo que te recomendamos acceder siempre a
              nuestros Servicios desde un entorno y red seguros.
            </p>

            <h2>8. ¿RECOPILAMOS INFORMACIÓN DE MENORES DE EDAD?</h2>
            <p>
              <strong>En resumen: </strong>No recopilamos deliberadamente datos
              personales de menores de 18 años ni contratamos servicios con
              menores de edad.
            </p>
            <p>
              Si bien nuestros castillos inflables están diseñados para brindar
              momentos felices y seguros a niñas y niños en casa, la
              contratación de nuestros Servicios de alquiler, las cotizaciones y
              el envío de formularios están dirigidos exclusivamente a padres,
              madres, tutores legales o personas mayores de 18 años con plena
              capacidad civil. Al utilizar los Servicios, declaras que tienes al
              menos 18 años de edad.
            </p>
            <p>
              En cumplimiento de los artículos 27 y 28 del Reglamento de la Ley
              N° 29733 (D.S. N° 003-2013-JUS), Diamante Azul nunca publica ni
              difunde fotografías donde aparezcan menores de edad en eventos sin
              contar previamente con el consentimiento expreso de sus padres o
              representantes legales. Si tomamos conocimiento de que un menor de
              18 años nos ha enviado datos personales sin autorización de sus
              padres o tutores, tomaremos medidas inmediatas para suprimir dicha
              información de nuestros registros. Si tienes conocimiento de algún
              dato que hayamos podido recibir de un menor de edad, escríbenos a{" "}
              <a href="mailto:Diamanteazulaqp@gmail.com">
                Diamanteazulaqp@gmail.com
              </a>.
            </p>

            <h2 id="derechos-arco">
              9. ¿CUÁLES SON TUS DERECHOS DE PRIVACIDAD (DERECHOS ARCO)?
            </h2>
            <p>
              <strong>En resumen: </strong>De conformidad con la{" "}
              <strong>Ley N° 29733</strong> y su Reglamento (
              <strong>D.S. N° 003-2013-JUS</strong>), como titular de tus datos
              personales en el Perú tienes derechos que te permiten un control
              total y gratuito sobre tu información personal en cualquier
              momento.
            </p>
            <p>
              Puedes ejercer de manera gratuita tus{" "}
              <strong>Derechos ARCO</strong> (Información, Acceso,
              Rectificación, Cancelación, Oposición y Revocación) respecto al
              tratamiento de tus datos personales ante Diamante Azul:
            </p>
            <ul>
              <li>
                <strong>Derecho de Información: </strong>A ser informado de
                manera detallada, sencilla y previa sobre la finalidad para la
                que tus datos personales serán tratados, quiénes son o pueden
                ser sus destinatarios y la existencia del banco de datos en que
                se almacenan (plazo legal máximo de atención: 8 días hábiles).
              </li>
              <li>
                <strong>Derecho de Acceso: </strong>A obtener la información que
                sobre ti mismo sea objeto de tratamiento en nuestros bancos de
                datos, la forma en que tus datos fueron recopilados y las
                transferencias realizadas (plazo legal máximo de atención: 20
                días hábiles).
              </li>
              <li>
                <strong>Derecho de Rectificación (Actualización e Inclusión): </strong>
                A solicitar la actualización, inclusión o modificación de tus
                datos personales cuando estos sean parcial o totalmente
                inexactos, incompletos o cuando se hubiere advertido omisión o
                error (plazo legal máximo de atención: 10 días hábiles).
              </li>
              <li>
                <strong>Derecho de Cancelación (Supresión): </strong>A solicitar
                la supresión o cancelación de tus datos personales cuando hayan
                dejado de ser necesarios o pertinentes para la finalidad para la
                cual fueron recopilados, o hubiera vencido el plazo para su
                tratamiento, salvo que deban conservarse por mandato legal
                (plazo legal máximo de atención: 10 días hábiles).
              </li>
              <li>
                <strong>Derecho de Oposición y Revocación: </strong>A oponerte
                por motivo legítimo y fundado al tratamiento de tus datos
                personales, o a negar o revocar tu consentimiento previamente
                otorgado en cualquier momento sin justificación previa y sin que
                se le puedan atribuir efectos retroactivos (plazo legal máximo
                de atención: 10 días hábiles).
              </li>
            </ul>
            <p>
              <strong>Retiro de tu consentimiento y baja de comunicaciones promocionales:</strong>{" "}
              Puedes darte de baja de nuestras comunicaciones promocionales o
              boletines en cualquier momento escribiéndonos a los canales de
              contacto indicados más abajo. Entonces serás retirado de nuestra
              lista de difusión comercial; no obstante, aún podremos
              comunicarnos contigo para asuntos estrictamente operativos
              relacionados con una reserva activa o consulta en curso.
            </p>
            <h3>¿Cómo ejercer tus Derechos ARCO?</h3>
            <p>
              Si en cualquier momento deseas ejercer cualquiera de tus Derechos
              ARCO, puedes presentar tu solicitud de forma gratuita:
            </p>
            <ul>
              <li>
                Enviando un correo electrónico a{" "}
                <a href="mailto:Diamanteazulaqp@gmail.com">
                Diamanteazulaqp@gmail.com
              </a>{" "}
                con el asunto «<strong>Solicitud Derechos ARCO – Ley N° 29733</strong>
                », indicando tu nombre completo, número de DNI/CE, la
                descripción clara y precisa de tu solicitud y el medio por el
                cual deseas recibir la respuesta.
              </li>
              <li>
                A través de nuestro formulario oficial en la página{" "}
                <Link href="/contactanos">Contáctanos</Link>.
              </li>
            </ul>
            <p>
              De considerar que no has sido atendido en el ejercicio de tus
              derechos dentro de los plazos legales establecidos en el
              Reglamento de la Ley N° 29733, tienes expedito el derecho de
              presentar una reclamación ante la{" "}
              <strong>
                Dirección General de Transparencia, Acceso a la Información
                Pública y Protección de Datos Personales (ANPDP)
              </strong>{" "}
              del Ministerio de Justicia y Derechos Humanos del Perú (MINJUS).
            </p>

            <h2>10. CONTROLES PARA FUNCIONES DE NO RASTREO (DO-NOT-TRACK)</h2>
            <p>
              La mayoría de los navegadores web y algunos sistemas operativos
              móviles incluyen una función o configuración de No Rastreo
              («Do-Not-Track» o «DNT») que puedes activar para señalar tu
              preferencia de privacidad de que no se monitoreen datos sobre tus
              actividades de navegación en línea. En esta etapa no se ha
              finalizado un estándar tecnológico uniforme para reconocer e
              implementar señales DNT de manera automática; no obstante,
              respetamos la configuración de privacidad y bloqueo de cookies de
              tu navegador en todo momento. Si en el futuro se adopta un
              estándar técnico obligatorio en el Perú, te informaremos sobre
              dicha práctica en una versión actualizada de esta Política de
              Privacidad.
            </p>

            <h2>11. ¿REALIZAMOS ACTUALIZACIONES A ESTE AVISO DE PRIVACIDAD?</h2>
            <p>
              <strong>En resumen: </strong>Sí, actualizaremos esta Política de
              Privacidad cuando sea necesario para mantenernos alineados con la
              normativa peruana vigente y con las mejoras de nuestros Servicios.
            </p>
            <p>
              Podemos actualizar esta Política de Privacidad periódicamente. La
              versión actualizada se indicará mediante una nueva fecha de
              «Última actualización» en el encabezado de este documento y
              entrará en vigor tan pronto como esté publicada y accesible en
              nuestro sitio web. Si realizamos cambios sustanciales en las
              finalidades del tratamiento de datos personales, lo notificaremos
              de manera destacada o solicitaremos nuevamente tu consentimiento
              cuando la Ley N° 29733 así lo requiera. Te recomendamos revisar
              esta Política de Privacidad con frecuencia para estar informado de
              cómo protegemos tu información.
            </p>

            <h2>
              12. ¿CÓMO PUEDES CONTACTARNOS SOBRE ESTA POLÍTICA DE PRIVACIDAD?
            </h2>
            <p>
              Si tienes preguntas, comentarios o solicitudes sobre este aviso de
              privacidad o sobre el tratamiento de tus datos personales, puedes
              escribirnos por correo electrónico a{" "}
              <a href="mailto:Diamanteazulaqp@gmail.com">
                Diamanteazulaqp@gmail.com
              </a>, a
              través de nuestra sección{" "}
              <Link href="/contactanos">Contáctanos</Link>, o dirigirte a:
            </p>
            <p>
              <strong>Diamante Azul — Alquiler de Inflables y Eventos</strong>
              <br />
              Atención de Protección de Datos Personales (Ley N° 29733)
              <br />
              Lima Metropolitana, Perú
              <br />
              Correo oficial:{" "}
              <a href="mailto:Diamanteazulaqp@gmail.com">
                Diamanteazulaqp@gmail.com
              </a>
            </p>
          </div>
        </article>
      </div>
    </main>
  )
}
