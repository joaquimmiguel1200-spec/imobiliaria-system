import { useAuth } from "@/contexts/AuthContext";
import { useFavorites } from "@/hooks/useFavorites";
import { useProperties, DBProperty } from "@/hooks/useProperties";
import PropertyCard from "@/components/PropertyCard";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, LogIn } from "lucide-react";

const Favorites = () => {
  const { user } = useAuth();
  const { data: favoriteIds = [] } = useFavorites();
  const { data: allProperties = [], isLoading } = useProperties();

  const favorites = allProperties.filter((p) => favoriteIds.includes(p.id));

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto" />
          <h1 className="font-display text-2xl font-bold text-foreground">Meus Favoritos</h1>
          <p className="text-muted-foreground">Faça login para salvar seus imóveis favoritos.</p>
          <Link to="/login">
            <Button className="bg-gradient-gold text-accent-foreground gap-2">
              <LogIn className="w-4 h-4" /> Fazer Login
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-navy py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
            Meus Favoritos
          </h1>
          <p className="text-primary-foreground/70">
            {favorites.length} imóvel(is) salvo(s)
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : favorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 space-y-4">
            <Heart className="w-16 h-16 text-muted-foreground mx-auto" />
            <p className="text-lg text-muted-foreground">Você ainda não favoritou nenhum imóvel.</p>
            <Link to="/imoveis">
              <Button className="bg-gradient-gold text-accent-foreground">Explorar Imóveis</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
