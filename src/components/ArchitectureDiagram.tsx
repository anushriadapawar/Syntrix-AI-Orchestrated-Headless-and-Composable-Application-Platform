import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Globe, Smartphone, Mic, Code2, Brain, Database, Server, Shield, CreditCard, User, ShoppingCart, Package } from "lucide-react";

const channels = [
  { icon: Globe, label: "Web" },
  { icon: Smartphone, label: "Mobile" },
  { icon: Mic, label: "Voice" },
  { icon: Code2, label: "API" },
];

const apis = [
  { icon: Package, label: "Product API" },
  { icon: User, label: "User API" },
  { icon: ShoppingCart, label: "Order API" },
  { icon: CreditCard, label: "Payment API" },
];

const infra = [
  { icon: Database, label: "Shared Database" },
  { icon: Shield, label: "API Governance" },
  { icon: Server, label: "CDN / Edge" },
];

export default function ArchitectureDiagram() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 surface-sunken" ref={ref}>
      <div className="container">
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Syntrix Architecture
          </h2>
          <p className="text-lg text-muted-foreground">
            One backend, many frontends. The AI orchestrator sits between channels and APIs, deciding what to call and how to respond based on context.
          </p>
        </div>

        <div className={`max-w-4xl mx-auto transition-all duration-700 delay-150 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {/* Channels layer */}
          <div className="text-center mb-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Channels (Any Frontend)</span>
          </div>
          <div className="grid grid-cols-4 gap-4 mb-8">
            {channels.map((c, i) => (
              <div
                key={c.label}
                className="surface-elevated rounded-xl p-5 flex flex-col items-center gap-2.5 hover:glow-primary transition-shadow duration-300"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <c.icon className="w-6 h-6 text-primary" />
                <span className="text-sm font-semibold">{c.label}</span>
              </div>
            ))}
          </div>

          {/* Connector */}
          <div className="flex justify-center mb-8">
            <div className="w-px h-10 bg-gradient-to-b from-primary/40 to-accent/40" />
          </div>

          {/* AI Orchestrator */}
          <div className="surface-elevated rounded-2xl p-6 mb-8 border-2 border-primary/20 glow-primary">
            <div className="flex items-center justify-center gap-3">
              <Brain className="w-7 h-7 text-primary animate-pulse-glow" />
              <div>
                <h3 className="text-lg font-bold">AI Orchestrator</h3>
                <p className="text-sm text-muted-foreground">Detects channel · Checks user context · Routes to right APIs · Formats response</p>
              </div>
            </div>
          </div>

          {/* Connector */}
          <div className="flex justify-center mb-8">
            <div className="w-px h-10 bg-gradient-to-b from-accent/40 to-primary/40" />
          </div>

          {/* Headless APIs */}
          <div className="text-center mb-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Headless APIs (No UI)</span>
          </div>
          <div className="grid grid-cols-4 gap-4 mb-8">
            {apis.map((a, i) => (
              <div
                key={a.label}
                className="surface-elevated rounded-xl p-5 flex flex-col items-center gap-2.5 hover:glow-accent transition-shadow duration-300"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <a.icon className="w-6 h-6 text-accent" />
                <span className="text-sm font-semibold">{a.label}</span>
              </div>
            ))}
          </div>

          {/* Connector */}
          <div className="flex justify-center mb-8">
            <div className="w-px h-10 bg-gradient-to-b from-accent/40 to-muted-foreground/20" />
          </div>

          {/* Infra layer */}
          <div className="text-center mb-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Infrastructure</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {infra.map((s, i) => (
              <div
                key={s.label}
                className="surface-elevated rounded-xl p-5 flex flex-col items-center gap-2.5 hover:glow-accent transition-shadow duration-300"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <s.icon className="w-6 h-6 text-muted-foreground" />
                <span className="text-sm font-semibold">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}