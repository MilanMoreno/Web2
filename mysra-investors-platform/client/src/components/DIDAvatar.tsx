import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

// Credenciales del Agent Milan Moreno de D-ID
const AGENT_ID = "v2_agt_jvySFbjq";
const CLIENT_KEY = "Z29vZ2xlLW9hdXRoMnwxMDU4Mzk2NzI4ODQyMTU1NDY2OTI6NFI4endFX1RKVmhPcnRTUDdxLTdD";

interface DIDAvatarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DIDAvatar({ isOpen, onClose }: DIDAvatarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptRef = useRef<HTMLScriptElement | null>(null);

  useEffect(() => {
    if (!isOpen || !containerRef.current) return;

    // Limpiar contenedor
    containerRef.current.innerHTML = "";

    // Crear el div target
    const targetDiv = document.createElement("div");
    targetDiv.id = "did-agent-container-modal";
    containerRef.current.appendChild(targetDiv);

    // Crear el script del agent
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://agent.d-id.com/v2/index.js";
    script.setAttribute("data-mode", "full");
    script.setAttribute("data-client-key", CLIENT_KEY);
    script.setAttribute("data-agent-id", AGENT_ID);
    script.setAttribute("data-name", "did-agent-modal");
    script.setAttribute("data-target-id", "did-agent-container-modal");

    scriptRef.current = script;
    document.body.appendChild(script);

    console.log("✅ D-ID Agent script cargado en modal");

    return () => {
      // Limpiar al cerrar
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
      if (scriptRef.current && scriptRef.current.parentNode) {
        scriptRef.current.parentNode.removeChild(scriptRef.current);
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-background rounded-lg shadow-xl max-w-4xl w-full overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div>
            <h3 className="text-lg font-semibold">Milan Moreno - Avatar en Tiempo Real</h3>
            <p className="text-sm text-muted-foreground">
              Agente de noticias financieras con IA
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Agent Container */}
        <div 
          ref={containerRef}
          className="w-full bg-black"
          style={{ minHeight: "600px" }}
        />
      </div>
    </div>
  );
}
