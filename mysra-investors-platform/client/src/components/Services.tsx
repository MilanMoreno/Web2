import { Newspaper, Radio, Bell, LineChart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Noticias en Tiempo Real",
    description: "Mantente al día con las últimas noticias de los mercados financieros globales, actualizadas cada minuto",
    icon: Newspaper,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Análisis de Mercado",
    description: "Análisis profesional de Bitcoin, acciones, oro, plata, petróleo y otros activos con expertos certificados",
    icon: LineChart,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "Alertas Personalizadas",
    description: "Recibe notificaciones instantáneas sobre movimientos importantes en los mercados que te interesan",
    icon: Bell,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "Noticias por Voz",
    description: "Escucha las noticias financieras narradas por nuestros agentes de IA especializados disponibles 24/7",
    icon: Radio,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-muted-foreground">
            Ofrecemos una plataforma completa de noticias financieras diseñada para mantenerte informado sobre los mercados globales
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="border-2 hover:border-primary/50 transition-all hover:shadow-lg group">
                <CardHeader>
                  <div className={`w-14 h-14 rounded-lg ${service.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-7 h-7 ${service.color}`} />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
