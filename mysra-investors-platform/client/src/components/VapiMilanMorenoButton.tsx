import { useState, useEffect, useRef } from "react";
import { Newspaper, X } from "lucide-react";
import Vapi from "@vapi-ai/web";

// ⚠️ CRÍTICO: API keys hardcodeadas
const VAPI_PUBLIC_KEY = "afc88041-71c8-44a9-a43e-90a3902b558c";
const MILAN_MORENO_ASSISTANT_ID = "e3d6e24b-134b-417f-bf26-7dac5e53f62a"; // Milan Moreno - Noticias Financieras

/**
 * VapiMilanMorenoButton - Botón naranja flotante para noticias con Milan Moreno
 * Usa VAPI para generar noticias financieras actualizadas
 */
export default function VapiMilanMorenoButton() {
  const [isCallActive, setIsCallActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const vapiRef = useRef<Vapi | null>(null);

  useEffect(() => {
    console.log("📰 Inicializando Milan Moreno (VAPI)...");
    console.log("🔑 Public Key:", VAPI_PUBLIC_KEY);
    console.log("🎯 Milan Moreno Assistant ID:", MILAN_MORENO_ASSISTANT_ID);

    try {
      // Crear instancia de VAPI
      vapiRef.current = new Vapi(VAPI_PUBLIC_KEY);
      console.log("✅ VAPI instancia creada para Milan Moreno");

      // Event listeners
      vapiRef.current.on("call-start", () => {
        console.log("📰 ✅ Milan Moreno comenzó a narrar noticias");
        setIsCallActive(true);
        setIsConnecting(false);
        setErrorMessage("");
      });

      vapiRef.current.on("call-end", () => {
        console.log("📴 Milan Moreno terminó de narrar");
        setIsCallActive(false);
        setIsConnecting(false);
      });

      vapiRef.current.on("speech-start", () => {
        console.log("🗣️ Usuario comenzó a hablar con Milan Moreno");
      });

      vapiRef.current.on("speech-end", () => {
        console.log("🤐 Usuario dejó de hablar");
      });

      vapiRef.current.on("message", (message: any) => {
        console.log("💬 Mensaje de Milan Moreno:", message);
      });

      vapiRef.current.on("error", (error: any) => {
        console.error("❌ Error en Milan Moreno:", error);
        setErrorMessage(error?.message || "Error al narrar noticias");
        setIsConnecting(false);
        setIsCallActive(false);
      });

      console.log("✅ Event listeners configurados para Milan Moreno");
    } catch (error) {
      console.error("❌ Error al inicializar Milan Moreno:", error);
      setErrorMessage("Error al inicializar el narrador de noticias");
    }

    return () => {
      console.log("🧹 Limpiando Milan Moreno...");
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
    console.log("🖱️ Click en botón de Milan Moreno");
    console.log("📊 Estado actual - isCallActive:", isCallActive, "isConnecting:", isConnecting);

    if (!vapiRef.current) {
      console.error("❌ VAPI no está inicializado para Milan Moreno");
      setErrorMessage("Narrador de noticias no disponible");
      return;
    }

    if (isCallActive) {
      // Terminar narración
      console.log("🔴 Deteniendo narración de Milan Moreno...");
      try {
        vapiRef.current.stop();
        setIsCallActive(false);
        console.log("✅ Narración detenida correctamente");
      } catch (error) {
        console.error("❌ Error al detener narración:", error);
      }
    } else {
      // Iniciar narración
      console.log("🟢 Iniciando narración con Milan Moreno...");
      console.log("📰 Llamando a assistant:", MILAN_MORENO_ASSISTANT_ID);
      setIsConnecting(true);
      setErrorMessage("");
      
      try {
        await vapiRef.current.start(MILAN_MORENO_ASSISTANT_ID);
        console.log("✅ Comando start() ejecutado para Milan Moreno");
      } catch (error: any) {
        console.error("❌ Error al iniciar narración:", error);
        setErrorMessage(error?.message || "No se pudo iniciar la narración");
        setIsConnecting(false);
      }
    }
  };

  return (
    <>
      {/* Botón flotante naranja */}
      <div className="fixed right-6 bottom-24 z-50 flex flex-col items-center gap-2">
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
              ? "bg-yellow-500 animate-pulse"
              : "bg-orange-500 hover:bg-orange-600"
            }
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          aria-label={isCallActive ? "Detener noticias" : "Escuchar noticias con Milan Moreno"}
        >
          {isConnecting ? (
            <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
          ) : isCallActive ? (
            <X className="w-7 h-7 text-white" />
          ) : (
            <Newspaper className="w-7 h-7 text-white" />
          )}
        </button>
        
        {/* Label */}
        <span className="text-sm font-medium text-foreground bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
          {isConnecting ? "Conectando..." : isCallActive ? "Narrando..." : "Milan Moreno"}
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
