export type Property = {
  id: string;
  title: string;
  type: "venda" | "aluguel";
  propertyType: "apartamento" | "casa" | "cobertura" | "terreno" | "comercial";
  price: number;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  parkingSpots: number;
  description: string;
  features: string[];
  images: string[];
  featured: boolean;
  lat?: number;
  lng?: number;
};

export const properties: Property[] = [
  {
    id: "1",
    title: "Apartamento de Luxo com Vista para o Mar",
    type: "venda",
    propertyType: "apartamento",
    price: 1850000,
    address: "Av. Atlântica, 1200",
    neighborhood: "Copacabana",
    city: "Rio de Janeiro",
    state: "RJ",
    bedrooms: 4,
    bathrooms: 3,
    area: 220,
    parkingSpots: 2,
    description: "Apartamento sofisticado com acabamento de alto padrão, varanda gourmet com vista panorâmica para o mar. Localizado em uma das avenidas mais nobres do Rio de Janeiro, próximo a restaurantes, comércios e transporte público.",
    features: ["Varanda Gourmet", "Vista Mar", "Piscina", "Academia", "Portaria 24h", "Churrasqueira"],
    images: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800", "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800"],
    featured: true,
  },
  {
    id: "2",
    title: "Casa em Condomínio Fechado",
    type: "venda",
    propertyType: "casa",
    price: 2300000,
    address: "Rua das Palmeiras, 450",
    neighborhood: "Alphaville",
    city: "São Paulo",
    state: "SP",
    bedrooms: 5,
    bathrooms: 4,
    area: 380,
    parkingSpots: 4,
    description: "Casa espaçosa em condomínio fechado com segurança 24h. Amplo jardim, piscina aquecida, espaço gourmet completo e home office. Acabamento premium com materiais importados.",
    features: ["Piscina Aquecida", "Jardim", "Espaço Gourmet", "Home Office", "Segurança 24h", "Playground"],
    images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"],
    featured: true,
  },
  {
    id: "3",
    title: "Cobertura Duplex no Centro",
    type: "venda",
    propertyType: "cobertura",
    price: 3200000,
    address: "Rua Augusta, 900",
    neighborhood: "Consolação",
    city: "São Paulo",
    state: "SP",
    bedrooms: 3,
    bathrooms: 4,
    area: 300,
    parkingSpots: 3,
    description: "Cobertura duplex com terraço privativo e vista espetacular da cidade. Projeto arquitetônico moderno, cozinha planejada, closet e banheira de hidromassagem.",
    features: ["Terraço Privativo", "Vista Cidade", "Hidromassagem", "Closet", "Cozinha Planejada", "Lareira"],
    images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800", "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800"],
    featured: true,
  },
  {
    id: "4",
    title: "Apartamento Moderno para Aluguel",
    type: "aluguel",
    propertyType: "apartamento",
    price: 4500,
    address: "Rua Oscar Freire, 300",
    neighborhood: "Jardins",
    city: "São Paulo",
    state: "SP",
    bedrooms: 2,
    bathrooms: 2,
    area: 95,
    parkingSpots: 1,
    description: "Apartamento totalmente mobiliado e decorado, pronto para morar. Localização privilegiada nos Jardins, próximo a restaurantes, lojas e vida noturna.",
    features: ["Mobiliado", "Ar Condicionado", "Lavanderia", "Portaria 24h"],
    images: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800", "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"],
    featured: false,
  },
  {
    id: "5",
    title: "Casa de Praia em Condomínio",
    type: "aluguel",
    propertyType: "casa",
    price: 8000,
    address: "Rua dos Coqueiros, 100",
    neighborhood: "Riviera de São Lourenço",
    city: "Bertioga",
    state: "SP",
    bedrooms: 4,
    bathrooms: 3,
    area: 250,
    parkingSpots: 2,
    description: "Casa de praia com amplo espaço, ideal para famílias. Condomínio com infraestrutura completa, incluindo praia privativa, quadras esportivas e área de lazer.",
    features: ["Praia Privativa", "Piscina", "Churrasqueira", "Quadra de Tênis", "Playground"],
    images: ["https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800", "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"],
    featured: true,
  },
  {
    id: "6",
    title: "Sala Comercial Premium",
    type: "aluguel",
    propertyType: "comercial",
    price: 6500,
    address: "Av. Paulista, 1800",
    neighborhood: "Bela Vista",
    city: "São Paulo",
    state: "SP",
    bedrooms: 0,
    bathrooms: 2,
    area: 120,
    parkingSpots: 2,
    description: "Sala comercial em edifício corporativo de alto padrão na Av. Paulista. Infraestrutura completa com piso elevado, ar condicionado central e sistema de segurança.",
    features: ["Piso Elevado", "Ar Central", "Segurança", "Auditório", "Copa"],
    images: ["https://images.unsplash.com/photo-1497366216548-37526070297c?w=800", "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800"],
    featured: false,
  },
  {
    id: "7",
    title: "Terreno em Loteamento Nobre",
    type: "venda",
    propertyType: "terreno",
    price: 950000,
    address: "Rua dos Ipês, Lote 15",
    neighborhood: "Granja Viana",
    city: "Cotia",
    state: "SP",
    bedrooms: 0,
    bathrooms: 0,
    area: 600,
    parkingSpots: 0,
    description: "Terreno plano em loteamento fechado com infraestrutura completa. Ruas asfaltadas, iluminação, rede de esgoto e água tratada. Ideal para construir a casa dos seus sonhos.",
    features: ["Terreno Plano", "Loteamento Fechado", "Infraestrutura Completa"],
    images: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"],
    featured: false,
  },
  {
    id: "8",
    title: "Apartamento Compacto e Funcional",
    type: "aluguel",
    propertyType: "apartamento",
    price: 2800,
    address: "Rua Vergueiro, 2500",
    neighborhood: "Vila Mariana",
    city: "São Paulo",
    state: "SP",
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    parkingSpots: 1,
    description: "Studio moderno e funcional, ideal para jovens profissionais. Próximo ao metrô, faculdades e centros comerciais. Condomínio com academia e coworking.",
    features: ["Próximo ao Metrô", "Academia", "Coworking", "Lavanderia Compartilhada"],
    images: ["https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800"],
    featured: false,
  },
];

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
