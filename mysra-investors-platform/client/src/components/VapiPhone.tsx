import { useEffect } from "react";

// ⚠️ CRÍTICO: API keys hardcodeadas para el widget embed
const VAPI_PUBLIC_KEY = "afc88041-71c8-44a9-a43e-90a3902b558c";
const VAPI_ASSISTANT_ID = "e3d6e24b-134b-417f-bf26-7dac5e53f62a"; // Milan Moreno

/**
 * VapiPhone component using VAPI widget embed
 * This component injects the VAPI widget for Milan Moreno into the page
 */
export default function VapiPhone() {
  useEffect(() => {
    // Create and inject the VAPI widget element
    const widgetId = "vapi-widget-embed";
    
    // Check if widget already exists
    if (document.getElementById(widgetId)) {
      console.log("✅ VAPI widget already exists");
      return;
    }

    console.log("🚀 Inicializando VAPI widget embed...");
    console.log("🔑 Public Key:", VAPI_PUBLIC_KEY.substring(0, 8) + "...");
    console.log("🔑 Assistant ID:", VAPI_ASSISTANT_ID.substring(0, 8) + "...");

    // Create the vapi-widget element
    const vapiWidget = document.createElement("vapi-widget");
    vapiWidget.id = widgetId;
    vapiWidget.setAttribute("assistant-id", VAPI_ASSISTANT_ID);
    vapiWidget.setAttribute("public-key", VAPI_PUBLIC_KEY);
    
    // Append to body
    document.body.appendChild(vapiWidget);
    
    console.log("✅ VAPI widget embed añadido al DOM");

    // Hide "Made with Manus" badge with overlay
    const createBadgeOverlay = () => {
      try {
        // Remove existing overlay if present
        const existing = document.getElementById('vapi-badge-overlay');
        if (existing) existing.remove();
        
        // Create overlay element to cover the badge
        const overlay = document.createElement('div');
        overlay.id = 'vapi-badge-overlay';
        overlay.style.cssText = `
          position: fixed;
          bottom: 20px;
          right: 85px;
          width: 120px;
          height: 30px;
          background: var(--background, #ffffff);
          z-index: 999999;
          pointer-events: none;
        `;
        document.body.appendChild(overlay);
        console.log("✅ Overlay para ocultar badge creado");
      } catch (error) {
        console.warn("⚠️ No se pudo crear overlay:", error);
      }
    };

    // Create overlay after widget loads
    setTimeout(createBadgeOverlay, 3000);

    // Cleanup function
    return () => {
      const existingWidget = document.getElementById(widgetId);
      if (existingWidget) {
        existingWidget.remove();
        console.log("🗑️ VAPI widget removido del DOM");
      }
      // Remove overlay
      const overlay = document.getElementById('vapi-badge-overlay');
      if (overlay) {
        overlay.remove();
      }
    };
  }, []);

  // This component doesn't render anything visible
  // The VAPI widget will appear as a floating button automatically
  return null;
}
