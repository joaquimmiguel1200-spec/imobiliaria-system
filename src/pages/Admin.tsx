import { useState } from "react";
import { useProperties, useDeleteProperty, formatPrice, propertyTypeLabels, DBProperty } from "@/hooks/useProperties";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye, Trash2, LogOut } from "lucide-react";
import { toast } from "sonner";
import { Navigate } from "react-router-dom";

const Admin = () => {
  const { user, isAdmin, loading, signOut } = useAuth();
  const { data: properties = [], isLoading } = useProperties();
  const deleteProperty = useDeleteProperty();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Verificando acesso...</div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-foreground">Acesso Negado</h1>
          <p className="text-muted-foreground">Você não tem permissão de administrador. Solicite acesso ao gerente.</p>
          <Button onClick={signOut} variant="outline">Sair</Button>
        </div>
      </div>
    );
  }

  const handleDelete = (id: string) => {
    deleteProperty.mutate(id, {
      onSuccess: () => toast.success("Imóvel removido com sucesso."),
      onError: () => toast.error("Erro ao remover imóvel."),
    });
  };

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-navy py-8 md:py-12">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground">Painel Admin</h1>
            <p className="text-primary-foreground/70 text-sm">{properties.length} imóveis cadastrados</p>
          </div>
          <Button
            variant="outline"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2"
            onClick={signOut}
          >
            <LogOut className="w-4 h-4" /> Sair
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-card rounded-xl shadow-card overflow-hidden">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground">Carregando...</div>
          ) : (
            <>
              {/* Mobile cards */}
              <div className="block md:hidden p-4 space-y-4">
                {properties.map((p) => (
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
                    <Button size="sm" variant="outline" className="w-full text-xs text-destructive" onClick={() => handleDelete(p.id)}>
                      <Trash2 className="w-3 h-3 mr-1" /> Excluir
                    </Button>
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
                    {properties.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium max-w-[200px] truncate">{p.title}</TableCell>
                        <TableCell><Badge variant="secondary">{propertyTypeLabels[p.property_type]}</Badge></TableCell>
                        <TableCell>
                          <Badge className={p.type === "venda" ? "bg-gradient-navy text-primary-foreground border-0" : "bg-gradient-gold text-accent-foreground border-0"}>
                            {p.type === "venda" ? "Venda" : "Aluguel"}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-display font-semibold text-accent">{formatPrice(p.price, p.type)}</TableCell>
                        <TableCell className="text-muted-foreground text-sm">{p.neighborhood}, {p.city}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="ghost" asChild>
                              <a href={`/imovel/${p.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Ver ${p.title}`}><Eye className="w-4 h-4" /></a>
                            </Button>
                            <Button size="sm" variant="ghost" className="text-destructive" onClick={() => handleDelete(p.id)} aria-label={`Excluir ${p.title}`}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
