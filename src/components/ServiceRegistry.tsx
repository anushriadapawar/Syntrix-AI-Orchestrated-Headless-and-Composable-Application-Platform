import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Shield, Database, Server, Zap, Lock, BarChart3, Bell, Search } from "lucide-react";

const services = [
  { icon: Lock, name: "Auth Service", version: "v2.4.1", status: "healthy", requests: "12.3k/min" },
  { icon: Database, name: "Data Layer", version: "v3.1.0", status: "healthy", requests: "8.7k/min" },
  { icon: Search, name: "Search Engine", version: "v1.8.2", status: "healthy", requests: "5.2k/min" },
  { icon: Zap, name: "Recommendation AI", version: "v2.0.0", status: "healthy", requests: "3.9k/min" },
  { icon: Bell, name: "Notifications", version: "v1.5.3", status: "healthy", requests: "1.4k/min" },
  { icon: BarChart3, name: "Analytics", version: "v2.2.0", status: "healthy", requests: "6.1k/min" },
  { icon: Shield, name: "API Governance", version: "v1.3.0", status: "healthy", requests: "14.8k/min" },
  { icon: Server, name: "CDN / Edge", version: "v4.0.1", status: "healthy", requests: "22.5k/min" },
];

export default function ServiceRegistry() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24" id="services" ref={ref}>
      <div className="container">
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Composable Service Registry
          </h2>
          <p className="text-lg text-muted-foreground">
            Independently deployable, versioned microservices. Each can be replaced, scaled, or updated without affecting the whole system.
          </p>
        </div>

        <div className={`max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-700 delay-150 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {services.map((s, i) => (
            <div
              key={s.name}
              className="surface-elevated rounded-xl p-5 hover:glow-primary transition-all duration-300 group"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <s.icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-bold leading-tight">{s.name}</h3>
                  <span className="font-mono text-xs text-muted-foreground">{s.version}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-success font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                  {s.status}
                </span>
                <span className="font-mono text-muted-foreground">{s.requests}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
