import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Gift, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ContactFormData {
  nome: string;
  telefone: string;
  email: string;
  servico: string;
  endereco: string;
  mensagem: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    nome: "",
    telefone: "",
    email: "",
    servico: "",
    endereco: "",
    mensagem: ""
  });

  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest('POST', '/api/contact', data);
    },
    onSuccess: () => {
      toast({
        title: "Solicitação enviada com sucesso!",
        description: "Entraremos em contato em breve para fornecer seu orçamento.",
      });
      // Reset form
      setFormData({
        nome: "",
        telefone: "",
        email: "",
        servico: "",
        endereco: "",
        mensagem: ""
      });
    },
    onError: () => {
      toast({
        title: "Erro ao enviar solicitação",
        description: "Tente novamente ou entre em contato diretamente.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.nome || !formData.telefone || !formData.email || !formData.servico || !formData.endereco || !formData.mensagem) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos do formulário.",
        variant: "destructive",
      });
      return;
    }

    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contato" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Entre em Contato</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Solicite seu orçamento gratuito ou tire suas dúvidas conosco
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="fade-in">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Solicitar Orçamento</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2" htmlFor="nome">Nome Completo</label>
                      <Input
                        type="text"
                        id="nome"
                        placeholder="Seu nome completo"
                        value={formData.nome}
                        onChange={(e) => handleInputChange('nome', e.target.value)}
                        required
                        data-testid="input-nome"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2" htmlFor="telefone">Telefone</label>
                      <Input
                        type="tel"
                        id="telefone"
                        placeholder="(11) 99999-9999"
                        value={formData.telefone}
                        onChange={(e) => handleInputChange('telefone', e.target.value)}
                        required
                        data-testid="input-telefone"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" htmlFor="email">E-mail</label>
                    <Input
                      type="email"
                      id="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                      data-testid="input-email"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" htmlFor="servico">Tipo de Serviço</label>
                    <Select value={formData.servico} onValueChange={(value) => handleInputChange('servico', value)} required>
                      <SelectTrigger data-testid="select-servico">
                        <SelectValue placeholder="Selecione um serviço" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residencial">Limpeza Residencial</SelectItem>
                        <SelectItem value="comercial">Limpeza Comercial</SelectItem>
                        <SelectItem value="pos-obra">Limpeza Pós-Obra</SelectItem>
                        <SelectItem value="tapetes">Limpeza de Tapetes</SelectItem>
                        <SelectItem value="periodica">Limpeza Periódica</SelectItem>
                        <SelectItem value="express">Limpeza Express</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" htmlFor="endereco">Endereço</label>
                    <Input
                      type="text"
                      id="endereco"
                      placeholder="Rua, número, bairro, cidade"
                      value={formData.endereco}
                      onChange={(e) => handleInputChange('endereco', e.target.value)}
                      required
                      data-testid="input-endereco"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" htmlFor="mensagem">Detalhes do Serviço</label>
                    <Textarea
                      id="mensagem"
                      rows={4}
                      placeholder="Descreva o tamanho do ambiente, frequência desejada e detalhes específicos..."
                      value={formData.mensagem}
                      onChange={(e) => handleInputChange('mensagem', e.target.value)}
                      required
                      data-testid="textarea-mensagem"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity"
                    disabled={contactMutation.isPending}
                    data-testid="button-enviar-solicitacao"
                  >
                    <Send className="w-5 h-5 inline mr-2" />
                    {contactMutation.isPending ? "Enviando..." : "Enviar Solicitação"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="fade-in space-y-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Informações de Contato</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Telefone</h4>
                      <p className="text-muted-foreground" data-testid="contact-whatsapp">(31) 98025-2882</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">E-mail</h4>
                      <p className="text-muted-foreground" data-testid="contact-email">contato@limpabrasil.agendaqui.online</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Endereço</h4>
                      <p className="text-muted-foreground" data-testid="contact-address">
                        São José da Lapa - MG
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Horário de Funcionamento</h4>
                      <p className="text-muted-foreground" data-testid="contact-hours">
                        Segunda a Sexta: 8h às 18h<br />
                        Sábado: 8h às 14h<br />
                        Domingo: Apenas emergências
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-6">
              <div className="flex items-center mb-4">
                <Gift className="w-6 h-6 text-secondary mr-3" />
                <h4 className="font-semibold text-secondary">Promoção Especial</h4>
              </div>
              <p className="text-sm">
                <strong>20% de desconto</strong> na primeira limpeza para novos clientes. 
                Válido até o final do mês!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
