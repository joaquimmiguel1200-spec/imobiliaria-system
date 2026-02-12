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

interface ContactFormProps {
  propertyTitle?: string;
  variant?: "default" | "owner";
}

const contactSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(100),
  email: z.string().email("E-mail inválido").max(255),
  phone: z.string().min(10, "Telefone deve ter pelo menos 10 dígitos").max(20),
  interest: z.string().optional(),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres").max(2000),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const ContactForm = ({ propertyTitle, variant = "default" }: ContactFormProps) => {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", interest: "", message: "" },
  });

  const onSubmit = (data: ContactFormValues) => {
    form.reset();
    toast.success(
      variant === "owner"
        ? "Obrigado! Entraremos em contato para avaliar seu imóvel."
        : "Mensagem enviada com sucesso! Retornaremos em breve."
    );
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem>
              <FormControl><Input placeholder="Nome completo" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="email" render={({ field }) => (
            <FormItem>
              <FormControl><Input placeholder="E-mail" type="email" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField control={form.control} name="phone" render={({ field }) => (
            <FormItem>
              <FormControl><Input placeholder="Telefone / WhatsApp" {...field} /></FormControl>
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
          <Input value={`Referente ao imóvel: ${propertyTitle}`} readOnly className="bg-muted" />
        )}
        <FormField control={form.control} name="message" render={({ field }) => (
          <FormItem>
            <FormControl>
              <Textarea
                placeholder={variant === "owner" ? "Descreva seu imóvel (localização, tamanho, características)..." : "Sua mensagem..."}
                rows={4}
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <Button type="submit" disabled={form.formState.isSubmitting} className="w-full bg-gradient-gold text-accent-foreground hover:opacity-90 font-semibold">
          <Send className="w-4 h-4 mr-2" />
          {form.formState.isSubmitting ? "Enviando..." : variant === "owner" ? "Anunciar Meu Imóvel" : "Enviar Mensagem"}
        </Button>
      </form>
    </Form>
  );
};

export default ContactForm;
