# MysraProductions Investors Platform - TODO

## Core Features

### Avatar Integration (HeyGen)
- [x] Integrar HeyGen Streaming Avatar SDK
- [x] Implementar activación por clic del avatar (GDPR compliant)
- [x] Configurar streaming de video en tiempo real
- [x] Añadir controles de voz (micrófono on/off)
- [x] Implementar manejo de errores y reconexión

### VAPI Integration (Voice & Chat)
- [x] Integrar VAPI SDK para llamadas de voz
- [x] Implementar botón de llamada telefónica
- [x] Configurar agente Bria con VAPI
- [x] Implementar indicadores de estado (hablando, escuchando)
- [ ] Añadir chatbot de texto con VAPI (opcional)

### WhatsApp Integration
- [x] Integrar botón de WhatsApp
- [x] Conectar con webhook de N8N
- [x] Implementar redirección a WhatsApp Business

### Cal.com Integration
- [x] Integrar Cal.com para agendar citas
- [x] Añadir botón "Reservar Consultoría"
- [ ] Configurar modal de calendario embebido (opcional)

### Landing Page & UI
- [x] Diseñar Hero Section con CTA principal
- [x] Crear sección de Features/Servicios
- [x] Implementar sección de Pricing/Planes
- [x] Crear sección de FAQ
- [x] Implementar Footer con enlaces legales
- [x] Añadir Risk Disclaimer section
- [x] Navegación responsive
- [ ] Añadir sección de Team (opcional)

### Legal & Compliance
- [x] Crear página de Términos y Condiciones
- [x] Crear página de Política de Privacidad
- [x] Añadir disclaimers de inversión
- [x] Cumplimiento GDPR (activación manual de avatar)
- [ ] Implementar banner de cookies (opcional)

### Database & Backend
- [ ] Configurar schema de base de datos para leads
- [ ] Implementar sistema de usuarios completo
- [ ] Crear endpoints para guardar leads/contactos
- [ ] Implementar analytics avanzado

### Supabase RAG (Future)
- [ ] Configurar Supabase para RAG
- [ ] Integrar base de conocimiento con VAPI
- [ ] Implementar búsqueda semántica
- [ ] Añadir documentos de trading al RAG

## Technical Improvements
- [ ] Optimizar performance de streaming
- [ ] Implementar lazy loading de componentes
- [ ] Añadir tests unitarios
- [ ] Configurar CI/CD
- [ ] Añadir PWA support
- [ ] Implementar SEO optimization

## Bugs
- [ ] (ninguno reportado aún)

## Documentation
- [x] Crear README.md
- [x] Crear CREDENTIALS.md
- [x] Documentar estructura del proyecto
- [ ] Añadir guía de contribución

## Deployment
- [ ] Configurar variables de entorno en producción
- [ ] Guardar checkpoint
- [ ] Publicar en Manus Platform
- [ ] Configurar dominio personalizado (opcional)

## Bugs Reportados
- [x] VAPI no funciona - Error "Sistema de llamadas no disponible" (Implementado widget embed)
- [ ] Avatar de HeyGen no funciona
- [x] Necesita hardcodear API keys en lugar de usar variables de entorno
- [x] Implementar VAPI según instrucciones específicas del usuario (Widget embed)

## Bugs Críticos Encontrados
- [x] CORS errors bloqueando peticiones a APIs externas (Resuelto con proxy backend)
- [x] Avatar ID incorrecto de HeyGen (debe ser 5ec0029454cd42fbb870b42d8e37eb61)
- [x] Crear proxy backend para HeyGen API
- [ ] Verificar inicialización de VAPI en consola
- [ ] Resolver errores de Amplitude Logger

## Nuevos Bugs Reportados (03/11/2025)
- [x] Botón de WhatsApp desaparecido del Hero section (Verificado - está presente)
- [ ] HeyGen avatar muestra "API request failed with status 400" (Corregido body del request)

## Nuevas Tareas (03/11/2025 - Parte 2)
- [x] Crear botón rojo grande "Hablar con Bria" (como en Replit) para VAPI
- [x] Eliminar botón azul del avatar de HeyGen (no funciona)
- [x] Crear nuevo botón para agente "Milan Moreno" con ElevenLabs
- [x] Integrar ElevenLabs API (Voice ID: W6LQGUrHDTGYN8lelPzg)
- [x] Implementar prompt del nuevo agente Milan Moreno

## Bug Crítico (03/11/2025 - Parte 3)
- [x] Botón rojo de VAPI no responde al hacer clic (Cambiado a paquete npm)
- [x] SDK de VAPI no se carga correctamente desde CDN (Usando @vapi-ai/web)
- [x] No aparecen logs en consola al hacer clic en botón rojo (Añadidos logs detallados)

## Nuevas Tareas - Agente Milan Moreno (04/11/2025)
- [x] Cambiar botón naranja para usar VAPI en lugar de ElevenLabs
- [x] Integrar agente Milan Moreno de VAPI (ID: e3d6e24b-134b-417f-bf26-7dac5e53f62a)
- [x] Eliminar componente MilanMorenoButton (ElevenLabs)
- [x] Crear nuevo componente VapiMilanMorenoButton
- [ ] Actualizar información de noticias (Bitcoin >$100k, mercados actuales)
- [ ] Añadir conocimiento del PDF "Informe Global Mercados 2025" al agente VAPI

