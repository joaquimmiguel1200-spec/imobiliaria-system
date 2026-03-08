import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Building2, LogIn, UserPlus, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { validatePassword } from "@/lib/security";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const passwordValidation = !isLogin ? validatePassword(password) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (isLogin) {
      const { error } = await signIn(email, password);
      if (error) {
        toast.error(error.message);
      } else {
        toast.success("Login realizado com sucesso!");
        navigate("/admin");
      }
    } else {
      // All validation is now centralized in AuthContext via security utils
      const { error } = await signUp(email, password, fullName);
      if (error) {
        toast.error(error.message);
      } else {
        toast.success("Conta criada! Verifique seu e-mail para confirmar.");
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-card rounded-xl shadow-card p-8 w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-gradient-navy flex items-center justify-center mx-auto">
            <Building2 className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            {isLogin ? "Acesso Funcionário" : "Criar Conta"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isLogin ? "Área restrita para funcionários da imobiliária" : "Solicite acesso ao administrador"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {!isLogin && (
            <div>
              <label htmlFor="fullName" className="text-sm font-medium text-foreground">Nome Completo</label>
              <Input
                id="fullName"
                placeholder="Seu nome completo"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required={!isLogin}
                maxLength={100}
                autoComplete="name"
              />
            </div>
          )}
          <div>
            <label htmlFor="email" className="text-sm font-medium text-foreground">E-mail</label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              maxLength={255}
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium text-foreground">Senha</label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                maxLength={128}
                autoComplete={isLogin ? "current-password" : "new-password"}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Password strength indicator for signup */}
            {!isLogin && password.length > 0 && passwordValidation && (
              <div className="mt-2 space-y-1">
                {[
                  { label: "8+ caracteres", met: password.length >= 8 },
                  { label: "Letra maiúscula", met: /[A-Z]/.test(password) },
                  { label: "Letra minúscula", met: /[a-z]/.test(password) },
                  { label: "Número", met: /[0-9]/.test(password) },
                  { label: "Caractere especial", met: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password) },
                ].map((rule) => (
                  <div key={rule.label} className="flex items-center gap-2 text-xs">
                    <ShieldCheck className={`w-3 h-3 ${rule.met ? "text-green-600" : "text-muted-foreground"}`} />
                    <span className={rule.met ? "text-green-600" : "text-muted-foreground"}>{rule.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button
            type="submit"
            disabled={loading || (!isLogin && passwordValidation && !passwordValidation.isValid)}
            className="w-full bg-gradient-gold text-accent-foreground hover:opacity-90 gap-2"
          >
            {isLogin ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            {loading ? "Aguarde..." : isLogin ? "Entrar" : "Criar Conta"}
          </Button>
        </form>

        <div className="text-center">
          <button
            type="button"
            onClick={() => { setIsLogin(!isLogin); setPassword(""); }}
            className="text-sm text-accent hover:underline"
          >
            {isLogin ? "Não tem conta? Solicitar acesso" : "Já tem conta? Faça login"}
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="w-3 h-3" />
          <span>Conexão segura e criptografada</span>
        </div>
      </div>
    </div>
  );
};

export default Auth;
