import { Building2, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-navy text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-gold flex items-center justify-center">
                <Building2 className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-display text-2xl font-bold">NovaLar</span>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Encontre o imóvel dos seus sonhos. Somos especialistas em venda e aluguel de imóveis com atendimento personalizado.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Links Rápidos</h4>
            <div className="flex flex-col gap-2">
              {[
                { to: "/", label: "Início" },
                { to: "/imoveis", label: "Imóveis" },
                { to: "/imoveis?type=venda", label: "Comprar" },
                { to: "/imoveis?type=aluguel", label: "Alugar" },
                { to: "/contato", label: "Contato" },
              ].map((link) => (
                <Link key={link.to} to={link.to} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Contato</h4>
            <div className="flex flex-col gap-3 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold" />
                <span>(11) 99999-9999</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold" />
                <span>contato@novalar.com.br</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" />
                <span>São Paulo, SP</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Horário</h4>
            <div className="flex flex-col gap-2 text-sm opacity-80">
              <p>Segunda a Sexta: 9h - 18h</p>
              <p>Sábado: 9h - 13h</p>
              <p>Domingo: Fechado</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm opacity-60">
          <p>© {new Date().getFullYear()} NovaLar Imobiliária. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
