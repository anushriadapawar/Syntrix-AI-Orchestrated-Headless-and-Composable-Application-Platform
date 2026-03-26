import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Globe, Smartphone, Mic, Code2, ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const channels = [
  {
    id: "web",
    icon: Globe,
    label: "Web",
    description: "Rich interactive UI with real-time personalization",
    services: ["Product Catalog", "Recommendation Engine", "Analytics"],
    latency: "34ms",
  },
  {
    id: "mobile",
    icon: Smartphone,
    label: "Mobile",
    description: "Optimized payloads with offline-first architecture",
    services: ["Product Catalog", "Push Notifications", "Offline Sync"],
    latency: "41ms",
  },
  {
    id: "voice",
    icon: Mic,
    label: "Voice",
    description: "Natural language processing with contextual responses",
    services: ["NLP Engine", "Product Search", "Order Management"],
    latency: "67ms",
  },
  {
    id: "api",
    icon: Code2,
    label: "Third-Party API",
    description: "RESTful & GraphQL endpoints for external consumers",
    services: ["API Gateway", "Rate Limiter", "Auth Service"],
    latency: "12ms",
  },
];

export default function ChannelOrchestrator() {
  const { ref, isVisible } = useScrollReveal();
  const [activeChannel, setActiveChannel] = useState("web");
  const channel = channels.find((c) => c.id === activeChannel)!;

  return (
    <section className="py-24 surface-sunken" id="channels" ref={ref}>
      <div className="container">
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Channel Orchestration
          </h2>
          <p className="text-lg text-muted-foreground">
            The AI orchestrator dynamically selects and composes services based on the requesting channel, user context, and performance constraints.
          </p>
        </div>

        <div className={`max-w-4xl mx-auto transition-all duration-700 delay-150 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {/* Channel tabs */}
          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            {channels.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveChannel(c.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeChannel === c.id
                    ? "surface-elevated glow-primary text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <c.icon className="w-4 h-4" />
                {c.label}
              </button>
            ))}
          </div>

          {/* Channel detail */}
          <div className="surface-elevated rounded-2xl p-8">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <channel.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{channel.label} Channel</h3>
                    <p className="text-sm text-muted-foreground">{channel.description}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Composed Services
                  </h4>
                  <div className="space-y-2.5">
                    {channel.services.map((s) => (
                      <div key={s} className="flex items-center gap-2.5 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-success" />
                        <span className="font-medium">{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <div className="surface-sunken rounded-xl p-6 w-full">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Live Routing</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-success">
                      <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                      Active
                    </span>
                  </div>

                  <div className="space-y-3 font-mono text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span>Request</span>
                      <ArrowRight className="w-3 h-3" />
                      <span>Gateway</span>
                      <ArrowRight className="w-3 h-3" />
                      <span className="text-primary font-semibold">AI Router</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Latency:</span>
                      <span className="font-bold text-success">{channel.latency}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Strategy:</span>
                      <span className="font-bold">parallel</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
