import { useParams, Link } from "react-router-dom";
import { properties, formatPrice, propertyTypeLabels } from "@/data/properties";
import { Bed, Bath, Car, Maximize, MapPin, ArrowLeft, Phone, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ContactForm from "@/components/ContactForm";
import { useState } from "react";
import { motion } from "framer-motion";

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);
  const [currentImage, setCurrentImage] = useState(0);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="font-display text-2xl font-bold">Imóvel não encontrado</h1>
          <Link to="/imoveis"><Button>Voltar aos imóveis</Button></Link>
        </div>
      </div>
    );
  }

  const nextImage = () => setCurrentImage((c) => (c + 1) % property.images.length);
  const prevImage = () => setCurrentImage((c) => (c - 1 + property.images.length) % property.images.length);

  return (
    <div className="min-h-screen pb-16">
      {/* Back */}
      <div className="container mx-auto px-4 py-4">
        <Link to="/imoveis" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" /> Voltar aos imóveis
        </Link>
      </div>

      {/* Image gallery */}
      <div className="relative h-64 md:h-[28rem] lg:h-[32rem] overflow-hidden bg-muted">
        <motion.img
          key={currentImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          src={property.images[currentImage]}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        {property.images.length > 1 && (
          <>
            <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center hover:bg-card transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center hover:bg-card transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {property.images.map((_, i) => (
                <button key={i} onClick={() => setCurrentImage(i)} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentImage ? "bg-accent" : "bg-card/60"}`} />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge className={property.type === "venda" ? "bg-gradient-navy text-primary-foreground border-0" : "bg-gradient-gold text-accent-foreground border-0"}>
                  {property.type === "venda" ? "Venda" : "Aluguel"}
                </Badge>
                <Badge variant="secondary">{propertyTypeLabels[property.propertyType]}</Badge>
              </div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">{property.title}</h1>
              <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{property.address}, {property.neighborhood} - {property.city}/{property.state}</span>
              </div>
              <p className="font-display text-3xl md:text-4xl font-bold text-accent mt-4">
                {formatPrice(property.price, property.type)}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Bed, value: property.bedrooms, label: "Quartos" },
                { icon: Bath, value: property.bathrooms, label: "Banheiros" },
                { icon: Car, value: property.parkingSpots, label: "Vagas" },
                { icon: Maximize, value: `${property.area}m²`, label: "Área" },
              ].map((stat) => (
                <div key={stat.label} className="bg-secondary rounded-xl p-4 text-center">
                  <stat.icon className="w-5 h-5 text-accent mx-auto mb-1" />
                  <p className="font-display text-xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-3">Descrição</h2>
              <p className="text-muted-foreground leading-relaxed">{property.description}</p>
            </div>

            {/* Features */}
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-3">Características</h2>
              <div className="flex flex-wrap gap-2">
                {property.features.map((f) => (
                  <Badge key={f} variant="secondary" className="py-1.5 px-3">{f}</Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-card rounded-xl p-6 shadow-card sticky top-24">
              <h3 className="font-display text-lg font-semibold text-foreground mb-1">Interessado neste imóvel?</h3>
              <p className="text-sm text-muted-foreground mb-4">Agende uma visita ou solicite mais informações.</p>
              <ContactForm propertyTitle={property.title} />

              <div className="mt-4 flex flex-col gap-2">
                <Button variant="outline" className="w-full gap-2">
                  <Phone className="w-4 h-4" /> Ligar Agora
                </Button>
                <Button variant="outline" className="w-full gap-2">
                  <Calendar className="w-4 h-4" /> Agendar Visita
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