## Bugs Críticos (04/11/2025 - Parte 2)
- [ ] Widget VAPI "Talk with AI" desapareció
- [ ] Milan Moreno muestra error 400 (Assistant ID inválido)
- [ ] Verificar Assistant ID correcto de Milan Moreno en VAPI Dashboard
- [ ] Restaurar widget VAPI para chat con Bria

## Nuevas Tareas - 3 Botones Funcionales (04/11/2025 - Parte 3)
- [x] Restaurar widget VAPI embed (botón negro "Talk with AI")
- [x] Verificar botón rojo (Bria - VAPI) funcionando correctamente
- [x] Crear botón verde para noticias con ElevenLabs
- [x] Verificar que Milan Moreno (VAPI) funcione o usar Bria temporalmente
- [x] Posicionar los 3 botones flotantes sin solapamiento
- [x] Probar todos los botones en el navegador

## Tareas - Conectar Milan Moreno VAPI y N8N Webhook (04/11/2025 - Parte 4)
- [x] Verificar que VapiMilanMorenoButton use el Assistant ID correcto
- [x] Actualizar VapiPhone widget para usar Milan Moreno en lugar de Bria
- [x] Crear botón para webhook de N8N (noticias actualizadas)
- [ ] Configurar URL del webhook de N8N cuando esté listo
- [ ] Probar conexión con Milan Moreno VAPI
- [ ] Probar webhook de N8N

## Transformación a Plataforma de Noticias Financieras (04/11/2025 - Parte 5)
- [x] Cambiar título y descripción del Hero a tema de noticias
- [x] Actualizar Services section con servicios de noticias
- [x] Crear planes de suscripción con precios para noticias
- [x] Actualizar FAQ con preguntas sobre noticias y suscripciones
- [x] Cambiar nombre de la plataforma en Navigation
- [x] Verificar que TODOS los botones estén presentes (Bria, Milan Moreno, Noticias, N8N, WhatsApp, Talk with AI)
- [x] Mantener diseño profesional que infunda confianza

## Ajuste de Enfoque: Noticias Primero, Inversiones Segundo (04/11/2025 - Parte 6)
- [x] Conectar Cal.com personal: https://cal.com/srah-rrs-0007/consulta-personal
- [x] Configurar API Key de Cal.com
- [x] Cambiar botón "Suscríbete Ahora" → "Consulta Personal Gratis"
- [x] Ajustar Hero para enfoque en NOTICIAS (primer plano)
- [x] Hacer mención de inversiones más discreta (segundo plano)
- [x] Actualizar Services para enfatizar noticias sobre inversiones
- [x] Ajustar Pricing para mostrar planes de noticias primero
- [x] Verificar flujo: Noticias → Confianza → Consulta → Inversión

## Integración Avatar D-ID sin SDK (04/11/2025 - Parte 8)
- [x] Hacer rollback al checkpoint donde Talk with AI funcionaba (e2df8f6b)
- [x] Crear componente DIDAvatar usando script embed en lugar de SDK
- [x] Crear botón flotante DIDAvatarButton (morado)
- [x] Integrar avatar D-ID sin interferir con widget VAPI
- [x] Verificar que widget "Talk with AI" sea visible (botón morado derecha)
- [x] Confirmar que todos los botones estén funcionando
- [x] Posicionar botones sin solapamiento

## Mejoras Finales Hero y Branding (04/11/2025 - Parte 9)
- [x] Agregar enlace a milan-moreno.com debajo de botón WhatsApp en Hero
- [x] Cambiar botón WhatsApp a color verde (bg-green-600)
- [x] Badge "Made with Manus" no encontrado (ya removido)
- [x] Verificar que todos los botones flotantes sigan funcionando

## Eliminar Badge "Made with Manus" (04/11/2025 - Parte 10)
- [x] Buscar badge "Made with Manus" en todos los archivos
- [x] Crear overlay temporal con JavaScript para cubrir el badge
- [x] Agregar CSS para intentar ocultar el badge
- [ ] Usuario debe desactivar branding desde VAPI Dashboard (versión de pago)

## Ajustar Overlay sin Cubrir Talk with AI (04/11/2025 - Parte 11)
- [x] Reducir tamaño del overlay para que solo cubra el badge (120px x 30px)
- [x] Ajustar posición del overlay para no cubrir el botón Talk with AI (right: 85px)
- [x] Verificar que el botón Talk with AI sea completamente visible
- [x] Probar que el botón Talk with AI funcione correctamente

## Integración Telegram N8N y Mejoras de Visibilidad (04/11/2025 - Parte 12)
- [x] Agregar botón de Telegram en Hero (al lado de WhatsApp)
- [x] Conectar botón Telegram al webhook N8N
- [x] Hacer enlace milan-moreno.com más visible (botón outline en lugar de texto)
- [x] Organizar botones: Consulta Gratis (fila 1) | WhatsApp + Telegram (fila 2) | milan-moreno.com (fila 3)
- [x] Agregar enlace milan-moreno.com como botón debajo de los botones
- [x] Verificar que TODOS los botones flotantes estén visibles (especialmente Talk with AI)
- [x] NO tocar ningún botón flotante existente

## Backup del Proyecto (04/11/2025 - Parte 13)
- [ ] Configurar repositorio remoto de GitHub: https://github.com/MilanMoreno/Web2
- [ ] Hacer commit de todos los cambios
- [ ] Push al repositorio de GitHub
- [ ] Crear archivo ZIP del proyecto completo
- [ ] Entregar ZIP y enlace de GitHub al usuario
