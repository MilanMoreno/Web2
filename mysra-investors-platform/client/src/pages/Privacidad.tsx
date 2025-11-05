import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APP_TITLE } from "@/const";
import { useLocation } from "wouter";

export default function Privacidad() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12 max-w-4xl">
        <Button
          variant="ghost"
          onClick={() => setLocation("/")}
          className="mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al Inicio
        </Button>

        <h1 className="text-4xl font-bold text-foreground mb-8">
          Política de Privacidad
        </h1>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p className="text-muted-foreground mb-6">
            Última actualización: {new Date().toLocaleDateString("es-ES")}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Información que Recopilamos</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              En {APP_TITLE}, recopilamos la siguiente información:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li><strong>Información Personal:</strong> Nombre, correo electrónico, número de teléfono</li>
              <li><strong>Información Financiera:</strong> Objetivos de inversión, perfil de riesgo, experiencia previa</li>
              <li><strong>Información de Uso:</strong> Datos de navegación, interacciones con nuestros servicios</li>
              <li><strong>Información de Comunicación:</strong> Mensajes, consultas y conversaciones con nuestros asesores</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Cómo Utilizamos su Información</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Utilizamos su información para:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Proporcionar servicios de asesoría financiera personalizados</li>
              <li>Procesar pagos y gestionar suscripciones</li>
              <li>Comunicarnos con usted sobre su cuenta y servicios</li>
              <li>Mejorar nuestros servicios y experiencia del usuario</li>
              <li>Enviar actualizaciones de mercado y contenido educativo (con su consentimiento)</li>
              <li>Cumplir con obligaciones legales y regulatorias</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Protección de Datos</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Implementamos medidas de seguridad técnicas y organizativas para proteger su información personal:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Encriptación de datos en tránsito y en reposo</li>
              <li>Acceso restringido a información personal</li>
              <li>Auditorías de seguridad regulares</li>
              <li>Capacitación continua de nuestro personal en protección de datos</li>
              <li>Cumplimiento con estándares de seguridad de la industria</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Compartir Información</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              No vendemos ni alquilamos su información personal. Podemos compartir información con:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li><strong>Proveedores de Servicios:</strong> Empresas que nos ayudan a operar nuestros servicios (procesadores de pago, hosting)</li>
              <li><strong>Autoridades Legales:</strong> Cuando sea requerido por ley o para proteger nuestros derechos</li>
              <li><strong>Socios Comerciales:</strong> Solo con su consentimiento explícito</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Sus Derechos (GDPR)</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Bajo el Reglamento General de Protección de Datos (GDPR), usted tiene derecho a:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li><strong>Acceso:</strong> Solicitar una copia de sus datos personales</li>
              <li><strong>Rectificación:</strong> Corregir información inexacta o incompleta</li>
              <li><strong>Eliminación:</strong> Solicitar la eliminación de sus datos ("derecho al olvido")</li>
              <li><strong>Portabilidad:</strong> Recibir sus datos en un formato estructurado y legible</li>
              <li><strong>Oposición:</strong> Oponerse al procesamiento de sus datos para ciertos fines</li>
              <li><strong>Restricción:</strong> Solicitar la limitación del procesamiento de sus datos</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Cookies y Tecnologías Similares</h2>
            <p className="text-muted-foreground leading-relaxed">
              Utilizamos cookies y tecnologías similares para mejorar su experiencia en nuestro sitio web. Puede configurar 
              su navegador para rechazar cookies, aunque esto puede afectar la funcionalidad de algunos servicios.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Retención de Datos</h2>
            <p className="text-muted-foreground leading-relaxed">
              Conservamos su información personal durante el tiempo necesario para proporcionar nuestros servicios y cumplir 
              con obligaciones legales. Cuando ya no sea necesario, eliminaremos o anonimizaremos sus datos de forma segura.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Transferencias Internacionales</h2>
            <p className="text-muted-foreground leading-relaxed">
              Sus datos pueden ser transferidos y procesados en países fuera del Espacio Económico Europeo. En tales casos, 
              implementamos salvaguardas apropiadas para proteger su información de acuerdo con el GDPR.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">9. Cambios a esta Política</h2>
            <p className="text-muted-foreground leading-relaxed">
              Podemos actualizar esta Política de Privacidad periódicamente. Le notificaremos sobre cambios significativos 
              mediante un aviso destacado en nuestro sitio web o por correo electrónico.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">10. Contacto</h2>
            <p className="text-muted-foreground leading-relaxed">
              Si tiene preguntas sobre esta Política de Privacidad o desea ejercer sus derechos, puede contactarnos a través 
              de WhatsApp o mediante nuestra consultoría gratuita.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
