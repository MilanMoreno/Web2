# Configuración del Webhook de N8N para Noticias

## 📋 Resumen

Este documento explica cómo configurar el webhook de N8N para que el botón de "Noticias N8N" funcione correctamente en la plataforma.

## 🔧 Pasos para Configurar

### 1. Obtener la URL del Webhook de N8N

1. Ve a tu workflow de N8N
2. Copia la **Production URL** del webhook
3. La URL debería verse algo así:
   ```
   https://n8n.example.com/webhook/your-webhook-id
   ```

### 2. Configurar la URL en el Código

Abre el archivo:
```
client/src/components/N8NNewsButton.tsx
```

Busca la línea:
```typescript
const N8N_WEBHOOK_URL = ""; // TODO: Añadir URL de producción de N8N
```

Reemplázala con tu URL:
```typescript
const N8N_WEBHOOK_URL = "https://n8n.example.com/webhook/your-webhook-id";
```

### 3. Formato de Respuesta Esperado

El webhook de N8N debe devolver un JSON con el siguiente formato:

```json
{
  "audioUrl": "https://example.com/audio/news.mp3",
  "text": "Texto de las noticias financieras..."
}
```

**Campos:**
- `audioUrl` (opcional): URL del archivo de audio MP3 generado
- `text` (opcional): Texto de las noticias en formato string

**Nota:** Al menos uno de los dos campos debe estar presente.

### 4. Configuración del Workflow de N8N

Tu workflow de N8N debería:

1. **Recibir el webhook** con método POST
2. **Generar las noticias** usando LLM (ChatGPT, Claude, etc.)
3. **Convertir a audio** usando ElevenLabs u otro servicio TTS
4. **Subir el audio** a un servidor público (S3, Cloudinary, etc.)
5. **Devolver la respuesta** en formato JSON

### 5. Ejemplo de Request

El botón enviará un POST con este body:

```json
{
  "action": "generate_news",
  "timestamp": "2025-11-04T08:00:00.000Z"
}
```

### 6. Probar la Integración

1. Guarda los cambios en `N8NNewsButton.tsx`
2. Haz clic en el botón azul/morado "Noticias N8N"
3. Verifica en la consola del navegador (F12) los logs
4. Si hay errores, revisa:
   - La URL del webhook esté correcta
   - El workflow de N8N esté activo
   - La respuesta tenga el formato correcto

## 🎯 Botones Actuales

Después de esta configuración, tendrás 4 botones:

1. 🔴 **Botón rojo (izquierda inferior)** - Llamadas con Bria (VAPI)
2. 🟠 **Botón naranja (derecha superior)** - Milan Moreno (VAPI)
3. 🟢 **Botón verde (izquierda superior)** - Noticias ElevenLabs (estáticas)
4. 🔵 **Botón azul/morado (derecha inferior)** - Noticias N8N (dinámicas)
5. ⚫ **Widget negro** - Chat con Milan Moreno (VAPI)

## 📝 Notas

- El botón mostrará un mensaje de "Configuración pendiente" hasta que se configure la URL
- Las noticias se generan en tiempo real cada vez que se hace clic
- El audio se reproduce automáticamente cuando está disponible
- Puedes actualizar las noticias haciendo clic en "Actualizar Noticias"

## 🐛 Troubleshooting

**Error: "URL del webhook de N8N no configurada"**
- Solución: Configura la URL en `N8NNewsButton.tsx`

**Error: "No se pudieron obtener las noticias"**
- Verifica que el workflow de N8N esté activo
- Revisa los logs del workflow en N8N
- Verifica que la URL sea correcta

**El audio no se reproduce**
- Verifica que `audioUrl` apunte a un archivo MP3 válido
- Asegúrate de que el archivo sea accesible públicamente
- Revisa la consola del navegador para errores CORS
