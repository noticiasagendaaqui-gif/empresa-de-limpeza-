import { useState } from "react";
import { Sparkles, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold gradient-text">LimpaBrasil</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('inicio')} 
                className="text-foreground hover:text-primary transition-colors"
                data-testid="nav-inicio"
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('servicos')} 
                className="text-foreground hover:text-primary transition-colors"
                data-testid="nav-servicos"
              >
                Serviços
              </button>
              <button 
                onClick={() => scrollToSection('sobre')} 
                className="text-foreground hover:text-primary transition-colors"
                data-testid="nav-sobre"
              >
                Sobre Nós
              </button>
              <button 
                onClick={() => scrollToSection('galeria')} 
                className="text-foreground hover:text-primary transition-colors"
                data-testid="nav-galeria"
              >
                Galeria
              </button>
              <button 
                onClick={() => scrollToSection('depoimentos')} 
                className="text-foreground hover:text-primary transition-colors"
                data-testid="nav-depoimentos"
              >
                Depoimentos
              </button>
              <button 
                onClick={() => scrollToSection('contato')} 
                className="text-foreground hover:text-primary transition-colors"
                data-testid="nav-contato"
              >
                Contato
              </button>
            </div>

            <Button 
              className="hidden md:inline-flex bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
              onClick={() => scrollToSection('contato')}
              data-testid="button-solicitar-orcamento"
            >
              Solicitar Orçamento
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-sm md:hidden">
          <div className="container mx-auto px-4 py-20">
            <div className="flex flex-col space-y-6">
              <button 
                onClick={() => scrollToSection('inicio')} 
                className="text-xl font-medium text-foreground hover:text-primary transition-colors text-left"
                data-testid="mobile-nav-inicio"
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('servicos')} 
                className="text-xl font-medium text-foreground hover:text-primary transition-colors text-left"
                data-testid="mobile-nav-servicos"
              >
                Serviços
              </button>
              <button 
                onClick={() => scrollToSection('sobre')} 
                className="text-xl font-medium text-foreground hover:text-primary transition-colors text-left"
                data-testid="mobile-nav-sobre"
              >
                Sobre Nós
              </button>
              <button 
                onClick={() => scrollToSection('galeria')} 
                className="text-xl font-medium text-foreground hover:text-primary transition-colors text-left"
                data-testid="mobile-nav-galeria"
              >
                Galeria
              </button>
              <button 
                onClick={() => scrollToSection('depoimentos')} 
                className="text-xl font-medium text-foreground hover:text-primary transition-colors text-left"
                data-testid="mobile-nav-depoimentos"
              >
                Depoimentos
              </button>
              <button 
                onClick={() => scrollToSection('contato')} 
                className="text-xl font-medium text-foreground hover:text-primary transition-colors text-left"
                data-testid="mobile-nav-contato"
              >
                Contato
              </button>
              <Button 
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium mt-4 w-full"
                onClick={() => scrollToSection('contato')}
                data-testid="mobile-button-solicitar-orcamento"
              >
                Solicitar Orçamento
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
