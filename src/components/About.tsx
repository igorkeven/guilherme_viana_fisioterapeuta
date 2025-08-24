// src/components/About.tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award, Heart, Users } from "lucide-react";
import drGuilhermeOfficeImage from "@/assets/dr-guilherme-hero.jpg";

const About = () => {
  const achievements = [
    { icon: GraduationCap, title: "Formação em Fisioterapia", description: "Profissional graduado e habilitado para atuação clínica" },
    { icon: Award, title: "Especialização", description: "Fisioterapia Dermatofuncional & Estética Avançada" },
    { icon: Users, title: "Experiência", description: "Mais de 15 anos cuidando da saúde e bem-estar" },
    { icon: Heart, title: "Missão", description: "Cuidado humanizado e resultados naturais" },
  ];

  return (
    <section id="sobre" className="py-20 bg-gradient-to-b from-background to-medical-blue-light">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            
          </div>

          {/* BIO — texto extraído da imagem */}
          <Card className="border-0 shadow-card mb-12">
            <CardContent className="p-6 md:p-8">
             
            </CardContent>
          </Card>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Text */}
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
              Sobre o <span className="bg-gradient-primary bg-clip-text text-transparent">Dr. Guilherme Viana</span>
            </h3>
             <p className="text-text-secondary leading-relaxed mb-4">
                <span className="font-semibold text-text-primary">Graduado pela FPbe</span>, sou um profissional dedicado e
                apaixonado pela fisioterapia, com 22 anos de idade e um forte compromisso com o bem-estar dos meus pacientes.
              </p>
              <p className="text-text-secondary leading-relaxed mb-4">
                Minha missão é <span className="font-semibold text-primary">promover a recuperação da funcionalidade</span> e
                melhorar a qualidade de vida das pessoas, proporcionando-lhes{" "}
                <span className="font-semibold text-primary">uma vida mais saudável e feliz</span>.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Acredito que a fisioterapia vai além da reabilitação física; é uma oportunidade de trazer de volta{" "}
                <span className="font-semibold text-primary">a alegria de viver para cada paciente que atendo</span>.
              </p>

              <div className="space-y-3">
                <h4 className="font-semibold text-text-primary">Qualificações:</h4>
                <ul className="space-y-2 text-text-secondary">
                  <li className="flex items-center"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>Registro profissional ativo no CREFITO</li>
                  <li className="flex items-center"><span className="w-2 h-2 bg-accent rounded-full mr-3"></span>Formação e cursos avançados em estética facial e corporal</li>
                  <li className="flex items-center"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>Atualização contínua em reabilitação e dermatofuncional</li>
                </ul>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-card">
                <img
                  src={drGuilhermeOfficeImage}
                  alt="Dr. Guilherme Viana no consultório - Fisioterapeuta"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-gold rounded-full opacity-20"></div>
            </div>
          </div>

          {/* Achievements */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((A, i) => (
              <Card key={i} className="border-0 shadow-soft hover:shadow-card transition-all duration-300 transform hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="p-3 bg-gradient-primary rounded-full">
                      <A.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                  <h4 className="font-semibold text-text-primary mb-2">{A.title}</h4>
                  <p className="text-sm text-text-secondary">{A.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button
              size="lg"
              className="bg-gradient-primary hover:shadow-soft transition-all duration-300"
              onClick={() => document.getElementById("agendamento")?.scrollIntoView({ behavior: "smooth" })}
            >
              Agendar Avaliação
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
