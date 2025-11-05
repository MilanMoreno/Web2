import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Mic, MicOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import StreamingAvatar, {
  AvatarQuality,
  StreamingEvents,
  TaskType,
  TaskMode,
} from "@heygen/streaming-avatar";

// ⚠️ CRÍTICO: Avatar ID hardcodeado
const HEYGEN_AVATAR_ID = "5ec0029454cd42fbb870b42d8e37eb61";

export default function HeyGenAvatar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAvatarActive, setIsAvatarActive] = useState(false);
  const [isTalking, setIsTalking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const avatarRef = useRef<StreamingAvatar | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // tRPC mutation to get HeyGen token from backend
  const createTokenMutation = trpc.heygen.createToken.useMutation();

  const initializeAvatar = async () => {
    if (avatarRef.current || !isOpen) return;

    setIsLoading(true);
    setError(null);

    console.log("🚀 Iniciando avatar de HeyGen...");
    console.log("🔑 Avatar ID:", HEYGEN_AVATAR_ID);

    try {
      // Get token from backend proxy
      console.log("📡 Solicitando token al backend...");
      const { token } = await createTokenMutation.mutateAsync();
      console.log("✅ Token obtenido del backend");

      const avatar = new StreamingAvatar({ token });
      avatarRef.current = avatar;

      // Set up event listeners
      avatar.on(StreamingEvents.STREAM_READY, (event) => {
        console.log("✅ Avatar stream ready");
        if (videoRef.current && event.detail) {
          videoRef.current.srcObject = event.detail;
          videoRef.current.play();
        }
        setIsAvatarActive(true);
        setIsLoading(false);
      });

      avatar.on(StreamingEvents.AVATAR_START_TALKING, () => {
        console.log("🗣️ Avatar started talking");
        setIsTalking(true);
      });

      avatar.on(StreamingEvents.AVATAR_STOP_TALKING, () => {
        console.log("🤐 Avatar stopped talking");
        setIsTalking(false);
      });

      avatar.on(StreamingEvents.USER_START, () => {
        console.log("👤 User started speaking");
        setIsListening(true);
      });

      avatar.on(StreamingEvents.USER_STOP, () => {
        console.log("👤 User stopped speaking");
        setIsListening(false);
      });

      avatar.on(StreamingEvents.STREAM_DISCONNECTED, () => {
        console.log("❌ Avatar disconnected");
        setIsAvatarActive(false);
        setError("Conexión perdida. Por favor, intenta de nuevo.");
      });

      // Create and start avatar session
      console.log("🎬 Creando sesión de avatar...");
      await avatar.createStartAvatar({
        quality: AvatarQuality.High,
        avatarName: HEYGEN_AVATAR_ID,
        language: "es",
        disableIdleTimeout: false,
      });

      console.log("✅ Avatar iniciado correctamente");

      // Initial greeting
      await avatar.speak({
        text: "¡Hola! Soy Milan Moreno, tu asesor en MysraProductions. Estoy aquí para ayudarte con cualquier duda sobre nuestros servicios de asesoría financiera. ¿En qué puedo ayudarte hoy?",
        taskType: TaskType.REPEAT,
        taskMode: TaskMode.SYNC,
      });

    } catch (err) {
      console.error("❌ Error initializing avatar:", err);
      setError(err instanceof Error ? err.message : "Error al inicializar el avatar");
      setIsLoading(false);
    }
  };

  const handleClose = async () => {
    if (avatarRef.current) {
      try {
        await avatarRef.current.stopAvatar();
        console.log("✅ Avatar detenido");
      } catch (err) {
        console.error("Error stopping avatar:", err);
      }
      avatarRef.current = null;
    }
    setIsOpen(false);
    setIsAvatarActive(false);
    setIsTalking(false);
    setIsListening(false);
    setError(null);
  };

  const handleVoiceToggle = async () => {
    if (!avatarRef.current) return;

    try {
      if (isListening) {
        await avatarRef.current.closeVoiceChat();
        console.log("🔇 Voice chat closed");
      } else {
        await avatarRef.current.startVoiceChat();
        console.log("🎤 Voice chat started");
      }
    } catch (err) {
      console.error("Error toggling voice:", err);
    }
  };

  useEffect(() => {
    if (isOpen && !avatarRef.current) {
      initializeAvatar();
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (avatarRef.current) {
        avatarRef.current.stopAvatar().catch(console.error);
      }
    };
  }, []);

  return (
    <>
      {/* Floating button to open avatar */}
      {!isOpen && (
        <div className="fixed bottom-6 left-6 z-50">
          <Button
            size="icon"
            onClick={() => {
              console.log("🔵 Click en botón de avatar");
              setIsOpen(true);
            }}
            className="h-16 w-16 rounded-full bg-primary hover:bg-primary/90 shadow-lg border-4 border-background"
          >
            <MessageCircle className="w-8 h-8 text-white" />
          </Button>
          <div className="absolute -top-1 -right-1">
            <span className="relative flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
            </span>
          </div>
        </div>
      )}

      {/* Avatar modal */}
      {isOpen && (
        <div className="fixed bottom-6 left-6 z-50 w-80 md:w-96 bg-card rounded-xl shadow-2xl border border-border overflow-hidden">
          {/* Header */}
          <div className="bg-primary p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                {isTalking && (
                  <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
                  </span>
                )}
              </div>
              <div>
                <h3 className="text-white font-semibold">Milan Moreno</h3>
                <p className="text-white/80 text-xs">
                  {isLoading ? "Conectando..." : isAvatarActive ? "En línea" : "Desconectado"}
                </p>
              </div>
            </div>
            <Button
              size="icon"
              variant="ghost"
              onClick={handleClose}
              className="h-8 w-8 text-white hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Video container */}
          <div className="relative bg-black" style={{ aspectRatio: "16/9" }}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />

            {/* Loading state */}
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                <div className="text-center text-white">
                  <Loader2 className="animate-spin h-12 w-12 mx-auto mb-2" />
                  <p className="text-sm">Iniciando avatar...</p>
                </div>
              </div>
            )}

            {/* Error state */}
            {error && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80 p-4">
                <div className="text-center text-white">
                  <p className="text-sm mb-2">{error}</p>
                  <Button
                    size="sm"
                    onClick={() => {
                      setError(null);
                      initializeAvatar();
                    }}
                  >
                    Reintentar
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          {isAvatarActive && (
            <div className="p-4 bg-card border-t border-border">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {isListening ? "Escuchando..." : "Toca para hablar"}
                </p>
                <Button
                  size="icon"
                  onClick={handleVoiceToggle}
                  className={`h-12 w-12 rounded-full ${
                    isListening ? "bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90"
                  }`}
                >
                  {isListening ? (
                    <Mic className="w-5 h-5 text-white" />
                  ) : (
                    <MicOff className="w-5 h-5 text-white" />
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
