// src/components/Hero.tsx
import { Button } from "@/components/ui/button";
import { Calendar, Award, Users } from "lucide-react";
import drGuilhermeImage from "@/assets/dr-guilherme-hero.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center bg-gradient-to-br from-medical-blue-light via-background to-accent-light overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-primary"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary leading-tight">
                Fisioterapia que cuida da sua{" "}
                <span className="bg-gradient-primary bg-clip-text text-transparent">saúde</span>{" "}
                e{" "}
                <span className="bg-gradient-gold bg-clip-text text-transparent">autoestima</span>{" "}
                com excelência
              </h1>
              <p className="text-xl text-text-secondary max-w-2xl leading-relaxed">
                Atendimento humanizado e protocolos fisioterapêuticos em saúde e estética.
                Experiência, acolhimento e resultados naturais.
              </p>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-8 py-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-text-primary">+2000</div>
                  <div className="text-sm text-text-secondary">Pacientes</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-accent/10 rounded-full">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-semibold text-text-primary">15+</div>
                  <div className="text-sm text-text-secondary">Anos</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-text-primary">98%</div>
                  <div className="text-sm text-text-secondary">Satisfação</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={() => scrollToSection("agendamento")}
                className="bg-gradient-primary hover:shadow-soft transition-all duration-300 transform hover:scale-105"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Agende sua Consulta
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("sobre")}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Conheça o Profissional
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-gold rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-primary rounded-full opacity-15 animate-pulse delay-1000"></div>

              <div className="relative z-10 overflow-hidden rounded-2xl shadow-card">
                <img
                  src={drGuilhermeImage}
                  alt="Dr. Guilherme Viana - Fisioterapeuta especializado em saúde e estética"
                  className="w-full max-w-md h-auto object-cover"
                />
              </div>

              <div className="absolute -bottom-4 -left-4 bg-background border border-border rounded-xl p-4 shadow-card">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div>
                    <div className="font-semibold text-sm text-text-primary">Disponível Agora</div>
                    <div className="text-xs text-text-secondary">Pronto para atendê-lo</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
