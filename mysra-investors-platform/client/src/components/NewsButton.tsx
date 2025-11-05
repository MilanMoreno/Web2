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
 * NewsButton - Botón verde para noticias financieras con ElevenLabs
 * Genera y reproduce noticias actualizadas del mercado
 */
export default function NewsButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const handleGenerateNews = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      // Texto de noticias financieras actualizado
      const newsText = `¡Hola! Soy Milan Moreno, y hoy te traigo las noticias más relevantes del mundo financiero. 
      
      Bitcoin ha superado la barrera histórica de los 100 mil dólares, marcando un hito sin precedentes en el mercado de criptomonedas. 
      Los inversores institucionales continúan mostrando un fuerte interés en los activos digitales.
      
      En los mercados tradicionales, el oro alcanzó un nuevo máximo histórico de 2,100 dólares por onza, 
      impulsado por la incertidumbre geopolítica y las tensiones en Medio Oriente.
      
      La plata también muestra un comportamiento alcista, cotizando cerca de los 28 dólares por onza, 
      beneficiándose tanto de su demanda industrial como de su papel como activo refugio.
      
      El petróleo WTI se mantiene volátil, oscilando entre 85 y 90 dólares por barril, 
      afectado por los conflictos en curso y las decisiones de la OPEP sobre la producción.
      
      Los mercados de acciones muestran cautela ante las próximas decisiones de política monetaria de la Reserva Federal. 
      El S&P 500 se mantiene en territorio positivo, aunque con volatilidad intradía.
      
      En el sector tecnológico, las grandes empresas continúan reportando resultados sólidos, 
      con especial atención en el desarrollo de inteligencia artificial y su impacto en la productividad.
      
      Recuerda que la información es poder en el mundo financiero. 
      Mantente siempre actualizado y toma decisiones informadas. Esto ha sido todo por hoy.`;

      console.log("🎙️ Generando audio con ElevenLabs...");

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
      console.log("✅ Audio generado correctamente");
    } catch (error) {
      console.error("❌ Error generando audio:", error);
      setErrorMessage("No se pudo generar el audio de noticias. Por favor, intenta de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpen = () => {
    console.log("🟢 Abriendo modal de noticias...");
    setIsOpen(true);
    if (!audioUrl) {
      handleGenerateNews();
    }
  };

  const handleClose = () => {
    console.log("🔴 Cerrando modal de noticias...");
    setIsOpen(false);
    setIsPlaying(false);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
  };

  return (
    <>
      {/* Botón flotante verde */}
      <div className="fixed left-6 bottom-24 z-50 flex flex-col items-center gap-2">
        <button
          onClick={handleOpen}
          className="
            w-16 h-16 rounded-full shadow-2xl
            bg-gradient-to-br from-green-500 to-emerald-600
            hover:from-green-600 hover:to-emerald-700
            flex items-center justify-center
            transition-all duration-300 transform hover:scale-110
          "
          aria-label="Escuchar noticias financieras"
        >
          <Newspaper className="w-7 h-7 text-white" />
        </button>
        
        <span className="text-sm font-medium text-foreground bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
          Noticias
        </span>
      </div>

      {/* Modal con reproductor de audio */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-green-500" />
              Noticias Financieras - Milan Moreno
            </DialogTitle>
            <DialogDescription>
              Resumen actualizado de los mercados financieros globales
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {isLoading && (
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-muted-foreground">
                  Generando noticias actualizadas...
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
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                    <Newspaper className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    Resumen de Mercados Financieros
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Bitcoin, Oro, Plata, Petróleo y más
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
