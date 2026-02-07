import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import PropertyCard from "@/components/PropertyCard";
import SearchFilters, { FilterState } from "@/components/SearchFilters";
import { properties } from "@/data/properties";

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

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (filters.type !== "todos" && p.type !== filters.type) return false;
      if (filters.propertyType !== "todos" && p.propertyType !== filters.propertyType) return false;
      if (filters.bedrooms !== "todos" && p.bedrooms < parseInt(filters.bedrooms)) return false;
      if (filters.minPrice && p.price < parseInt(filters.minPrice)) return false;
      if (filters.maxPrice && p.price > parseInt(filters.maxPrice)) return false;
      if (filters.search) {
        const s = filters.search.toLowerCase();
        const match =
          p.title.toLowerCase().includes(s) ||
          p.neighborhood.toLowerCase().includes(s) ||
          p.city.toLowerCase().includes(s) ||
          p.address.toLowerCase().includes(s);
        if (!match) return false;
      }
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-navy py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
            Nossos Imóveis
          </h1>
          <p className="text-primary-foreground/70">
            Encontre o imóvel perfeito entre nossas {properties.length} opções
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8">
        <SearchFilters onFilter={setFilters} compact />

        <div className="mt-8 mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filtered.length} imóvel(is) encontrado(s)
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-16">
            {filtered.map((property, i) => (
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
