import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CALCOM_BOOKING_URL, getWhatsAppUrl } from "@/const";

const plans = [
  {
    name: "Plan Básico",
    price: 29,
    period: "mes",
    description: "Acceso a noticias financieras esenciales",
    features: [
      "Noticias diarias",
      "Análisis de mercado básico",
      "Acceso a agentes de voz",
      "Alertas por email",
    ],
    popular: false,
  },
  {
    name: "Plan Pro",
    price: 79,
    period: "mes",
    description: "Para traders e inversores activos",
    features: [
      "Todo lo del plan Básico",
      "Noticias en tiempo real",
      "Análisis técnico avanzado",
      "Alertas personalizadas",
      "Soporte prioritario",
    ],
    popular: true,
  },
  {
    name: "Plan Premium",
    price: 149,
    period: "mes",
    description: "Acceso completo a toda la plataforma",
    features: [
      "Todo lo del plan Pro",
      "Consultoría personalizada",
      "Acceso VIP a eventos",
      "Reportes exclusivos",
      "Soporte 24/7",
    ],
    popular: false,
  },
  {
    name: "Plan Enterprise",
    price: 299,
    period: "mes",
    description: "Solución completa para profesionales",
    features: [
      "Todo lo anterior",
      "API de noticias",
      "Análisis institucional",
      "Asesor dedicado",
      "Integración personalizada",
    ],
    popular: false,
  },
];

export default function Pricing() {
  const handleContact = () => {
    window.open(getWhatsAppUrl(), "_blank");
  };

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Planes de Información
          </h2>
          <p className="text-xl text-muted-foreground">
            Infórmate con noticias profesionales. Cuando estés listo, agenda una consulta gratuita para hablar de inversiones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative flex flex-col ${
                plan.popular 
                  ? "border-primary border-2 shadow-xl scale-105" 
                  : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-white px-4 py-1">
                    Más Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-sm">{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button 
                  onClick={handleContact}
                  variant={plan.popular ? "default" : "outline"}
                  className="w-full"
                  size="lg"
                >
                  Agendar Consulta
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            ¿Necesitas un plan personalizado?{" "}
            <button onClick={handleContact} className="text-primary hover:underline font-medium">
              Contáctanos por WhatsApp
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
