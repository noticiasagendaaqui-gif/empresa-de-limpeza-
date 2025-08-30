import { ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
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
    <section id="inicio" className="pt-20 pb-16 bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Limpeza <span className="gradient-text">Profissional</span> 
              <br />Para Seu Lar
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Transformamos seu espaço com serviços de limpeza de alta qualidade. 
              Equipe especializada, produtos ecológicos e satisfação garantida.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                size="lg"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity"
                onClick={() => scrollToSection('contato')}
                data-testid="button-agendar-limpeza"
              >
                Agendar Limpeza
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border border-border text-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-muted transition-colors"
                onClick={() => scrollToSection('servicos')}
                data-testid="button-ver-precos"
              >
                Ver Preços
              </Button>
            </div>

            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <span>Segurado & Licenciado</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-secondary" />
                <span>5.0 ★ (200+ avaliações)</span>
              </div>
            </div>
          </div>

          <div className="fade-in">
            <img 
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Profissional de limpeza organizando materiais" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
