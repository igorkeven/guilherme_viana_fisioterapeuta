import { useState, useEffect } from "react";
import { FaWhatsapp, FaTimes } from "react-icons/fa";

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    const tooltipTimer = setTimeout(() => setShowTooltip(false), 7000);
    return () => {
      clearTimeout(timer);
      clearTimeout(tooltipTimer);
    };
  }, []);

  const openWhatsApp = () => {
    const message =
      "Olá Dr. Guilherme! Vim pelo site e gostaria de agendar uma consulta.";
    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(
      message
    )}`;
    // garante gesto do usuário e evita bloqueio de pop-up
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-16 right-0 mb-2 animate-fade-in">
          <div className="bg-background border border-border rounded-lg shadow-card p-3 max-w-xs relative">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-text-muted rounded-full flex items-center justify-center hover:bg-text-secondary transition-colors cursor-pointer"
              aria-label="Fechar dica"
              type="button"
            >
              <FaTimes className="w-3 h-3 text-background" />
            </button>
            <p className="text-sm text-text-primary font-medium mb-1">
              Precisa de ajuda?
            </p>
            <p className="text-xs text-text-secondary">
              Clique aqui para falar conosco pelo WhatsApp
            </p>
            {/* Arrow */}
            <div className="absolute bottom-0 right-4 translate-y-full">
              <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-border"></div>
              <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-background absolute -top-px"></div>
            </div>
          </div>
        </div>
      )}

      {/* Container relativo para stacking */}
      <div className="relative">
        {/* Anel de pulsação atrás e sem eventos de ponteiro */}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-green-500 opacity-30 animate-ping -z-10"></div>

        {/* Botão WhatsApp */}
        <button
          onClick={openWhatsApp}
          className="cursor-pointer bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
          aria-label="Falar pelo WhatsApp"
          type="button"
        >
          <FaWhatsapp className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default WhatsAppButton;
