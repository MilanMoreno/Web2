import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APP_TITLE } from "@/const";
import { useLocation } from "wouter";

export default function TerminosCondiciones() {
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
          Términos y Condiciones
        </h1>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p className="text-muted-foreground mb-6">
            Última actualización: {new Date().toLocaleDateString("es-ES")}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Aceptación de los Términos</h2>
            <p className="text-muted-foreground leading-relaxed">
              Al acceder y utilizar los servicios de {APP_TITLE}, usted acepta estar sujeto a estos Términos y Condiciones. 
              Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestros servicios.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Servicios de Asesoría</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {APP_TITLE} proporciona servicios de asesoría financiera y educación sobre inversiones. Nuestros servicios incluyen:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Asesoría financiera personalizada</li>
              <li>Análisis de mercado y estrategias de inversión</li>
              <li>Sesiones de consultoría one-on-one</li>
              <li>Material educativo y recursos de aprendizaje</li>
              <li>Soporte continuo para clientes</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Advertencia de Riesgo</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong>IMPORTANTE:</strong> Las inversiones conllevan riesgos sustanciales. Al utilizar nuestros servicios, usted reconoce que:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Puede perder parte o la totalidad de su inversión inicial</li>
              <li>El rendimiento pasado no garantiza resultados futuros</li>
              <li>Solo debe invertir capital que pueda permitirse perder</li>
              <li>Las decisiones de inversión finales son su responsabilidad</li>
              <li>{APP_TITLE} no garantiza resultados específicos de inversión</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Responsabilidades del Usuario</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Como usuario de nuestros servicios, usted se compromete a:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
              <li>Proporcionar información precisa y actualizada</li>
              <li>Mantener la confidencialidad de su cuenta</li>
              <li>Utilizar los servicios de manera legal y ética</li>
              <li>No compartir material protegido por derechos de autor</li>
              <li>Realizar su propia investigación antes de tomar decisiones de inversión</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Pagos y Reembolsos</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Los pagos por nuestros servicios se procesan de forma segura. Los planes de suscripción se renuevan automáticamente 
              a menos que se cancelen antes de la fecha de renovación. Las políticas de reembolso varían según el plan seleccionado.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Propiedad Intelectual</h2>
            <p className="text-muted-foreground leading-relaxed">
              Todo el contenido, materiales, análisis y recursos proporcionados por {APP_TITLE} son propiedad exclusiva de la empresa 
              y están protegidos por leyes de derechos de autor. No está permitida su reproducción o distribución sin autorización expresa.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Limitación de Responsabilidad</h2>
            <p className="text-muted-foreground leading-relaxed">
              {APP_TITLE} no será responsable por pérdidas financieras, daños directos o indirectos que resulten del uso de nuestros 
              servicios o de decisiones de inversión tomadas basándose en nuestra asesoría. Nuestra responsabilidad máxima se limita 
              al monto pagado por los servicios.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Modificaciones</h2>
            <p className="text-muted-foreground leading-relaxed">
              Nos reservamos el derecho de modificar estos Términos y Condiciones en cualquier momento. Los cambios entrarán en vigor 
              inmediatamente después de su publicación en nuestro sitio web. Es su responsabilidad revisar periódicamente estos términos.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">9. Contacto</h2>
            <p className="text-muted-foreground leading-relaxed">
              Si tiene preguntas sobre estos Términos y Condiciones, puede contactarnos a través de WhatsApp o mediante 
              nuestra consultoría gratuita.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
