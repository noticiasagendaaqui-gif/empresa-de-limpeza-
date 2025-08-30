import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const message = "Olá! Gostaria de solicitar um orçamento para limpeza.";
    const phone = "5531980252882";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Button 
        className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors hover-lift"
        onClick={handleWhatsAppClick}
        data-testid="whatsapp-button"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    </div>
  );
}
