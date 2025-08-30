import { Home, Building, Construction, SprayCan, Calendar, Zap, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Home,
    name: "Limpeza Residencial",
    description: "Limpeza completa de sua casa, incluindo todos os cômodos, banheiros, cozinha e áreas de convivência.",
    features: [
      "Aspiração de carpetes e tapetes",
      "Limpeza de banheiros e cozinha",
      "Varredura e passar pano"
    ],
    price: "A partir de R$ 120"
  },
  {
    icon: Building,
    name: "Limpeza Comercial",
    description: "Serviços especializados para escritórios, lojas e estabelecimentos comerciais com horários flexíveis.",
    features: [
      "Limpeza de escritórios",
      "Sanitização de ambientes",
      "Limpeza de vidros"
    ],
    price: "A partir de R$ 200"
  },
  {
    icon: Construction,
    name: "Limpeza Pós-Obra",
    description: "Remoção completa de resíduos de construção, poeira e preparação do ambiente para uso.",
    features: [
      "Remoção de entulho",
      "Limpeza profunda",
      "Finalização para entrega"
    ],
    price: "A partir de R$ 350"
  },
  {
    icon: SprayCan,
    name: "Limpeza de Tapetes",
    description: "Lavagem e higienização profissional de tapetes, carpetes e estofados com equipamentos especiais.",
    features: [
      "Remoção de manchas",
      "Higienização profunda",
      "Secagem rápida"
    ],
    price: "A partir de R$ 80"
  },
  {
    icon: Calendar,
    name: "Limpeza Periódica",
    description: "Manutenção regular com agendamento flexível. Planos semanais, quinzenais ou mensais.",
    features: [
      "Horário fixo",
      "Desconto progressivo",
      "Equipe dedicada"
    ],
    price: "A partir de R$ 100"
  },
  {
    icon: Zap,
    name: "Limpeza Express",
    description: "Serviço rápido para emergências ou eventos de última hora. Atendimento no mesmo dia.",
    features: [
      "Atendimento em 2h",
      "Foco nas prioridades",
      "Disponível 24/7"
    ],
    price: "A partir de R$ 150"
  }
];

export default function ServicesSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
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
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Serviços</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Oferecemos uma gama completa de serviços de limpeza para atender todas as suas necessidades
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="hover-lift fade-in">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary/10 p-3 rounded-lg mr-4">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">{service.name}</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-secondary mr-2" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">{service.price}</span>
                    <Button 
                      className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
                      onClick={scrollToContact}
                      data-testid={`button-solicitar-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      Solicitar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
