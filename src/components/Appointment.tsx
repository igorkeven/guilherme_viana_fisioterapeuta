import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, User, Phone, Mail, MessageCircle } from "lucide-react";
import { FaWhatsapp, FaTimes, FaMailBulk, FaPhone, FaCalendarAlt } from "react-icons/fa";

import { useToast } from "@/hooks/use-toast";

const Appointment = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: ""
  });

 const services = [
  "Reabilitação Ortopédica Funcional",
  "Atendimento Domiciliar Personalizado",
  "Fisioterapia Neurológica",
  "Fisioterapia Desportiva",
  "Consulta Inicial",
  "Outro"
];

  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulated form submission
    toast({
      title: "Agendamento Solicitado!",
      description: "Entraremos em contato em até 2 horas para confirmar sua consulta.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      date: "",
      time: "",
      message: ""
    });
  };

  const handleWhatsAppBooking = () => {
    const message = `Olá Dr. Guilherme! Vim pelo site e gostaria de agendar uma consulta.

Nome: ${formData.name || '[A preencher]'}
Serviço: ${formData.service || '[A definir]'}
Data preferida: ${formData.date || '[A definir]'}
Horário: ${formData.time || '[A definir]'}

Aguardo retorno. Obrigado!`;

    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="agendamento" className="py-20 bg-gradient-to-b from-medical-blue-light to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Agende sua <span className="bg-gradient-primary bg-clip-text text-transparent">Consulta</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Escolha a forma mais conveniente para agendar seu atendimento. 
            Estamos aqui para cuidar de você com toda atenção que merece.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Online Form */}
            <Card className="border-0 shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center text-text-primary">
                  <FaCalendarAlt className="w-5 h-5 mr-2 text-primary" />
                  Agendamento Online
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="flex items-center text-text-primary">
                        <User className="w-4 h-4 mr-2" />
                        Nome Completo
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Seu nome completo"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center text-text-primary">
                        <Phone className="w-4 h-4 mr-2" />
                        Telefone
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="(11) 99999-9999"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center text-text-primary">
                      <Mail className="w-4 h-4 mr-2" />
                      E-mail
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-text-primary">Serviço Desejado</Label>
                    <Select onValueChange={(value) => setFormData(prev => ({ ...prev, service: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o serviço" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date" className="text-text-primary">Data Preferida</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-text-primary">Horário</Label>
                      <Select onValueChange={(value) => setFormData(prev => ({ ...prev, time: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o horário" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-text-primary">Mensagem (opcional)</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Conte-nos um pouco sobre suas expectativas ou dúvidas..."
                      rows={3}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-primary hover:shadow-soft transition-all duration-300"
                  >
                    Enviar Solicitação
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* WhatsApp & Info */}
            <div className="space-y-6">
              {/* WhatsApp Card */}
              <Card className="border-0 shadow-card bg-gradient-to-br from-green-50 to-green-100">
                <CardHeader>
                  <CardTitle className="flex items-center text-green-800">
                    <FaWhatsapp className="w-5 h-5 mr-2" />
                    Agendamento via WhatsApp
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-green-700 mb-6">
                    Prefere agendar pelo WhatsApp? Clique no botão abaixo e será 
                    direcionado para uma conversa direta conosco.
                  </p>
                  <Button 
                    onClick={handleWhatsAppBooking}
                    className="w-full bg-green-600 hover:bg-green-700 text-white transition-all duration-300"
                  >
                    <FaWhatsapp className="w-4 h-4 mr-2" />
                    Agendar pelo WhatsApp
                  </Button>
                </CardContent>
              </Card>

              {/* Info Cards */}
              <Card className="border-0 shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center text-text-primary">
                    <Clock className="w-5 h-5 mr-2 text-primary" />
                    Horários de Atendimento
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Segunda à Sexta:</span>
                    <span className="font-medium text-text-primary">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Sábado:</span>
                    <span className="font-medium text-text-primary">09:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Domingo:</span>
                    <span className="font-medium text-text-primary">Fechado</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-soft bg-gradient-to-br from-accent-light to-background">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-text-primary mb-2">
                    Primeira Consulta Gratuita
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Para novos pacientes, oferecemos uma consulta inicial gratuita 
                    onde você pode conhecer nossos serviços e tirar todas as suas dúvidas.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;