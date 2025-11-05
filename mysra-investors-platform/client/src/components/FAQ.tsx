import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Qué es MysraProductions?",
    answer: "Somos una plataforma de noticias financieras profesionales que te mantiene informado sobre los mercados globales 24/7. Nuestro enfoque es simple: primero te informas con noticias de calidad, generas confianza, y cuando estés listo, puedes agendar una consulta gratuita para hablar de inversiones.",
  },
  {
    question: "¿Qué tipo de noticias cubren?",
    answer: "Cubrimos todos los mercados financieros principales: Bitcoin y criptomonedas, acciones, oro, plata, petróleo, divisas, bonos y materias primas. También incluimos análisis geopolítico y su impacto en los mercados.",
  },
  {
    question: "¿Cómo funcionan los agentes de voz?",
    answer: "Tenemos dos agentes de IA especializados: Bria (botón rojo) para consultas generales y análisis, y Milan Moreno (botón naranja) para noticias financieras narradas. Simplemente haz clic en los botones flotantes para interactuar con ellos por voz.",
  },
  {
    question: "¿Las noticias están actualizadas en tiempo real?",
    answer: "Sí, nuestro botón azul 'Noticias en Tiempo Real' se conecta a nuestro sistema de generación de noticias que se actualiza constantemente con información de los mercados globales. Las noticias se generan bajo demanda con los datos más recientes.",
  },
  {
    question: "¿Puedo cancelar mi suscripción en cualquier momento?",
    answer: "Sí, puedes cancelar tu suscripción en cualquier momento sin penalización. Tu acceso continuará hasta el final del período de facturación actual. Contáctanos por WhatsApp para gestionar tu suscripción.",
  },
  {
    question: "¿Cómo puedo contactarlos?",
    answer: "Puedes contactarnos a través de WhatsApp, hablar con Bria (botón rojo) para consultas generales, escuchar noticias con Milan Moreno (botón naranja), o usar el chat de texto 'Talk with AI' (botón negro en la esquina). Todos nuestros canales están disponibles 24/7.",
  },
  {
    question: "¿Ofrecen análisis personalizado?",
    answer: "Sí, los planes Pro y superiores incluyen alertas personalizadas sobre los activos que te interesan. El plan Premium incluye consultoría personalizada con nuestros analistas expertos.",
  },
  {
    question: "¿Puedo cambiar de plan más adelante?",
    answer: "Absolutamente. Puedes actualizar o cambiar tu plan en cualquier momento según tus necesidades. Contáctanos por WhatsApp y te ayudaremos con el proceso de forma inmediata.",
  },
  {
    question: "¿Cómo funciona el proceso de inversión?",
    answer: "Nuestro enfoque es transparente: primero te informas con nuestras noticias y análisis profesionales. Cuando te sientas cómodo y confiado, puedes agendar una consulta personal gratuita de 15 minutos. En esa reunión evaluamos tus objetivos y, si decides invertir, te guiamos en el proceso. Sin presión, sin compromisos.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-xl text-muted-foreground">
            Encuentra respuestas a las preguntas más comunes sobre nuestros servicios
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline">
                  <span className="font-semibold text-foreground">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
