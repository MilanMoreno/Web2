import { useState, useEffect, useRef } from "react";
import { Phone, PhoneOff } from "lucide-react";
import Vapi from "@vapi-ai/web";

// ⚠️ CRÍTICO: API keys hardcodeadas
const VAPI_PUBLIC_KEY = "afc88041-71c8-44a9-a43e-90a3902b558c";
const VAPI_ASSISTANT_ID = "98a71ea9-9c2a-4752-a1fc-7d477b3e0542"; // Bria

/**
 * VapiCallButton - Botón rojo flotante para llamadas con Bria
 * Replica el comportamiento del botón de Replit
 */
export default function VapiCallButton() {
  const [isCallActive, setIsCallActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const vapiRef = useRef<Vapi | null>(null);

  useEffect(() => {
    console.log("🔑 Inicializando VAPI con Public Key:", VAPI_PUBLIC_KEY);
    console.log("🎯 Assistant ID:", VAPI_ASSISTANT_ID);

    try {
      // Crear instancia de VAPI
      vapiRef.current = new Vapi(VAPI_PUBLIC_KEY);
      console.log("✅ VAPI instancia creada correctamente");

      // Event listeners
      vapiRef.current.on("call-start", () => {
        console.log("📞 ✅ Llamada iniciada con éxito");
        setIsCallActive(true);
        setIsConnecting(false);
        setErrorMessage("");
      });

      vapiRef.current.on("call-end", () => {
        console.log("📴 Llamada terminada");
        setIsCallActive(false);
        setIsConnecting(false);
      });

      vapiRef.current.on("speech-start", () => {
        console.log("🗣️ Usuario comenzó a hablar");
      });

      vapiRef.current.on("speech-end", () => {
        console.log("🤐 Usuario dejó de hablar");
      });

      vapiRef.current.on("message", (message: any) => {
        console.log("💬 Mensaje recibido:", message);
      });

      vapiRef.current.on("error", (error: any) => {
        console.error("❌ Error en VAPI:", error);
        setErrorMessage(error?.message || "Error en la llamada");
        setIsConnecting(false);
        setIsCallActive(false);
      });

      console.log("✅ Event listeners configurados");
    } catch (error) {
      console.error("❌ Error al inicializar VAPI:", error);
      setErrorMessage("Error al inicializar el sistema de llamadas");
    }

    return () => {
      console.log("🧹 Limpiando VAPI...");
      if (vapiRef.current) {
        try {
          vapiRef.current.stop();
        } catch (e) {
          console.log("Cleanup error:", e);
        }
      }
    };
  }, []);

  const handleCallToggle = async () => {
    console.log("🖱️ Click en botón de llamada");
    console.log("📊 Estado actual - isCallActive:", isCallActive, "isConnecting:", isConnecting);

    if (!vapiRef.current) {
      console.error("❌ VAPI no está inicializado");
      setErrorMessage("Sistema de llamadas no disponible");
      return;
    }

    if (isCallActive) {
      // Terminar llamada
      console.log("🔴 Terminando llamada...");
      try {
        vapiRef.current.stop();
        setIsCallActive(false);
        console.log("✅ Llamada terminada correctamente");
      } catch (error) {
        console.error("❌ Error al terminar llamada:", error);
      }
    } else {
      // Iniciar llamada
      console.log("🟢 Iniciando llamada con Bria...");
      console.log("📞 Llamando a assistant:", VAPI_ASSISTANT_ID);
      setIsConnecting(true);
      setErrorMessage("");
      
      try {
        await vapiRef.current.start(VAPI_ASSISTANT_ID);
        console.log("✅ Comando start() ejecutado");
      } catch (error: any) {
        console.error("❌ Error al iniciar llamada:", error);
        setErrorMessage(error?.message || "No se pudo iniciar la llamada");
        setIsConnecting(false);
      }
    }
  };

  return (
    <>
      {/* Botón flotante rojo */}
      <div className="fixed left-6 bottom-6 z-50 flex flex-col items-center gap-2">
        <button
          onClick={handleCallToggle}
          disabled={isConnecting}
          className={`
            w-16 h-16 rounded-full shadow-2xl
            flex items-center justify-center
            transition-all duration-300 transform hover:scale-110
            ${isCallActive 
              ? "bg-green-600 hover:bg-green-700 ring-4 ring-green-300 animate-pulse" 
              : isConnecting
              ? "bg-orange-500 animate-pulse"
              : "bg-red-500 hover:bg-red-600"
            }
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          aria-label={isCallActive ? "Terminar llamada" : "Llamar a Bria"}
        >
          {isConnecting ? (
            <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
          ) : isCallActive ? (
            <PhoneOff className="w-7 h-7 text-white" />
          ) : (
            <Phone className="w-7 h-7 text-white" />
          )}
        </button>
        
        {/* Label */}
        <span className="text-sm font-medium text-foreground bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
          {isConnecting ? "Conectando..." : isCallActive ? "En llamada" : "Hablar con Bria"}
        </span>

        {/* Error message */}
        {errorMessage && (
          <div className="absolute -top-16 left-0 right-0 bg-red-500 text-white text-xs px-3 py-2 rounded-lg shadow-lg whitespace-nowrap">
            {errorMessage}
          </div>
        )}
      </div>
    </>
  );
}
