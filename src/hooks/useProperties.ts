import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { sanitizeInput, isValidUUID } from "@/lib/security";

export interface DBProperty {
  id: string;
  title: string;
  type: "venda" | "aluguel";
  property_type: "apartamento" | "casa" | "cobertura" | "terreno" | "comercial";
  price: number;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  parking_spots: number;
  description: string;
  features: string[];
  images: string[];
  featured: boolean;
  lat: number | null;
  lng: number | null;
  created_at: string;
  updated_at: string;
}

export const formatPrice = (price: number, type: "venda" | "aluguel") => {
  const formatted = price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  return type === "aluguel" ? `${formatted}/mês` : formatted;
};

export const propertyTypeLabels: Record<string, string> = {
  apartamento: "Apartamento",
  casa: "Casa",
  cobertura: "Cobertura",
  terreno: "Terreno",
  comercial: "Comercial",
};

// Allowed filter values to prevent injection
const VALID_TYPES = new Set(["venda", "aluguel", "todos"]);
const VALID_PROPERTY_TYPES = new Set(["apartamento", "casa", "cobertura", "terreno", "comercial", "todos"]);
const VALID_BEDROOMS = new Set(["todos", "1", "2", "3", "4"]);

export const useProperties = (filters?: {
  type?: string;
  propertyType?: string;
  search?: string;
  minPrice?: string;
  maxPrice?: string;
  bedrooms?: string;
}) => {
  return useQuery({
    queryKey: ["properties", filters],
    queryFn: async () => {
      let query = supabase
        .from("properties")
        .select("*")
        .order("featured", { ascending: false })
        .order("created_at", { ascending: false });

      // Validate filter values against allowlists
      if (filters?.type && VALID_TYPES.has(filters.type) && filters.type !== "todos") {
        query = query.eq("type", filters.type as "venda" | "aluguel");
      }
      if (filters?.propertyType && VALID_PROPERTY_TYPES.has(filters.propertyType) && filters.propertyType !== "todos") {
        query = query.eq("property_type", filters.propertyType as DBProperty["property_type"]);
      }
      if (filters?.minPrice) {
        const min = Math.max(0, parseInt(filters.minPrice) || 0);
        if (min > 0) query = query.gte("price", min);
      }
      if (filters?.maxPrice) {
        const max = Math.max(0, parseInt(filters.maxPrice) || 0);
        if (max > 0) query = query.lte("price", max);
      }
      if (filters?.bedrooms && VALID_BEDROOMS.has(filters.bedrooms) && filters.bedrooms !== "todos") {
        query = query.gte("bedrooms", parseInt(filters.bedrooms));
      }
      if (filters?.search) {
        // Sanitize search input and limit length
        const sanitized = sanitizeInput(filters.search, 100);
        if (sanitized.length >= 2) {
          const s = `%${sanitized}%`;
          query = query.or(`title.ilike.${s},neighborhood.ilike.${s},city.ilike.${s},address.ilike.${s}`);
        }
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as DBProperty[];
    },
  });
};

export const useProperty = (id: string) => {
  return useQuery({
    queryKey: ["property", id],
    queryFn: async () => {
      // Validate UUID format before querying
      if (!isValidUUID(id)) throw new Error("ID de imóvel inválido");
      const { data, error } = await supabase.from("properties").select("*").eq("id", id).single();
      if (error) throw error;
      return data as DBProperty;
    },
    enabled: !!id && isValidUUID(id),
  });
};

export const useDeleteProperty = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!isValidUUID(id)) throw new Error("ID inválido");
      const { error } = await supabase.from("properties").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["properties"] }),
  });
};

export const useCreateProperty = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (property: Omit<DBProperty, "id" | "created_at" | "updated_at">) => {
      const { error } = await supabase.from("properties").insert(property);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["properties"] }),
  });
};

export const useUpdateProperty = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<DBProperty> & { id: string }) => {
      if (!isValidUUID(id)) throw new Error("ID inválido");
      const { error } = await supabase.from("properties").update(data).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["properties"] }),
  });
};
