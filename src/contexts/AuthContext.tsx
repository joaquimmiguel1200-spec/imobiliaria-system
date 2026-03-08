import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User, Session } from "@supabase/supabase-js";
import { checkRateLimit, validatePassword, getSecureErrorMessage, isValidEmail, sanitizeInput } from "@/lib/security";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isAdmin: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Rate limit: 5 auth attempts per 60 seconds
const AUTH_RATE_LIMIT_KEY = "auth_attempts";
const AUTH_MAX_ATTEMPTS = 5;
const AUTH_WINDOW_MS = 60_000;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkAdmin = useCallback(async (userId: string) => {
    try {
      const { data } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .maybeSingle();
      setIsAdmin(!!data);
    } catch {
      setIsAdmin(false);
    }
  }, []);

  useEffect(() => {
    // Set up auth listener FIRST, then get session
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          // Use setTimeout to prevent deadlock with Supabase client
          setTimeout(() => checkAdmin(session.user.id), 0);
        } else {
          setIsAdmin(false);
        }
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        checkAdmin(session.user.id);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [checkAdmin]);

  const signIn = async (email: string, password: string) => {
    // Rate limiting
    if (!checkRateLimit(AUTH_RATE_LIMIT_KEY, AUTH_MAX_ATTEMPTS, AUTH_WINDOW_MS)) {
      return { error: new Error("Muitas tentativas de login. Aguarde 1 minuto.") };
    }

    // Validate email format
    const cleanEmail = sanitizeInput(email.toLowerCase(), 255);
    if (!isValidEmail(cleanEmail)) {
      return { error: new Error("Formato de e-mail inválido.") };
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (error) {
        return { error: new Error(getSecureErrorMessage(error)) };
      }
      return { error: null };
    } catch (err) {
      return { error: new Error(getSecureErrorMessage(err)) };
    }
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    // Rate limiting
    if (!checkRateLimit("signup_attempts", 3, 120_000)) {
      return { error: new Error("Muitas tentativas de cadastro. Aguarde 2 minutos.") };
    }

    // Validate email
    const cleanEmail = sanitizeInput(email.toLowerCase(), 255);
    if (!isValidEmail(cleanEmail)) {
      return { error: new Error("Formato de e-mail inválido.") };
    }

    // Validate password strength
    const passwordCheck = validatePassword(password);
    if (!passwordCheck.isValid) {
      return { error: new Error(`Senha fraca: ${passwordCheck.errors.join(", ")}`) };
    }

    // Sanitize name
    const cleanName = sanitizeInput(fullName, 100);
    if (cleanName.length < 2) {
      return { error: new Error("Nome deve ter pelo menos 2 caracteres.") };
    }

    try {
      const { error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          emailRedirectTo: window.location.origin,
          data: { full_name: cleanName },
        },
      });
      if (error) {
        return { error: new Error(getSecureErrorMessage(error)) };
      }
      return { error: null };
    } catch (err) {
      return { error: new Error(getSecureErrorMessage(err)) };
    }
  };

  const signOut = async () => {
    setIsAdmin(false);
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, session, isAdmin, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
