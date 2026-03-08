import { useParams, Link } from "react-router-dom";
import { useProperty, formatPrice, propertyTypeLabels } from "@/hooks/useProperties";
import { Bed, Bath, Car, Maximize, MapPin, ArrowLeft, Phone, Calendar, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ContactForm from "@/components/ContactForm";
import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { useFavorites, useToggleFavorite } from "@/hooks/useFavorites";
import { toast } from "sonner";
import { isValidUUID, sanitizeHTML } from "@/lib/security";

const PropertyDetail = () => {
  const { id } = useParams();
  const isValidId = id ? isValidUUID(id) : false;
  const { data: property, isLoading } = useProperty(isValidId ? id! : "");
  const [currentImage, setCurrentImage] = useState(0);
  const { user } = useAuth();
  const { data: favoriteIds = [] } = useFavorites();
  const toggleFavorite = useToggleFavorite();

  if (!id || !isValidId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="font-display text-2xl font-bold">Imóvel não encontrado</h1>
          <Link to="/imoveis"><Button>Voltar aos imóveis</Button></Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Carregando...</div>
      </div>
    );
  }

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

  const isFavorited = favoriteIds.includes(property.id);
  const safeImages = property.images.length > 0 ? property.images : ["/placeholder.svg"];
  const nextImage = () => setCurrentImage((c) => (c + 1) % safeImages.length);
  const prevImage = () => setCurrentImage((c) => (c - 1 + safeImages.length) % safeImages.length);

  const handleFavorite = () => {
    if (!user) {
      toast.error("Faça login para favoritar.");
      return;
    }
    toggleFavorite.mutate({ propertyId: property.id, isFavorited });
  };

  return (
    <div className="min-h-screen pb-16">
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
          src={safeImages[currentImage]}
          alt={`${sanitizeHTML(property.title)} - Foto ${currentImage + 1}`}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {safeImages.length > 1 && (
          <>
            <button onClick={prevImage} aria-label="Foto anterior" className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center hover:bg-card transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={nextImage} aria-label="Próxima foto" className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center hover:bg-card transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {safeImages.map((_, i) => (
                <button key={i} onClick={() => setCurrentImage(i)} aria-label={`Foto ${i + 1}`} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentImage ? "bg-accent" : "bg-card/60"}`} />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge className={property.type === "venda" ? "bg-gradient-navy text-primary-foreground border-0" : "bg-gradient-gold text-accent-foreground border-0"}>
                  {property.type === "venda" ? "Venda" : "Aluguel"}
                </Badge>
                <Badge variant="secondary">{propertyTypeLabels[property.property_type]}</Badge>
              </div>
              <div className="flex items-start justify-between">
                <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">{sanitizeHTML(property.title)}</h1>
                <Button variant="ghost" size="icon" onClick={handleFavorite} aria-label={isFavorited ? "Remover dos favoritos" : "Adicionar aos favoritos"}>
                  <Heart className={`w-6 h-6 ${isFavorited ? "fill-destructive text-destructive" : "text-muted-foreground"}`} />
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{sanitizeHTML(property.address)}, {sanitizeHTML(property.neighborhood)} - {sanitizeHTML(property.city)}/{sanitizeHTML(property.state)}</span>
              </div>
              <p className="font-display text-3xl md:text-4xl font-bold text-accent mt-4">
                {formatPrice(property.price, property.type)}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Bed, value: property.bedrooms, label: "Quartos" },
                { icon: Bath, value: property.bathrooms, label: "Banheiros" },
                { icon: Car, value: property.parking_spots, label: "Vagas" },
                { icon: Maximize, value: `${property.area}m²`, label: "Área" },
              ].map((stat) => (
                <div key={stat.label} className="bg-secondary rounded-xl p-4 text-center">
                  <stat.icon className="w-5 h-5 text-accent mx-auto mb-1" aria-hidden="true" />
                  <p className="font-display text-xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-3">Descrição</h2>
              <p className="text-muted-foreground leading-relaxed">{sanitizeHTML(property.description)}</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-3">Características</h2>
              <div className="flex flex-wrap gap-2">
                {property.features.map((f) => (
                  <Badge key={f} variant="secondary" className="py-1.5 px-3">{sanitizeHTML(f)}</Badge>
                ))}
              </div>
            </div>
          </div>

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
