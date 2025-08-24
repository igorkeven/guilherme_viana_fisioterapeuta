import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MapPin, Phone, Mail, Heart, Shield, Award } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const openWhatsApp = () => {
    const message =
      "Olá Dr. Guilherme! Vim pelo site e gostaria de mais informações.";
    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <footer className="bg-gradient-to-b from-medical-blue-light to-primary text-primary-foreground">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand & About */}
         {/* Brand & About */}
<div className="lg:col-span-2 space-y-4">
  <div className="flex items-center space-x-3">
    <img
      src="/logo_branca.png"
      alt="Logo"
      className="w-16 h-16"
    />
    <div>
      <h3 className="text-2xl font-bold mb-1">Dr. Guilherme Viana</h3>
      <p className="text-sm opacity-90">Fisioterapia & Estética</p>
    </div>
  </div>

  <p className="text-sm opacity-80 leading-relaxed max-w-md">
    Mais de 15 anos dedicados ao cuidado da sua saúde e autoestima.
    Oferecemos tratamentos personalizados com tecnologia de ponta e
    atendimento humanizado.
  </p>

  {/* Trust Badges */}
  <div className="flex flex-wrap gap-4 pt-4">
    <div className="flex items-center space-x-2 text-xs opacity-90">
      <Shield className="w-4 h-4" />
      <span>CREFITO Ativo</span>
    </div>
    <div className="flex items-center space-x-2 text-xs opacity-90">
      <Award className="w-4 h-4" />
      <span>Dermatofuncional</span>
    </div>
    <div className="flex items-center space-x-2 text-xs opacity-90">
      <Heart className="w-4 h-4" />
      <span>98% Satisfação</span>
    </div>
  </div>
</div>


          {/* Navigation Links */}
          <div>
            <h4 className="font-semibold mb-4">Navegação</h4>
            <nav className="space-y-2">
              {[
                { label: "Início", id: "inicio" },
                { label: "Sobre o Dr. Guilherme", id: "sobre" },
                { label: "Serviços", id: "servicos" },
                { label: "Depoimentos", id: "depoimentos" },
                { label: "Contato", id: "contato" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block text-sm opacity-80 hover:opacity-100 transition-opacity duration-300 text-left"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-0.5 opacity-80" />
                <div className="text-sm opacity-80">
                  <p>Rua das Flores, 123</p>
                  <p>Jardins, São Paulo - SP</p>
                  <p>CEP 01234-567</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 opacity-80" />
                <div className="text-sm opacity-80">
                  <p>(11) 99999-9999</p>
                  <p>(11) 3333-4444</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 opacity-80" />
                <p className="text-sm opacity-80">
                  contato@drguilhermeviana.com
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h5 className="font-medium mb-3 text-sm">Siga-nos</h5>
              <div className="flex space-x-3">
                <Button
                  size="sm"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary p-2"
                  onClick={openWhatsApp}
                >
                  <FaWhatsapp className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary p-2"
                  onClick={() =>
                    window.open(
                      "https://www.instagram.com/dr.guilherme_viana/",
                      "_blank"
                    )
                  }
                >
                  <FaInstagram className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 p-6 bg-primary-foreground/10 rounded-xl text-center">
          <h4 className="text-lg font-semibold mb-2">
            Pronto para Transformar sua Vida?
          </h4>
          <p className="text-sm opacity-90 mb-4">
            Agende sua consulta hoje mesmo e descubra como podemos ajudá-lo
          </p>
          <Button
            variant="secondary"
            onClick={() => scrollToSection("agendamento")}
            className="bg-primary-foreground text-primary hover:bg-opacity-90 transition-all duration-300"
          >
            Agendar Consulta Gratuita
          </Button>
        </div>
      </div>

      <Separator className="bg-primary-foreground/20" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm opacity-80 text-center md:text-left">
            <p>
              &copy; {currentYear} Dr. Guilherme Viana. Todos os direitos
              reservados.
            </p>
            <p className="text-xs mt-1">
              CREFITO ativo • Atendimento com hora marcada
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-xs opacity-80 items-center">
            <button className="hover:opacity-100 transition-opacity duration-300">
              Política de Privacidade
            </button>
            <button className="hover:opacity-100 transition-opacity duration-300">
              Termos de Uso
            </button>
            <button className="hover:opacity-100 transition-opacity duration-300">
              Cookies
            </button>

            {/* Desenvolvido por */}
            <span className="opacity-80">
              Desenvolvido por{" "}
              <a
                href="https://keventech.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-semibold"
              >
                Keven Tech
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
