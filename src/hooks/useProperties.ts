import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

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
      let query = supabase.from("properties").select("*").order("featured", { ascending: false }).order("created_at", { ascending: false });

      if (filters?.type && filters.type !== "todos") {
        query = query.eq("type", filters.type as "venda" | "aluguel");
      }
      if (filters?.propertyType && filters.propertyType !== "todos") {
        query = query.eq("property_type", filters.propertyType as "apartamento" | "casa" | "cobertura" | "terreno" | "comercial");
      }
      if (filters?.minPrice) {
        query = query.gte("price", parseInt(filters.minPrice));
      }
      if (filters?.maxPrice) {
        query = query.lte("price", parseInt(filters.maxPrice));
      }
      if (filters?.bedrooms && filters.bedrooms !== "todos") {
        query = query.gte("bedrooms", parseInt(filters.bedrooms));
      }
      if (filters?.search) {
        const s = `%${filters.search}%`;
        query = query.or(`title.ilike.${s},neighborhood.ilike.${s},city.ilike.${s},address.ilike.${s}`);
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
      const { data, error } = await supabase.from("properties").select("*").eq("id", id).single();
      if (error) throw error;
      return data as DBProperty;
    },
    enabled: !!id,
  });
};

export const useDeleteProperty = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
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
      const { error } = await supabase.from("properties").update(data).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["properties"] }),
  });
};
