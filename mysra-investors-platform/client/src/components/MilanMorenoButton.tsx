import { useState } from "react";
import { Newspaper, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// ⚠️ CRÍTICO: API keys hardcodeadas
const ELEVENLABS_API_KEY = "sk_55784d0889eb0dfc0c05dc9d2f471c0caa8c0662ee8ffe7f";
const ELEVENLABS_VOICE_ID = "W6LQGUrHDTGYN8lelPzg"; // Milan Moreno voice

/**
 * MilanMorenoButton - Botón para el narrador de noticias financieras
 * Usa ElevenLabs para generar audio de noticias
 */
export default function MilanMorenoButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const handleGenerateNews = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      // Texto de ejemplo de noticias financieras
      const newsText = `¡Hola! Soy Milan Moreno, y hoy te traigo las noticias más relevantes del mundo financiero. 
      
      Los mercados estadounidenses cerraron con resultados mixtos hoy. El S&P 500 subió un 0.3%, impulsado por el sector tecnológico, 
      mientras que el Dow Jones bajó ligeramente un 0.1%. 
      
      En el mundo de las criptomonedas, Bitcoin se mantiene estable alrededor de los 35 mil dólares, 
      mientras que Ethereum muestra una ligera recuperación del 2%.
      
      Tesla reportó entregas récord este trimestre, superando las expectativas de los analistas. 
      Las acciones de la compañía subieron un 4% en las operaciones posteriores al cierre.
      
      Recuerda que la información es poder, especialmente en el mundo financiero. 
      Mantente informado con Fractal Traders.`;

      // Llamar a ElevenLabs API
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_VOICE_ID}`,
        {
          method: "POST",
          headers: {
            "Accept": "audio/mpeg",
            "Content-Type": "application/json",
            "xi-api-key": ELEVENLABS_API_KEY,
          },
          body: JSON.stringify({
            text: newsText,
            model_id: "eleven_multilingual_v2",
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.75,
              style: 0.5,
              use_speaker_boost: true,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const audioBlob = await response.blob();
      const url = URL.createObjectURL(audioBlob);
      setAudioUrl(url);
      setIsPlaying(true);
    } catch (error) {
      console.error("❌ Error generando audio:", error);
      setErrorMessage("No se pudo generar el audio de noticias");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    if (!audioUrl) {
      handleGenerateNews();
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsPlaying(false);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
  };

  return (
    <>
      {/* Botón flotante naranja */}
      <div className="fixed right-6 bottom-24 z-50 flex flex-col items-center gap-2">
        <button
          onClick={handleOpen}
          className="
            w-16 h-16 rounded-full shadow-2xl
            bg-gradient-to-br from-orange-500 to-red-500
            hover:from-orange-600 hover:to-red-600
            flex items-center justify-center
            transition-all duration-300 transform hover:scale-110
          "
          aria-label="Escuchar noticias con Milan Moreno"
        >
          <Newspaper className="w-7 h-7 text-white" />
        </button>
        
        <span className="text-sm font-medium text-foreground bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
          Milan Moreno
        </span>
      </div>

      {/* Modal con reproductor de audio */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-orange-500" />
              Milan Moreno - Noticias Financieras
            </DialogTitle>
            <DialogDescription>
              Tu narrador de noticias del mundo financiero y trading
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {isLoading && (
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-muted-foreground">
                  Generando noticias...
                </p>
              </div>
            )}

            {errorMessage && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-600">{errorMessage}</p>
                <Button
                  onClick={handleGenerateNews}
                  variant="outline"
                  size="sm"
                  className="mt-2"
                >
                  Reintentar
                </Button>
              </div>
            )}

            {audioUrl && !isLoading && (
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-6 text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                    <Newspaper className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    Resumen de Noticias Financieras
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Escucha las últimas actualizaciones del mercado
                  </p>
                </div>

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

                <div className="flex gap-2">
                  <Button
                    onClick={handleGenerateNews}
                    variant="outline"
                    className="flex-1"
                    disabled={isLoading}
                  >
                    Generar Nuevas Noticias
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
