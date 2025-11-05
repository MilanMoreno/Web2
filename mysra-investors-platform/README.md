# 🚀 MysraProductions Investors Platform

Plataforma profesional de asesoría financiera con avatar interactivo, agente de voz AI, y sistema de gestión de clientes.

---

## 🌟 Características Principales

### 💬 Avatar Interactivo (HeyGen)
- Avatar en streaming con conversación en tiempo real
- Activación por clic (cumplimiento GDPR)
- Voz natural en español
- Sincronización labial perfecta

### 📞 Agente de Voz AI (VAPI)
- Llamadas de voz directamente desde el navegador
- Asistente "Bria" especializada en trading
- Transcripción y análisis en tiempo real
- Integración con herramientas de N8N

### 💬 WhatsApp Integration
- Contacto directo con agente bot
- Flujo automatizado en N8N
- Respuestas instantáneas 24/7

### 📅 Sistema de Reservas (Cal.com)
- Calendario integrado para consultas
- Sincronización automática
- Recordatorios por email

---

## 🛠️ Stack Tecnológico

### Frontend
- **React 19** - Framework principal
- **TypeScript** - Tipado estático
- **Tailwind CSS 4** - Estilos
- **shadcn/ui** - Componentes UI
- **Wouter** - Routing
- **Lucide React** - Iconos

### Backend
- **Express 4** - Servidor HTTP
- **tRPC 11** - API type-safe
- **Drizzle ORM** - Base de datos
- **MySQL/TiDB** - Base de datos

### Integraciones
- **HeyGen** - Avatar streaming
- **VAPI** - Agente de voz AI
- **N8N** - Automatizaciones
- **Meta WhatsApp Business** - Mensajería
- **Cal.com** - Sistema de reservas

---

## 📦 Instalación

### Prerrequisitos
- Node.js 22.x
- pnpm 9.x
- Cuenta en HeyGen
- Cuenta en VAPI
- Cuenta en Cal.com (opcional)
- Cuenta en Meta Business (para WhatsApp)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd mysra-investors-platform
```

2. **Instalar dependencias**
```bash
pnpm install
```

3. **Configurar variables de entorno**

Añade las siguientes variables en **Settings → Secrets** del panel de Manus:

```env
# HeyGen
VITE_HEYGEN_API_KEY=tu_api_key
VITE_HEYGEN_AVATAR_ID=tu_avatar_id

# VAPI
VITE_VAPI_PUBLIC_KEY=tu_public_key
VITE_VAPI_ASSISTANT_ID=tu_assistant_id

# Cal.com
VITE_CALCOM_BOOKING_URL=https://cal.com/tu-usuario

# WhatsApp
VITE_WHATSAPP_NUMBER=+1234567890
```

Ver [CREDENTIALS.md](./CREDENTIALS.md) para más detalles.

4. **Iniciar el servidor de desarrollo**
```bash
pnpm dev
```

5. **Abrir en el navegador**
```
http://localhost:3000
```

---

## 📁 Estructura del Proyecto

```
mysra-investors-platform/
├── client/                      # Frontend React
│   ├── public/                  # Assets estáticos
│   └── src/
│       ├── components/          # Componentes reutilizables
│       │   ├── HeyGenAvatar.tsx # Avatar interactivo
│       │   ├── VapiPhone.tsx    # Agente de voz
│       │   ├── Navigation.tsx   # Barra de navegación
│       │   ├── Hero.tsx         # Sección hero
│       │   ├── Services.tsx     # Servicios
│       │   ├── Pricing.tsx      # Planes y precios
│       │   ├── FAQ.tsx          # Preguntas frecuentes
│       │   ├── RiskDisclaimer.tsx # Advertencia legal
│       │   └── Footer.tsx       # Pie de página
│       ├── pages/               # Páginas
│       │   ├── Home.tsx         # Landing page
│       │   ├── TerminosCondiciones.tsx
│       │   └── Privacidad.tsx
│       ├── App.tsx              # Router principal
│       ├── const.ts             # Constantes
│       └── index.css            # Estilos globales
├── server/                      # Backend Express + tRPC
│   ├── db.ts                    # Queries de base de datos
│   └── routers.ts               # Rutas tRPC
├── drizzle/                     # Esquemas de base de datos
│   └── schema.ts
├── shared/                      # Código compartido
├── CREDENTIALS.md               # Documentación de credenciales
├── README.md                    # Este archivo
└── package.json
```

---

## 🎯 Funcionalidades por Implementar

Ver [todo.md](./todo.md) para el listado completo de tareas pendientes.

### Próximas Características
- [ ] Integración con Supabase para RAG
- [ ] Dashboard de usuario
- [ ] Sistema de notificaciones
- [ ] Integración con Stripe
- [ ] Multi-idioma

---

## 🔐 Seguridad

- **GDPR Compliant:** Avatar y llamadas requieren consentimiento explícito
- **Encriptación:** Todas las comunicaciones usan HTTPS/WSS
- **Autenticación:** Sistema de auth con JWT
- **Variables de entorno:** Credenciales nunca expuestas en el código

---

## 📱 Responsive Design

La plataforma está optimizada para:
- 📱 **Mobile** (320px+)
- 📱 **Tablet** (768px+)
- 💻 **Desktop** (1024px+)
- 🖥️ **Large Desktop** (1440px+)

---

## 🧪 Testing

```bash
# Ejecutar tests
pnpm test

# Ejecutar tests en modo watch
pnpm test:watch

# Ejecutar tests de cobertura
pnpm test:coverage
```

---

## 🚀 Deployment

### Opción 1: Manus Platform (Recomendado)

1. Guarda un checkpoint:
```bash
# Desde la interfaz de Manus
Settings → Checkpoints → Save Checkpoint
```

2. Publica el proyecto:
```bash
# Click en el botón "Publish" en el header
```

### Opción 2: Manual

```bash
# Build de producción
pnpm build

# Iniciar servidor de producción
pnpm start
```

---

## 📊 Monitoreo

La plataforma incluye:
- Analytics integrado (Manus Analytics)
- Logs de llamadas VAPI
- Métricas de uso del avatar
- Tracking de conversiones

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto es propiedad de MysraProductions. Todos los derechos reservados.

---

## 📞 Soporte

- **WhatsApp:** +1 555 634 4242
- **Email:** rrsrah@gmail.com
- **Website:** https://mysraproductions.com

---

## 🙏 Agradecimientos

- **HeyGen** - Por la tecnología de avatar streaming
- **VAPI** - Por el sistema de voz AI
- **Manus** - Por la plataforma de desarrollo
- **shadcn/ui** - Por los componentes UI

---

**Desarrollado con ❤️ por MysraProductions**
