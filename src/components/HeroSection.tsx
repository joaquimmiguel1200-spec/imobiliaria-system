import { useNavigate } from "react-router-dom";
import { Search, Building2, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden" aria-label="Banner principal">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          role="presentation"
          className="w-full h-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/90 via-navy/70 to-navy-dark/50" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-20">
        <div className="max-w-2xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 text-gold-light text-sm font-medium border border-gold/30">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              Imobiliária NovaLar
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            style={{ color: "hsl(var(--warm-white))" }}
          >
            Encontre o imóvel{" "}
            <span className="text-gradient-gold">perfeito</span>{" "}
            para você
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl leading-relaxed"
            style={{ color: "hsl(var(--warm-gray))" }}
          >
            Especialistas em venda e aluguel de imóveis. Milhares de opções para você encontrar seu próximo lar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Button
              size="lg"
              className="bg-gradient-gold text-accent-foreground font-semibold text-base px-8 hover:opacity-90 transition-opacity"
              onClick={() => navigate("/imoveis?type=venda")}
            >
              <Search className="w-5 h-5 mr-2" aria-hidden="true" />
              Comprar Imóvel
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8"
              onClick={() => navigate("/imoveis?type=aluguel")}
            >
              <Key className="w-5 h-5 mr-2" aria-hidden="true" />
              Alugar Imóvel
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex gap-8 pt-6"
          >
            {[
              { value: "300+", label: "Imóveis" },
              { value: "150+", label: "Clientes Felizes" },
              { value: "10+", label: "Anos de Experiência" },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="font-display text-2xl md:text-3xl font-bold text-gold">{stat.value}</p>
                <p className="text-xs md:text-sm" style={{ color: "hsl(var(--warm-gray))" }}>{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
