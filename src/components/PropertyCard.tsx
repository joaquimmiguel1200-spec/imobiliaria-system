import { Link } from "react-router-dom";
import { Bed, Bath, Car, Maximize } from "lucide-react";
import { Property, formatPrice, propertyTypeLabels } from "@/data/properties";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const PropertyCard = ({ property, index = 0 }: PropertyCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link
        to={`/imovel/${property.id}`}
        className="group block bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
      >
        {/* Image */}
        <div className="relative h-52 md:h-56 overflow-hidden">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className={property.type === "venda" ? "bg-gradient-navy text-primary-foreground border-0" : "bg-gradient-gold text-accent-foreground border-0"}>
              {property.type === "venda" ? "Venda" : "Aluguel"}
            </Badge>
            <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm border-0">
              {propertyTypeLabels[property.propertyType]}
            </Badge>
          </div>
          {property.featured && (
            <div className="absolute top-3 right-3">
              <Badge className="bg-gradient-gold text-accent-foreground border-0 text-xs">
                ★ Destaque
              </Badge>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 md:p-5 space-y-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1 group-hover:text-accent transition-colors">
              {property.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {property.neighborhood}, {property.city} - {property.state}
            </p>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            {property.bedrooms > 0 && (
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4" />
                <span>{property.bedrooms}</span>
              </div>
            )}
            {property.bathrooms > 0 && (
              <div className="flex items-center gap-1">
                <Bath className="w-4 h-4" />
                <span>{property.bathrooms}</span>
              </div>
            )}
            {property.parkingSpots > 0 && (
              <div className="flex items-center gap-1">
                <Car className="w-4 h-4" />
                <span>{property.parkingSpots}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Maximize className="w-4 h-4" />
              <span>{property.area}m²</span>
            </div>
          </div>

          {/* Price */}
          <div className="pt-3 border-t border-border">
            <p className="font-display text-xl font-bold text-accent">
              {formatPrice(property.price, property.type)}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;
