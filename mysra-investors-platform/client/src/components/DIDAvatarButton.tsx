import { useState } from "react";
import { Video } from "lucide-react";
import DIDAvatar from "./DIDAvatar";

export default function DIDAvatarButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-48 left-4 z-40 w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-full shadow-lg flex flex-col items-center justify-center gap-1 transition-all hover:scale-110 group"
        aria-label="Abrir avatar Milan Moreno"
      >
        <Video className="w-6 h-6" />
        <span className="text-xs font-medium">Avatar</span>
      </button>

      {/* Modal */}
      <DIDAvatar isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
