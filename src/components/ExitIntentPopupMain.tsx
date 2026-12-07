import { useEffect, useState } from "react";
import { AlertTriangle, X, TrendingDown } from "lucide-react";

export const ExitIntentPopupMain = () => {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);

  // Carrega o script da Cakto (define os elementos <cakto-upsell-*>) uma única vez
  useEffect(() => {
    const src =
      "https://caktoscripts.nyc3.cdn.digitaloceanspaces.com/upsell.js";
    if (document.querySelector(`script[src="${src}"]`)) return;
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = src;
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (shown) return;

    window.history.pushState({ exitGuard: true }, "");

    const trigger = () => {
      if (!shown) {
        setShown(true);
        setOpen(true);
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) trigger();
    };

    const handlePopState = () => {
      trigger();
      window.history.pushState({ exitGuard: true }, "");
    };

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") trigger();
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("popstate", handlePopState);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [shown]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm fade-in-up"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="relative max-w-lg w-full bg-card border-2 border-gold rounded-2xl shadow-glow p-6 md:p-8 text-center">
        <button
          onClick={() => setOpen(false)}
          aria-label="Cerrar"
          className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-warning/10 border border-warning/40 mb-5">
          <AlertTriangle className="w-4 h-4 text-warning" />
          <span className="text-xs text-warning font-bold uppercase tracking-wider">
            ¡Espera! Oferta exclusiva
          </span>
        </div>

        <TrendingDown className="w-14 h-14 text-gold mx-auto mb-4 pulse-gold" />

        <h2 className="font-display text-2xl md:text-3xl font-black text-gold leading-tight mb-3">
          Antes de irte… te tengo una última propuesta
        </h2>

        <p className="text-foreground text-base md:text-lg mb-2">
          Sé que el precio puede ser una barrera.
        </p>
        <p className="text-muted-foreground text-sm md:text-base mb-6 leading-relaxed">
          Por eso voy a hacer algo que no hago para nadie: te dejo llevarte el
          Protocolo por <span className="line-through text-muted-foreground">$ 37</span>{" "}
          <span className="text-gold font-black text-xl">solo $ 17</span>. Pero esta
          oferta desaparece si cierras esta página.
        </p>

        {/* ✅ BOTÕES DE UPSELL CAKTO — aceitar compra por $ 17, recusar vai para o downsell */}
        <cakto-upsell-buttons>
          <cakto-upsell-accept
            bg-color="#0f7865"
            text-color="#ffffff"
            upsell-accept-url="members_area"
            offer-id="tcnzhgq"
            app-base-url="https://app.cakto.com.br"
            offer-type="upsell"
            upsell-reject-url="https://mensajes-inteligentes-one.vercel.app/downsell"
          >
            Sí, quiero aprovechar la oferta
          </cakto-upsell-accept>
          <cakto-upsell-reject upsell-reject-url="https://mensajes-inteligentes-one.vercel.app/downsell">
            No, gracias. Prefiero seguir intentándolo solo y perder esta oportunidad.
          </cakto-upsell-reject>
        </cakto-upsell-buttons>
      </div>
    </div>
  );
};
