import { Users, Leaf, Shield } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in">
            <img 
              src="https://images.unsplash.com/photo-1551836022-8b2858c9c69b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Equipe profissional de limpeza uniformizada" 
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>

          <div className="fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Sobre a LimpaBrasil</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Há mais de 10 anos no mercado, a LimpaBrasil é referência em serviços de limpeza profissional. 
              Nossa missão é proporcionar ambientes limpos, saudáveis e acolhedores para nossos clientes.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <Users className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Equipe Qualificada</h4>
                  <p className="text-muted-foreground">Profissionais treinados e uniformizados</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Leaf className="w-6 h-6 text-secondary mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Produtos Ecológicos</h4>
                  <p className="text-muted-foreground">Utilizamos produtos biodegradáveis e seguros</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Shield className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-semibold mb-1">Garantia Total</h4>
                  <p className="text-muted-foreground">Satisfação garantida ou refazemos o serviço</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-1" data-testid="stat-clients">1000+</div>
                <div className="text-sm text-muted-foreground">Clientes Satisfeitos</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1" data-testid="stat-years">10+</div>
                <div className="text-sm text-muted-foreground">Anos de Experiência</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1" data-testid="stat-rating">5.0</div>
                <div className="text-sm text-muted-foreground">Avaliação Média</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
