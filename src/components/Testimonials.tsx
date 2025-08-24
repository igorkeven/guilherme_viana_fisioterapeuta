import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
{
  name: "Juliana Santos",
  age: "38 anos",
  treatment: "Fisioterapia Preventiva",
  text: "Profissional completo. Além da estética, cuidou da minha saúde de forma preventiva. Fisioterapeuta de confiança!",
  rating: 5,
  initials: "JS"
}

  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star 
        key={index} 
        className={`w-4 h-4 ${index < rating ? 'text-accent fill-current' : 'text-gray-300'}`} 
      />
    ));
  };

  return (
    <section id="depoimentos" className="py-20 bg-gradient-to-b from-background to-medical-blue-light">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            O que nossos <span className="bg-gradient-gold bg-clip-text text-transparent">pacientes</span> dizem
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            A satisfação dos nossos pacientes é nossa maior recompensa. 
            Confira alguns depoimentos reais de quem confia em nosso trabalho.
          </p>
          
          {/* Overall Rating */}
          <div className="flex items-center justify-center mt-8 space-x-4">
            <div className="flex items-center space-x-1">
              {renderStars(5)}
            </div>
            <div className="text-2xl font-bold text-text-primary">5.0</div>
            <div className="text-text-secondary">
              Baseado em +200 avaliações
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-soft hover:shadow-card transition-all duration-300 transform hover:scale-[1.02] group relative overflow-hidden">
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <Quote className="w-8 h-8 text-primary" />
              </div>
              
              <CardContent className="p-6">
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                
                {/* Testimonial Text */}
                <blockquote className="text-text-secondary leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </blockquote>
                
                {/* Patient Info */}
                <div className="flex items-center space-x-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-gradient-primary text-primary-foreground font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-text-primary">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {testimonial.age} • {testimonial.treatment}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-border">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">+2000</div>
            <div className="text-sm text-text-secondary">Pacientes Atendidos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">98%</div>
            <div className="text-sm text-text-secondary">Taxa de Satisfação</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">15+</div>
            <div className="text-sm text-text-secondary">Anos de Experiência</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">5.0</div>
            <div className="text-sm text-text-secondary">Avaliação Média</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;