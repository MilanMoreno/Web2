import { useState } from "react";
import { Radio, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// ⚠️ CRÍTICO: URL del webhook de N8N (configurar cuando esté listo)
const N8N_WEBHOOK_URL = ""; // TODO: Añadir URL de producción de N8N

/**
 * N8NNewsButton - Botón para noticias en tiempo real desde N8N
 * Conecta con el webhook de N8N para obtener noticias actualizadas
 */
export default function N8NNewsButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [newsText, setNewsText] = useState<string>("");

  const handleGenerateNews = async () => {
    if (!N8N_WEBHOOK_URL) {
      setErrorMessage("URL del webhook de N8N no configurada. Por favor, configura la URL en el código.");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");
    setNewsText("");

    try {
      console.log("📡 Llamando al webhook de N8N...");
      console.log("🔗 URL:", N8N_WEBHOOK_URL);

      // Llamar al webhook de N8N
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "generate_news",
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log("✅ Respuesta del webhook:", data);

      // Esperar que N8N devuelva { audioUrl: "...", text: "..." }
      if (data.audioUrl) {
        setAudioUrl(data.audioUrl);
        setIsPlaying(true);
      }

      if (data.text) {
        setNewsText(data.text);
      }

      if (!data.audioUrl && !data.text) {
        throw new Error("El webhook no devolvió audio ni texto");
      }

      console.log("✅ Noticias generadas correctamente");
    } catch (error) {
      console.error("❌ Error al generar noticias desde N8N:", error);
      setErrorMessage("No se pudieron obtener las noticias. Verifica que el webhook de N8N esté activo.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpen = () => {
    console.log("📻 Abriendo modal de noticias N8N...");
    setIsOpen(true);
    if (!audioUrl && !newsText) {
      handleGenerateNews();
    }
  };

  const handleClose = () => {
    console.log("🔴 Cerrando modal de noticias N8N...");
    setIsOpen(false);
    setIsPlaying(false);
    if (audioUrl) {
      setAudioUrl(null);
    }
    setNewsText("");
  };

  return (
    <>
      {/* Botón flotante azul/morado */}
      <div className="fixed right-6 bottom-6 z-50 flex flex-col items-center gap-2">
        <button
          onClick={handleOpen}
          className="
            w-16 h-16 rounded-full shadow-2xl
            bg-gradient-to-br from-blue-500 to-purple-600
            hover:from-blue-600 hover:to-purple-700
            flex items-center justify-center
            transition-all duration-300 transform hover:scale-110
          "
          aria-label="Noticias en tiempo real desde N8N"
        >
          <Radio className="w-7 h-7 text-white" />
        </button>
        
        <span className="text-sm font-medium text-foreground bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
          Noticias N8N
        </span>
      </div>

      {/* Modal con reproductor de audio */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Radio className="w-5 h-5 text-blue-500" />
              Noticias en Tiempo Real
            </DialogTitle>
            <DialogDescription>
              Noticias financieras actualizadas generadas por N8N
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {isLoading && (
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-muted-foreground">
                  Generando noticias actualizadas...
                </p>
              </div>
            )}

            {errorMessage && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-600">{errorMessage}</p>
                {N8N_WEBHOOK_URL && (
                  <Button
                    onClick={handleGenerateNews}
                    variant="outline"
                    size="sm"
                    className="mt-2"
                  >
                    Reintentar
                  </Button>
                )}
              </div>
            )}

            {!N8N_WEBHOOK_URL && !isLoading && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800 font-medium mb-2">
                  ⚙️ Configuración pendiente
                </p>
                <p className="text-xs text-yellow-700">
                  Para activar este botón, configura la URL del webhook de N8N en el archivo:
                  <code className="block mt-2 bg-yellow-100 p-2 rounded text-xs">
                    client/src/components/N8NNewsButton.tsx
                  </code>
                </p>
              </div>
            )}

            {(audioUrl || newsText) && !isLoading && (
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <Radio className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    Noticias Financieras Actualizadas
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Generadas en tiempo real por N8N
                  </p>
                </div>

                {newsText && (
                  <div className="bg-gray-50 rounded-lg p-4 max-h-48 overflow-y-auto">
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">
                      {newsText}
                    </p>
                  </div>
                )}

                {audioUrl && (
                  <audio
                    controls
                    autoPlay
                    className="w-full"
                    onEnded={() => setIsPlaying(false)}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  >
                    <source src={audioUrl} type="audio/mpeg" />
                    Tu navegador no soporta el elemento de audio.
                  </audio>
                )}

                <div className="flex gap-2">
                  <Button
                    onClick={handleGenerateNews}
                    variant="outline"
                    className="flex-1"
                    disabled={isLoading}
                  >
                    Actualizar Noticias
                  </Button>
                  <Button
                    onClick={handleClose}
                    variant="default"
                    className="flex-1"
                  >
                    Cerrar
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
