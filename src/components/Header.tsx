import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo + Nome lado a lado */}
          <div className="flex items-center space-x-3">
            <img src="logo_azul.png" alt="Logo Dr. Guilherme" className="w-20 h-20" />
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold text-primary leading-tight">
                Dr. Guilherme Viana
              </h1>
              <p className="text-sm text-text-secondary">Fisioterapia & Estética</p>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-text-secondary hover:text-primary transition-colors duration-300"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className="text-text-secondary hover:text-primary transition-colors duration-300"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className="text-text-secondary hover:text-primary transition-colors duration-300"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("depoimentos")}
              className="text-text-secondary hover:text-primary transition-colors duration-300"
            >
              Depoimentos
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className="text-text-secondary hover:text-primary transition-colors duration-300"
            >
              Contato
            </button>
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <Phone className="w-4 h-4" />
              <span>(11) 99999-9999</span>
            </div>
            <Button
              onClick={() => scrollToSection("agendamento")}
              className="bg-gradient-primary hover:shadow-soft transition-all duration-300"
            >
              Agendar Consulta
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="outline"
            size="sm"
            className="md:hidden"
            onClick={() => scrollToSection("agendamento")}
          >
            Agendar
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
