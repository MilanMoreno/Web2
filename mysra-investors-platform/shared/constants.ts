// Shared constants for MysraProductions platform

export const PLATFORM_INFO = {
  name: "MysraProductions",
  tagline: "Asesoría Financiera Profesional",
  description: "Maximiza tus inversiones con estrategias personalizadas y asesoría experta",
  whatsappNumber: "+15556344242",
  whatsappMessage: "Hola! Quiero inscribirme en MysraProductions",
} as const;

export const SERVICES = [
  {
    title: "Asesoría Financiera Profesional",
    description: "Estrategias personalizadas para maximizar tus inversiones",
    icon: "TrendingUp",
  },
  {
    title: "Sesiones de Consultoría",
    description: "Consultas one-on-one con expertos certificados",
    icon: "Users",
  },
  {
    title: "Análisis de Riesgo",
    description: "Gestión profesional de tu cartera de inversión",
    icon: "Shield",
  },
  {
    title: "Soporte 24/7",
    description: "Asistencia continua para nuestros clientes",
    icon: "Clock",
  },
] as const;

export const PRICING_PLANS = [
  {
    name: "Plan Diarias",
    price: 49,
    currency: "USD",
    period: "mes",
    features: [
      "Sesiones en Vivo",
      "Acceso a la comunidad",
      "Material educativo",
      "Ideas de inversión",
    ],
    popular: false,
  },
  {
    name: "Plan Global",
    price: 149,
    currency: "USD",
    period: "mes",
    features: [
      "Todo lo del plan Diarias",
      "Análisis de mercado avanzado",
      "Sesiones grupales ilimitadas",
      "Soporte prioritario",
    ],
    popular: true,
  },
  {
    name: "Plan 24/7",
    price: 299,
    currency: "USD",
    period: "mes",
    features: [
      "Todo lo del plan Global",
      "Soporte personalizado 24/7",
      "Consultoría one-on-one",
      "Acceso VIP a eventos",
    ],
    popular: false,
  },
  {
    name: "Plan Premium",
    price: 499,
    currency: "USD",
    period: "mes",
    features: [
      "Todo lo anterior",
      "Educación continua premium",
      "Asesor dedicado",
      "Estrategias personalizadas",
    ],
    popular: false,
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "¿Qué es MysraProductions?",
    answer: "Somos una plataforma de asesoría financiera profesional que te ayuda a maximizar tus inversiones con estrategias personalizadas y soporte experto.",
  },
  {
    question: "¿Necesito experiencia previa en inversiones?",
    answer: "No es necesario. Nuestros asesores trabajan con inversores de todos los niveles, desde principiantes hasta expertos.",
  },
  {
    question: "¿Cómo funciona la consultoría gratuita?",
    answer: "Puedes agendar una sesión de 30 minutos con uno de nuestros asesores para evaluar tu situación financiera y objetivos de inversión.",
  },
  {
    question: "¿Qué tipo de inversiones manejan?",
    answer: "Trabajamos con diversos instrumentos financieros incluyendo acciones, bonos, fondos indexados, y estrategias de trading.",
  },
  {
    question: "¿Cuáles son los riesgos?",
    answer: "Toda inversión conlleva riesgos. Nuestro equipo te ayuda a entender y gestionar estos riesgos de manera profesional. El rendimiento pasado no garantiza resultados futuros.",
  },
] as const;

export const RISK_DISCLAIMER = `
Las inversiones conllevan riesgos sustanciales y no son adecuadas para todos los inversores.
Un inversor podría potencialmente perder toda o más que la inversión inicial.
Solo utiliza capital que puedas permitirte perder.
El rendimiento pasado no es indicativo de resultados futuros.
` as const;

export const TEAM_MEMBERS = [
  {
    name: "Milan Moreno",
    role: "CEO & Asesor Principal",
    description: "Experto en estrategias de inversión con más de 10 años de experiencia",
    avatar: "Milan Moreno",
  },
] as const;
