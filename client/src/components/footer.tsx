import { Sparkles, Facebook, Instagram, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const targetPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-muted/50 border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold">LimpaBrasil</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Transformando ambientes com qualidade e profissionalismo há mais de 10 anos.
            </p>
            <div className="flex space-x-4">
              <Button 
                size="icon" 
                variant="ghost" 
                className="bg-primary/10 hover:bg-primary/20"
                data-testid="social-facebook"
              >
                <Facebook className="w-5 h-5 text-primary" />
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="bg-primary/10 hover:bg-primary/20"
                data-testid="social-instagram"
              >
                <Instagram className="w-5 h-5 text-primary" />
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="bg-primary/10 hover:bg-primary/20"
                data-testid="social-phone"
              >
                <Phone className="w-5 h-5 text-primary" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><button onClick={() => scrollToSection('servicos')} className="hover:text-primary transition-colors text-left">Limpeza Residencial</button></li>
              <li><button onClick={() => scrollToSection('servicos')} className="hover:text-primary transition-colors text-left">Limpeza Comercial</button></li>
              <li><button onClick={() => scrollToSection('servicos')} className="hover:text-primary transition-colors text-left">Limpeza Pós-Obra</button></li>
              <li><button onClick={() => scrollToSection('servicos')} className="hover:text-primary transition-colors text-left">Limpeza de Tapetes</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><button onClick={() => scrollToSection('sobre')} className="hover:text-primary transition-colors text-left">Sobre Nós</button></li>
              <li><button onClick={() => scrollToSection('depoimentos')} className="hover:text-primary transition-colors text-left">Depoimentos</button></li>
              <li><button onClick={() => scrollToSection('galeria')} className="hover:text-primary transition-colors text-left">Galeria</button></li>
              <li><button className="hover:text-primary transition-colors text-left">Política de Privacidade</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contato Rápido</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-primary" />
                <span data-testid="footer-whatsapp">(31) 98025-2882</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-primary" />
                <span data-testid="footer-email">contato@limpabrasil.agendaqui.online</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 LimpaBrasil. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
