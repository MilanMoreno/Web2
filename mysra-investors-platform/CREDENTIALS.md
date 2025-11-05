# 🔐 Credenciales y Configuración - MysraProductions Investors Platform

Este documento contiene todas las credenciales y configuraciones necesarias para el funcionamiento completo de la plataforma.

---

## 📋 Variables de Entorno Requeridas

Para que la plataforma funcione correctamente, debes añadir las siguientes variables de entorno en **Settings → Secrets** del panel de Manus:

### HeyGen (Avatar Interactivo)
```
VITE_HEYGEN_API_KEY=sk_V2_hgu_kRQbKe595ty_Hn2dfH4rnXTH46LnfBIZ3sJwAL2Sotkt
VITE_HEYGEN_AVATAR_ID=9122f828a74a434b8607b5de395a444e
```

### VAPI (Agente de Voz - Bria)
```
VITE_VAPI_PUBLIC_KEY=afc88041-71c8-44a9-a43e-90a3902b558c
VITE_VAPI_ASSISTANT_ID=98a71ea9-9c2a-4752-a1fc-7d477b3e0542
```

**Nota:** El Assistant ID por defecto es Bria. Si quieres usar Kai, cambia a: `72b657be-93ed-4aa8-9593-32d7dd7703a4`

### Cal.com (Sistema de Reservas)
```
VITE_CALCOM_BOOKING_URL=https://cal.com/tu-usuario
```
Reemplaza con tu URL de Cal.com personal.

### WhatsApp (Contacto Directo)
```
VITE_WHATSAPP_NUMBER=+15556344242
```

---

## 🎯 IDs de VAPI Configurados

### Assistants
- **Bria (Principal):** `98a71ea9-9c2a-4752-a1fc-7d477b3e0542`
- **Kai (Soporte):** `72b657be-93ed-4aa8-9593-32d7dd7703a4`

### Tools
- **Bria Request Tool:** `ecc92a06-8edd-4654-a1d4-5672b38b405d`
- **Query Tool:** `fd597fc9-8ee4-4874-a554-bfe279437295`
- **Bria Send Tool:** `a223139e-c5e8-4ced-9bf5-9f959988b990`
- **Bria DTMF Tool:** `750442c2-0be6-42b5-96a9-66f633b05841`
- **Hand Off Tool:** `704d6b5e-874e-4bc4-ac94-094b6ddcf3d6`
- **Bria End Call Tool:** `2b406691-c7c6-4117-84c2-94bc327bde5c`

---

## 🔗 N8N Webhooks (WhatsApp Integration)

### Webhook URLs
- **GET:** `https://myton1mate1.app.n8n.cloud/webhook/678f4dc6-c39e-48d3-a8c7-ac552ddd7a7d/webhook`
- **POST:** `https://myton1mate1.app.n8n.cloud/webhook/678f4dc6-c39e-48d3-a8c7-ac552ddd7a7d/webhook`

### Meta WhatsApp Business
- **Business ID:** `882864971569290`
- **Phone Number ID:** `882864971569290`
- **Business Account ID:** `2497220671611849`
- **Test Number:** `+1 555 634 4242`

---

## 🚀 Funcionalidades Implementadas

### ✅ Avatar Interactivo (HeyGen)
- **Ubicación:** Botón flotante azul (inferior izquierda)
- **Activación:** Click en el botón
- **Características:**
  - Streaming en tiempo real
  - Conversación por voz
  - Avatar "Milan Moreno"
  - Idioma: Español
  - Cumplimiento GDPR (activación manual)

### ✅ Agente de Voz (VAPI - Bria)
- **Ubicación:** Botón flotante verde (inferior derecha)
- **Activación:** Click en el botón de teléfono
- **Características:**
  - Llamadas de voz en navegador (WebRTC)
  - Asistente "Bria" especializada en trading
  - Transcripción en tiempo real
  - Integración con tools de N8N

### ✅ WhatsApp Integration
- **Ubicación:** Botones "Contactar por WhatsApp" en Hero y Pricing
- **Funcionalidad:** Redirección a WhatsApp con mensaje predefinido
- **Número:** +1 555 634 4242
- **Mensaje:** "Hola! Quiero inscribirme en MysraProductions"

### ✅ Cal.com Integration
- **Ubicación:** Botones "Consultoría Gratuita" y "Reservar Consultoría Gratis"
- **Funcionalidad:** Abre el calendario de Cal.com en nueva pestaña
- **Nota:** Requiere configurar VITE_CALCOM_BOOKING_URL

---

## 📱 Estructura de la Plataforma

### Páginas Principales
1. **Home (/)** - Landing page con todas las secciones
2. **Términos y Condiciones (/terminos)** - Página legal
3. **Política de Privacidad (/privacidad)** - Cumplimiento GDPR

### Secciones de Home
1. **Hero** - Título principal y CTAs
2. **Services** - 4 servicios principales
3. **Pricing** - 4 planes de precios (Diarias, Global, 24/7, Premium)
4. **FAQ** - 8 preguntas frecuentes
5. **Risk Disclaimer** - Advertencia legal de riesgo
6. **Footer** - Enlaces y copyright

---

## 🎨 Diseño y Tema

- **Colores Principales:** Azul (#4169E1) y blanco
- **Tema:** Light mode (configurable a dark mode)
- **Tipografía:** Sistema por defecto (sans-serif)
- **Framework UI:** shadcn/ui + Tailwind CSS
- **Iconos:** Lucide React

---

## 🔧 Cómo Añadir las Variables de Entorno

1. Abre el panel de Manus
2. Ve a **Management UI** (panel derecho)
3. Click en **Settings** (icono de engranaje)
4. Selecciona **Secrets** en el menú lateral
5. Click en **Add Secret** para cada variable
6. Copia y pega el nombre y valor exactos de arriba
7. Guarda cada variable

**Importante:** Las variables que empiezan con `VITE_` son accesibles desde el frontend.

---

## 📞 Soporte

Si tienes problemas con las integraciones:

1. **HeyGen:** Verifica que la API key sea válida en https://app.heygen.com
2. **VAPI:** Verifica que el Assistant ID esté publicado en https://vapi.ai
3. **Cal.com:** Asegúrate de que tu cuenta esté activa y el enlace sea público
4. **WhatsApp:** Verifica que el número de prueba esté activo en Meta Business

---

## 🔄 Próximas Mejoras Sugeridas

- [ ] Integración con Supabase para RAG (base de conocimiento)
- [ ] Dashboard de usuario para ver historial de consultas
- [ ] Sistema de notificaciones en tiempo real
- [ ] Análisis de sentimiento en conversaciones
- [ ] Integración con Stripe para pagos
- [ ] Multi-idioma (inglés, alemán)

---

**Última actualización:** 3 de noviembre de 2025
**Versión:** 1.0.0
