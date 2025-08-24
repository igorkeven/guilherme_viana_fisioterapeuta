// src/components/Services.tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Home, Brain, Dumbbell, Clock } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Activity, // ortopedia / movimento
      title: "Reabilitação ortopédica funcional",
      description:
        "Protocolos personalizados para recuperar mobilidade, força e função após lesões ortopédicas.",
      duration: "sessões de 45–60 min",
    },
    {
      icon: Home,
      title: "Atendimento domiciliar personalizado",
      description:
        "Cuidado profissional na sua casa, com planos sob medida para a sua realidade e rotina.",
      duration: "a combinar",
    },
    {
      icon: Brain,
      title: "Fisioterapia Neurológica",
      description:
        "Intervenções focadas em equilíbrio, coordenação e controle motor para condições neurológicas.",
      duration: "sessões de 45–60 min",
    },
    {
      icon: Dumbbell,
      title: "Fisioterapia Desportiva",
      description:
        "Prevenção e reabilitação de lesões esportivas, retorno seguro e performance com qualidade.",
      duration: "sessões de 45–60 min",
    },
  ];

  return (
    <section id="servicos" className="py-20 bg-gradient-to-b from-medical-blue-light to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Serviços <span className="bg-gradient-primary bg-clip-text text-transparent">oferecidos</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Atendimento humanizado e baseado em evidências, com foco em funcionalidade e qualidade de vida.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <Card
              key={index}
              className="relative border-0 shadow-soft hover:shadow-card transition-all duration-300 transform hover:scale-[1.02] group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-primary rounded-full group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex items-center text-sm text-text-secondary">
                    <Clock className="w-4 h-4 mr-1" />
                    {service.duration}
                  </div>
                </div>
                <CardTitle className="text-xl text-text-primary group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-text-secondary leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-semibold text-text-primary mb-4">Pronto para começar?</h3>
            <p className="text-text-secondary">
              Agende sua avaliação e receba um plano de tratamento personalizado para o seu objetivo.
            </p>
          </div>
          <Button
            size="lg"
            className="bg-gradient-primary hover:shadow-soft transition-all duration-300"
            onClick={() => document.getElementById("agendamento")?.scrollIntoView({ behavior: "smooth" })}
          >
            Agendar Avaliação
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
