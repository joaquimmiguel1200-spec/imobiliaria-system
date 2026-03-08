/**
 * Security utilities for input sanitization, rate limiting, and validation.
 * Provides defense-in-depth against XSS, injection, and abuse attacks.
 */

// ─── Input Sanitization ───────────────────────────────────────────────

const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#x27;",
  "/": "&#x2F;",
  "`": "&#96;",
};

/**
 * Escapes HTML special characters to prevent XSS when rendering user input.
 */
export const sanitizeHTML = (input: string): string =>
  input.replace(/[&<>"'`/]/g, (char) => HTML_ENTITIES[char] || char);

/**
 * Strips all HTML tags from a string.
 */
export const stripTags = (input: string): string =>
  input.replace(/<[^>]*>/g, "");

/**
 * Sanitizes user input: trims, strips tags, limits length.
 */
export const sanitizeInput = (input: string, maxLength = 1000): string =>
  stripTags(input).trim().slice(0, maxLength);

// ─── Rate Limiting (Client-side) ─────────────────────────────────────

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

/**
 * Simple client-side rate limiter.
 * Returns true if the action is allowed, false if rate-limited.
 */
export const checkRateLimit = (
  key: string,
  maxAttempts: number,
  windowMs: number
): boolean => {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= maxAttempts) {
    return false;
  }

  entry.count++;
  return true;
};

// ─── UUID Validation ─────────────────────────────────────────────────

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Validates that a string is a valid UUID v4 format.
 */
export const isValidUUID = (id: string): boolean => UUID_REGEX.test(id);

// ─── Email Validation ────────────────────────────────────────────────

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export const isValidEmail = (email: string): boolean =>
  EMAIL_REGEX.test(email) && email.length <= 255;

// ─── Password Strength ──────────────────────────────────────────────

export interface PasswordValidation {
  isValid: boolean;
  errors: string[];
}

export const validatePassword = (password: string): PasswordValidation => {
  const errors: string[] = [];

  if (password.length < 8) errors.push("Mínimo de 8 caracteres");
  if (password.length > 128) errors.push("Máximo de 128 caracteres");
  if (!/[A-Z]/.test(password)) errors.push("Pelo menos uma letra maiúscula");
  if (!/[a-z]/.test(password)) errors.push("Pelo menos uma letra minúscula");
  if (!/[0-9]/.test(password)) errors.push("Pelo menos um número");
  if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password))
    errors.push("Pelo menos um caractere especial (!@#$%...)");

  return { isValid: errors.length === 0, errors };
};

// ─── Content Security ────────────────────────────────────────────────

/**
 * Validates image URLs to prevent loading from untrusted sources.
 * Allows only HTTPS URLs and common image hosting domains.
 */
export const isValidImageURL = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;

    const trustedDomains = [
      "images.unsplash.com",
      "unsplash.com",
      "hprifhjqyyyxrbwijiid.supabase.co",
      "lovable.dev",
    ];

    return trustedDomains.some(
      (domain) => parsed.hostname === domain || parsed.hostname.endsWith(`.${domain}`)
    );
  } catch {
    return false;
  }
};

// ─── Anti-CSRF Token ─────────────────────────────────────────────────

let csrfToken: string | null = null;

export const getCSRFToken = (): string => {
  if (!csrfToken) {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    csrfToken = Array.from(array, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  return csrfToken;
};

// ─── Secure Error Messages ──────────────────────────────────────────

/**
 * Maps technical error messages to user-friendly ones,
 * preventing information leakage.
 */
export const getSecureErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    const msg = error.message.toLowerCase();

    if (msg.includes("invalid login")) return "E-mail ou senha incorretos.";
    if (msg.includes("email not confirmed")) return "Confirme seu e-mail antes de fazer login.";
    if (msg.includes("user already registered")) return "Este e-mail já está cadastrado.";
    if (msg.includes("rate limit") || msg.includes("too many"))
      return "Muitas tentativas. Aguarde alguns minutos.";
    if (msg.includes("network") || msg.includes("fetch"))
      return "Erro de conexão. Verifique sua internet.";
    if (msg.includes("row-level security"))
      return "Você não tem permissão para esta ação.";
  }

  return "Ocorreu um erro inesperado. Tente novamente.";
};
