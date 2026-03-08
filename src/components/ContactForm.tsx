import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { useState } from "react";
import { checkRateLimit } from "@/lib/security";

interface ContactFormProps {
  propertyTitle?: string;
  variant?: "default" | "owner";
}

// Strict validation schema
const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .max(100, "Nome deve ter no máximo 100 caracteres")
    .regex(/^[a-zA-ZÀ-ÿ\s'-]+$/, "Nome contém caracteres inválidos"),
  email: z
    .string()
    .email("E-mail inválido")
    .max(255, "E-mail deve ter no máximo 255 caracteres")
    .transform((v) => v.toLowerCase().trim()),
  phone: z
    .string()
    .min(10, "Telefone deve ter pelo menos 10 dígitos")
    .max(20, "Telefone deve ter no máximo 20 caracteres")
    .regex(/^[\d\s()+-]+$/, "Telefone contém caracteres inválidos"),
  interest: z.string().optional(),
  message: z
    .string()
    .min(10, "Mensagem deve ter pelo menos 10 caracteres")
    .max(2000, "Mensagem deve ter no máximo 2000 caracteres"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

// Allowed interest values
const VALID_INTERESTS_DEFAULT = ["visita", "info", "proposta"];
const VALID_INTERESTS_OWNER = ["apartamento", "casa", "cobertura", "terreno", "comercial"];

const ContactForm = ({ propertyTitle, variant = "default" }: ContactFormProps) => {
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", interest: "", message: "" },
  });

  const onSubmit = (data: ContactFormValues) => {
    // Rate limit: 3 submissions per 5 minutes
    if (!checkRateLimit("contact_form", 3, 300_000)) {
      toast.error("Muitas mensagens enviadas. Aguarde alguns minutos.");
      return;
    }

    // Validate interest against allowlist
    if (data.interest) {
      const validInterests = variant === "owner" ? VALID_INTERESTS_OWNER : VALID_INTERESTS_DEFAULT;
      if (!validInterests.includes(data.interest)) {
        toast.error("Opção de interesse inválida.");
        return;
      }
    }

    setSubmitting(true);

    // Simulate submission (replace with actual API call)
    setTimeout(() => {
      form.reset();
      setSubmitting(false);
      toast.success(
        variant === "owner"
          ? "Obrigado! Entraremos em contato para avaliar seu imóvel."
          : "Mensagem enviada com sucesso! Retornaremos em breve."
      );
    }, 500);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem>
              <FormControl><Input placeholder="Nome completo" maxLength={100} {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="email" render={({ field }) => (
            <FormItem>
              <FormControl><Input placeholder="E-mail" type="email" maxLength={255} {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField control={form.control} name="phone" render={({ field }) => (
            <FormItem>
              <FormControl><Input placeholder="Telefone / WhatsApp" maxLength={20} {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="interest" render={({ field }) => (
            <FormItem>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder={variant === "owner" ? "Tipo de Imóvel" : "Interesse"} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {variant === "owner" ? (
                    <>
                      <SelectItem value="apartamento">Apartamento</SelectItem>
                      <SelectItem value="casa">Casa</SelectItem>
                      <SelectItem value="cobertura">Cobertura</SelectItem>
                      <SelectItem value="terreno">Terreno</SelectItem>
                      <SelectItem value="comercial">Comercial</SelectItem>
                    </>
                  ) : (
                    <>
                      <SelectItem value="visita">Agendar Visita</SelectItem>
                      <SelectItem value="info">Mais Informações</SelectItem>
                      <SelectItem value="proposta">Fazer Proposta</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />
        </div>
        {propertyTitle && (
          <Input value={`Referente ao imóvel: ${propertyTitle}`} readOnly className="bg-muted" tabIndex={-1} />
        )}
        <FormField control={form.control} name="message" render={({ field }) => (
          <FormItem>
            <FormControl>
              <Textarea
                placeholder={variant === "owner" ? "Descreva seu imóvel (localização, tamanho, características)..." : "Sua mensagem..."}
                rows={4}
                maxLength={2000}
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <Button type="submit" disabled={submitting} className="w-full bg-gradient-gold text-accent-foreground hover:opacity-90 font-semibold">
          <Send className="w-4 h-4 mr-2" />
          {submitting ? "Enviando..." : variant === "owner" ? "Anunciar Meu Imóvel" : "Enviar Mensagem"}
        </Button>
      </form>
    </Form>
  );
};

export default ContactForm;
