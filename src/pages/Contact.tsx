import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-navy py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">Fale Conosco</h1>
          <p className="text-primary-foreground/70 mt-2">Estamos prontos para ajudá-lo</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Entre em Contato</h2>
              <p className="text-muted-foreground leading-relaxed">
                Tire suas dúvidas, agende visitas ou solicite uma avaliação gratuita do seu imóvel.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: MapPin, title: "Endereço", text: "Av. Paulista, 1000 - São Paulo, SP" },
                { icon: Phone, title: "Telefone", text: "(11) 99999-9999" },
                { icon: Mail, title: "E-mail", text: "contato@novalar.com.br" },
                { icon: Clock, title: "Horário", text: "Seg-Sex: 9h-18h | Sáb: 9h-13h" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-4 bg-card rounded-xl shadow-card">
                  <div className="w-10 h-10 rounded-lg bg-gradient-gold flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Owner section */}
            <div className="bg-secondary rounded-xl p-6">
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Quer anunciar seu imóvel?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Preencha o formulário selecionando "Anunciar Meu Imóvel" e nossa equipe entrará em contato.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card rounded-xl p-6 md:p-8 shadow-card">
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">Envie sua mensagem</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
