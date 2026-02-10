import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-4">
      <div className="text-center space-y-4">
        <h1 className="font-display text-6xl font-bold text-accent">404</h1>
        <p className="text-xl text-foreground font-semibold">Página não encontrada</p>
        <p className="text-muted-foreground">A página que você procura não existe ou foi removida.</p>
        <Link to="/">
          <Button className="bg-gradient-gold text-accent-foreground gap-2">
            <Home className="w-4 h-4" /> Voltar ao Início
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
