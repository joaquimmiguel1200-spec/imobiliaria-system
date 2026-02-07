import { useState } from "react";
import { properties, Property, formatPrice, propertyTypeLabels } from "@/data/properties";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, Eye, Lock, LogIn } from "lucide-react";
import { toast } from "sonner";

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [data, setData] = useState<Property[]>([...properties]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // This is a demo admin panel - in production, use proper auth via Lovable Cloud
    if (password === "admin123") {
      setIsAuthenticated(true);
      toast.success("Acesso autorizado!");
    } else {
      toast.error("Senha incorreta.");
    }
  };

  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((p) => p.id !== id));
    toast.success("Imóvel removido com sucesso.");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-card rounded-xl shadow-card p-8 w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-gradient-navy flex items-center justify-center mx-auto">
              <Lock className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground">Painel Administrativo</h1>
            <p className="text-sm text-muted-foreground">Acesso restrito a administradores</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="password"
              placeholder="Senha de acesso"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button type="submit" className="w-full bg-gradient-gold text-accent-foreground hover:opacity-90 gap-2">
              <LogIn className="w-4 h-4" /> Entrar
            </Button>
          </form>
          <p className="text-xs text-center text-muted-foreground">
            Demonstração: senha "admin123"
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-navy py-8 md:py-12">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground">Painel Admin</h1>
            <p className="text-primary-foreground/70 text-sm">{data.length} imóveis cadastrados</p>
          </div>
          <Button
            variant="outline"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            onClick={() => setIsAuthenticated(false)}
          >
            Sair
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-card rounded-xl shadow-card overflow-hidden">
          {/* Mobile cards view */}
          <div className="block md:hidden p-4 space-y-4">
            {data.map((p) => (
              <div key={p.id} className="border border-border rounded-lg p-4 space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-sm truncate">{p.title}</p>
                    <p className="text-xs text-muted-foreground">{p.neighborhood}, {p.city}</p>
                  </div>
                  <Badge className={p.type === "venda" ? "bg-gradient-navy text-primary-foreground border-0 text-xs" : "bg-gradient-gold text-accent-foreground border-0 text-xs"}>
                    {p.type === "venda" ? "Venda" : "Aluguel"}
                  </Badge>
                </div>
                <p className="font-display font-bold text-accent">{formatPrice(p.price, p.type)}</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 text-xs" onClick={() => handleDelete(p.id)}>
                    <Trash2 className="w-3 h-3 mr-1" /> Excluir
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Imóvel</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Modalidade</TableHead>
                  <TableHead>Preço</TableHead>
                  <TableHead>Localização</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium max-w-[200px] truncate">{p.title}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{propertyTypeLabels[p.propertyType]}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={p.type === "venda" ? "bg-gradient-navy text-primary-foreground border-0" : "bg-gradient-gold text-accent-foreground border-0"}>
                        {p.type === "venda" ? "Venda" : "Aluguel"}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-display font-semibold text-accent">
                      {formatPrice(p.price, p.type)}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {p.neighborhood}, {p.city}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="ghost" asChild>
                          <a href={`/imovel/${p.id}`} target="_blank"><Eye className="w-4 h-4" /></a>
                        </Button>
                        <Button size="sm" variant="ghost" className="text-destructive" onClick={() => handleDelete(p.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
