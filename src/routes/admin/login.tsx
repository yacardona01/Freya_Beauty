import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, LockKeyhole, Mail, ShieldAlert, Sparkles } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/auth";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [{ title: "Iniciar sesión · Administración | Freya Beauty" }],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const { user, isAdmin, loading: authLoading, signIn, signOut } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && user && isAdmin) {
      void navigate({ to: "/admin" });
    }
  }, [authLoading, user, isAdmin, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await signIn(email, password);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No fue posible iniciar sesión. Revisa tu correo y contraseña.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-blush-gradient px-4 py-14 sm:py-20">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex rounded-2xl border border-gold-soft bg-card p-3 text-primary shadow-soft">
            <Sparkles className="h-8 w-8" />
          </div>
          <h1 className="font-display text-4xl font-semibold text-foreground">Freya Beauty</h1>
          <p className="mt-1 font-caps text-[0.65rem] text-gold">Panel de administración</p>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
          {user && !isAdmin && !authLoading ? (
            <div className="space-y-4 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-destructive/10 text-destructive">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl font-semibold">Acceso restringido (RBAC)</h2>
              <p className="text-sm text-muted-foreground">
                Iniciaste sesión como{" "}
                <span className="font-medium text-foreground">{user.email}</span>, pero esta cuenta
                no tiene rol <code className="font-mono text-xs">admin</code> en{" "}
                <code className="font-mono text-xs">public.user_roles</code>.
              </p>
              <div className="flex flex-col gap-2 pt-2">
                <Button variant="soft" onClick={() => void signOut()}>
                  Cerrar sesión e intentar con otra cuenta
                </Button>
                <Button asChild variant="ghost">
                  <Link to="/">Volver al catálogo</Link>
                </Button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Iniciar sesión
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Ingresa con tu cuenta administradora para gestionar productos, precios y
                promociones.
              </p>

              {error && (
                <div
                  role="alert"
                  className="mt-5 flex items-center gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="admin-email">Correo electrónico</Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="admin-email"
                      type="email"
                      required
                      autoComplete="username"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@freyabeauty.com"
                      className="h-11 rounded-xl pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="admin-password">Contraseña</Label>
                  <div className="relative">
                    <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="admin-password"
                      type="password"
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Tu contraseña"
                      className="h-11 rounded-xl pl-10"
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  className="w-full"
                  disabled={submitting || authLoading}
                >
                  {submitting ? "Verificando…" : "Ingresar al panel"}
                  {!submitting && <ArrowRight className="h-4 w-4" />}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
