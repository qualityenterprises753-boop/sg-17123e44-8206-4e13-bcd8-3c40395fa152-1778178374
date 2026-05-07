import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

const WhatsAppPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber = "918979322352";
  const defaultMessage = "Hello! I'm interested in your prefab homes. Can you provide more information?";

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed bottom-20 right-6 z-50">
      {/* Chat popup */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 bg-card rounded-2xl shadow-2xl border border-border overflow-hidden animate-slide-in-right">
          {/* Header */}
          <div className="bg-[#25D366] text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="font-display font-bold text-xl">Q</span>
                </div>
                <div>
                  <h4 className="font-semibold">Quality Enterprises</h4>
                  <p className="text-xs opacity-90">Typically replies instantly</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/20 p-1 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Chat body */}
          <div className="p-4 bg-[#ECE5DD]">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <p className="text-sm text-foreground">
                👋 Hello! Welcome to Quality Enterprises.
              </p>
              <p className="text-sm text-foreground mt-2">
                How can we help you with your prefab home project today?
              </p>
              <span className="text-xs text-muted-foreground mt-2 block text-right">
                Just now
              </span>
            </div>
          </div>

          {/* Start chat button */}
          <div className="p-4 bg-card">
            <button
              onClick={handleWhatsAppClick}
              className="w-full bg-[#25D366] hover:bg-[#20BA5C] text-white py-3 px-4 rounded-full font-medium transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Start Chat
            </button>
          </div>
        </div>
      )}

      {/* WhatsApp button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#25D366] hover:bg-[#20BA5C] rounded-full shadow-lg flex items-center justify-center text-white transition-all hover:scale-110 animate-bounce-gentle"
        aria-label="Chat on WhatsApp"
      >
        {isOpen ? (
          <X className="w-7 h-7" />
        ) : (
          <MessageCircle className="w-7 h-7" />
        )}
      </button>
    </div>
  );
};

export default WhatsAppPopup;
