import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    content: "Excelente serviço! A equipe é muito profissional e deixou minha casa impecável. Recomendo para todos que buscam qualidade e confiança.",
    name: "Maria Silva",
    location: "São Paulo, SP",
    initial: "M"
  },
  {
    content: "Contratei para limpeza do meu escritório e superou todas as expectativas. Pontualidade, eficiência e preço justo. Já agendei o próximo!",
    name: "João Santos",
    location: "Rio de Janeiro, RJ",
    initial: "J"
  },
  {
    content: "Serviço impecável! Fizeram a limpeza pós-obra do meu apartamento e ficou perfeito. Muito cuidadosos e detalhistas.",
    name: "Ana Costa",
    location: "Belo Horizonte, MG",
    initial: "A"
  }
];

export default function TestimonialsSection() {
  return (
    <section id="depoimentos" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">O que Nossos Clientes Dizem</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A satisfação dos nossos clientes é nossa maior conquista
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover-lift fade-in">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 italic" data-testid={`testimonial-content-${index}`}>
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mr-3">
                    <span className="font-semibold text-primary">{testimonial.initial}</span>
                  </div>
                  <div>
                    <div className="font-semibold" data-testid={`testimonial-name-${index}`}>{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground" data-testid={`testimonial-location-${index}`}>{testimonial.location}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
