import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import PropertyCard from "@/components/PropertyCard";
import SearchFilters, { FilterState } from "@/components/SearchFilters";
import { useProperties } from "@/hooks/useProperties";

const Properties = () => {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get("type") || "todos";

  const [filters, setFilters] = useState<FilterState>({
    search: "",
    type: initialType,
    propertyType: "todos",
    minPrice: "",
    maxPrice: "",
    bedrooms: "todos",
    city: "",
  });

  const { data: properties = [], isLoading } = useProperties({
    type: filters.type,
    propertyType: filters.propertyType,
    search: filters.search,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    bedrooms: filters.bedrooms,
  });

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-navy py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
            Nossos Imóveis
          </h1>
          <p className="text-primary-foreground/70">
            Encontre o imóvel perfeito entre nossas opções
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8">
        <SearchFilters onFilter={setFilters} compact />

        <div className="mt-8 mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {isLoading ? "Carregando..." : `${properties.length} imóvel(is) encontrado(s)`}
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-16">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-80 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-16">
            {properties.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground">Nenhum imóvel encontrado com os filtros selecionados.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;
