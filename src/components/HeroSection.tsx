import { ArrowRight, Zap } from "lucide-react";
import { Button } from "./ui/button";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden" id="platform">
      {/* Subtle grid bg */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full surface-elevated text-sm font-medium opacity-0 animate-fade-up" style={{ animationDelay: "0ms" }}>
            <Zap className="w-3.5 h-3.5 text-primary" />
            Headless · Composable · AI-Orchestrated
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] opacity-0 animate-fade-up" style={{ animationDelay: "80ms" }}>
            Build once,{" "}
            <span className="text-gradient-primary">deliver everywhere</span>
          </h1>

          <p className="text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-up" style={{ animationDelay: "160ms" }}>
            Syntrix lets you create one backend and AI automatically connects it to website, mobile, voice, and APIs. Modular microservices, dynamically orchestrated in real-time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-up" style={{ animationDelay: "240ms" }}>
            <Button variant="hero" size="lg">
              Try Live Demo <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="heroOutline" size="lg">
              View API Docs
            </Button>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto opacity-0 animate-fade-up" style={{ animationDelay: "360ms" }}>
          {[
            { value: "34ms", label: "Avg API latency" },
            { value: "4", label: "Channels live" },
            { value: "99.97%", label: "Uptime SLA" },
            { value: "8", label: "Composable services" },
          ].map((s) => (
            <div key={s.label} className="text-center space-y-1.5">
              <div className="text-2xl sm:text-3xl font-bold tracking-tight">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}