import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Send } from "lucide-react";

interface ContactFormProps {
  propertyTitle?: string;
  variant?: "default" | "owner";
}

const ContactForm = ({ propertyTitle, variant = "default" }: ContactFormProps) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(
        variant === "owner"
          ? "Obrigado! Entraremos em contato para avaliar seu imóvel."
          : "Mensagem enviada com sucesso! Retornaremos em breve."
      );
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Nome completo" required />
        <Input placeholder="E-mail" type="email" required />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Telefone / WhatsApp" required />
        {variant === "owner" ? (
          <Select>
            <SelectTrigger><SelectValue placeholder="Tipo de Imóvel" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="apartamento">Apartamento</SelectItem>
              <SelectItem value="casa">Casa</SelectItem>
              <SelectItem value="cobertura">Cobertura</SelectItem>
              <SelectItem value="terreno">Terreno</SelectItem>
              <SelectItem value="comercial">Comercial</SelectItem>
            </SelectContent>
          </Select>
        ) : (
          <Select>
            <SelectTrigger><SelectValue placeholder="Interesse" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="visita">Agendar Visita</SelectItem>
              <SelectItem value="info">Mais Informações</SelectItem>
              <SelectItem value="proposta">Fazer Proposta</SelectItem>
            </SelectContent>
          </Select>
        )}
      </div>
      {propertyTitle && (
        <Input value={`Referente ao imóvel: ${propertyTitle}`} readOnly className="bg-muted" />
      )}
      <Textarea
        placeholder={variant === "owner" ? "Descreva seu imóvel (localização, tamanho, características)..." : "Sua mensagem..."}
        rows={4}
        required
      />
      <Button type="submit" disabled={loading} className="w-full bg-gradient-gold text-accent-foreground hover:opacity-90 font-semibold">
        <Send className="w-4 h-4 mr-2" />
        {loading ? "Enviando..." : variant === "owner" ? "Anunciar Meu Imóvel" : "Enviar Mensagem"}
      </Button>
    </form>
  );
};

export default ContactForm;
