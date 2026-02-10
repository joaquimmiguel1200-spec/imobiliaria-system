import HeroSection from "@/components/HeroSection";
import PropertyCard from "@/components/PropertyCard";
import ContactForm from "@/components/ContactForm";
import { useProperties } from "@/hooks/useProperties";
import { ArrowRight, Home, Key, Shield, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Index = () => {
  const { data: properties = [] } = useProperties();
  const featured = properties.filter((p) => p.featured).slice(0, 4);

  return (
    <div>
      <HeroSection />

      {/* Featured Properties */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Imóveis em <span className="text-gradient-gold">Destaque</span>
              </h2>
              <p className="text-muted-foreground mt-2">
                Selecionamos as melhores oportunidades para você
              </p>
            </div>
            <Link to="/imoveis">
              <Button variant="ghost" className="hidden md:flex gap-2 text-accent hover:text-accent">
                Ver todos <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/imoveis">
              <Button className="bg-gradient-gold text-accent-foreground gap-2">
                Ver todos os imóveis <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 md:py-24 bg-secondary" aria-labelledby="services-heading">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 id="services-heading" className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Por que escolher a <span className="text-gradient-gold">NovaLar</span>?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Home, title: "Amplo Portfólio", desc: "Centenas de imóveis para venda e aluguel em diversas localidades." },
              { icon: Users, title: "Atendimento Personalizado", desc: "Equipe dedicada para encontrar o imóvel ideal para você." },
              { icon: Shield, title: "Segurança Jurídica", desc: "Toda documentação verificada e processo seguro do início ao fim." },
              { icon: Key, title: "Facilidade", desc: "Processo simplificado de compra, venda e aluguel com suporte completo." },
            ].map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-card text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center mx-auto">
                  <service.icon className="w-6 h-6 text-accent-foreground" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Owner CTA */}
      <section className="py-16 md:py-24" aria-labelledby="owner-heading">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 id="owner-heading" className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Quer <span className="text-gradient-gold">anunciar</span> seu imóvel?
              </h2>
              <p className="text-muted-foreground mt-4 leading-relaxed">
                Preencha o formulário e nossa equipe entrará em contato para avaliar seu imóvel e criar o melhor anúncio.
              </p>
            </div>
            <div className="bg-card rounded-xl p-6 md:p-8 shadow-card">
              <ContactForm variant="owner" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
