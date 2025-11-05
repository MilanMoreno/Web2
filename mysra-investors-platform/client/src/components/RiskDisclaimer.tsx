import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function RiskDisclaimer() {
  return (
    <section className="py-16 bg-amber-50/50 dark:bg-amber-950/20">
      <div className="container">
        <Alert className="max-w-4xl mx-auto border-amber-200 dark:border-amber-800 bg-card">
          <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-500" />
          <AlertTitle className="text-lg font-bold text-foreground mb-2">
            Advertencia de Riesgo
          </AlertTitle>
          <AlertDescription className="text-muted-foreground leading-relaxed space-y-2">
            <p>
              <strong>Las inversiones conllevan riesgos sustanciales</strong> y no son adecuadas para todos los inversores. 
              Un inversor podría potencialmente perder toda o más que la inversión inicial.
            </p>
            <p>
              Solo utiliza capital que puedas permitirte perder. El rendimiento pasado no es indicativo de resultados futuros.
            </p>
            <p>
              MysraProductions proporciona asesoría educativa y estratégica, pero no garantiza resultados específicos. 
              Todas las decisiones de inversión son responsabilidad del inversor.
            </p>
            <p className="text-sm pt-2">
              Al utilizar nuestros servicios, reconoces que has leído y comprendido esta advertencia de riesgo.
            </p>
          </AlertDescription>
        </Alert>
      </div>
    </section>
  );
}
