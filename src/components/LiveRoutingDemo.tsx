import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState, useCallback } from "react";
import { Globe, Code2, Brain, ArrowRight, Play, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";

type Channel = "web" | "api";
type Step = "idle" | "request" | "ai-routing" | "service-call" | "response";

interface RouteResult {
  channel: string;
  detectedContext: Record<string, string>;
  servicesInvoked: string[];
  responseFormat: string;
  latency: string;
  response: string;
}

const channelConfigs: Record<Channel, { icon: typeof Globe; label: string; description: string }> = {
  web: { icon: Globe, label: "Web Browser", description: "Desktop user browsing products" },
  api: { icon: Code2, label: "REST API", description: "Third-party partner fetching catalog" },
};

const routeResults: Record<Channel, RouteResult> = {
  web: {
    channel: "web",
    detectedContext: { device: "Desktop", viewport: "1440px", user: "returning_customer" },
    servicesInvoked: ["Product Catalog", "Recommendation AI", "User Preferences", "Analytics"],
    responseFormat: "Rich HTML + personalized layout",
    latency: "38ms",
    response: `{
  "view": "product_grid",
  "personalized": true,
  "items": 24,
  "recommendations": ["Wireless Pro", "Smart Watch"],
  "layout": "full_interactive"
}`,
  },
  api: {
    channel: "api",
    detectedContext: { auth: "API_KEY_verified", format: "application/json", rateLimit: "1000/min" },
    servicesInvoked: ["Product Catalog", "API Governance", "Rate Limiter"],
    responseFormat: "Minimal JSON payload",
    latency: "12ms",
    response: `{
  "data": [
    { "id": "prod_8xK2m", "name": "Wireless Pro", "price": 189.00 },
    { "id": "prod_3jN7q", "name": "Smart Watch", "price": 349.00 }
  ],
  "pagination": { "page": 1, "total": 847 },
  "rateLimit": { "remaining": 994 }
}`,
  },
};

const stepLabels: Record<Step, string> = {
  idle: "Ready",
  request: "Incoming request…",
  "ai-routing": "AI analyzing context…",
  "service-call": "Composing services…",
  response: "Response delivered",
};

export default function LiveRoutingDemo() {
  const { ref, isVisible } = useScrollReveal();
  const [channel, setChannel] = useState<Channel>("web");
  const [step, setStep] = useState<Step>("idle");
  const [result, setResult] = useState<RouteResult | null>(null);

  const runDemo = useCallback(() => {
    setResult(null);
    setStep("request");

    setTimeout(() => setStep("ai-routing"), 600);
    setTimeout(() => setStep("service-call"), 1400);
    setTimeout(() => {
      setStep("response");
      setResult(routeResults[channel]);
    }, 2200);
  }, [channel]);

  const reset = () => {
    setStep("idle");
    setResult(null);
  };

  const stepIndex = ["idle", "request", "ai-routing", "service-call", "response"].indexOf(step);

  return (
    <section className="py-24 surface-sunken" id="live-demo" ref={ref}>
      <div className="container">
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Live AI Routing Demo
          </h2>
          <p className="text-lg text-muted-foreground">
            Watch how the same API request gets different treatment based on the requesting channel. The AI orchestrator detects context and composes the right services.
          </p>
        </div>

        <div className={`max-w-4xl mx-auto transition-all duration-700 delay-150 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {/* Channel selector */}
          <div className="flex items-center justify-center gap-4 mb-8">
            {(Object.entries(channelConfigs) as [Channel, typeof channelConfigs.web][]).map(([key, cfg]) => (
              <button
                key={key}
                onClick={() => { setChannel(key); reset(); }}
                className={`flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  channel === key
                    ? "surface-elevated glow-primary text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <cfg.icon className="w-4 h-4" />
                {cfg.label}
              </button>
            ))}
          </div>

          <div className="surface-elevated rounded-2xl overflow-hidden">
            {/* Top bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold">
                  GET /api/v2/products
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  via {channelConfigs[channel].label}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {step !== "idle" && step !== "response" ? (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    {stepLabels[step]}
                  </div>
                ) : null}
                {step === "response" ? (
                  <Button size="sm" variant="ghost" onClick={reset}>
                    <RotateCcw className="w-3.5 h-3.5 mr-1" /> Reset
                  </Button>
                ) : (
                  <Button size="sm" onClick={runDemo} disabled={step !== "idle"}>
                    <Play className="w-3.5 h-3.5 mr-1" /> Send Request
                  </Button>
                )}
              </div>
            </div>

            {/* Progress pipeline */}
            <div className="px-6 py-5 border-b border-border">
              <div className="flex items-center justify-between max-w-lg mx-auto">
                {["Request", "AI Router", "Services", "Response"].map((label, i) => (
                  <div key={label} className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${
                      i + 1 <= stepIndex
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {i === 1 ? <Brain className="w-3.5 h-3.5" /> : i + 1}
                    </div>
                    <span className={`text-xs font-medium hidden sm:inline transition-colors duration-300 ${
                      i + 1 <= stepIndex ? "text-foreground" : "text-muted-foreground"
                    }`}>{label}</span>
                    {i < 3 && <ArrowRight className={`w-3 h-3 mx-1 transition-colors duration-300 ${
                      i + 1 < stepIndex ? "text-primary" : "text-muted-foreground/40"
                    }`} />}
                  </div>
                ))}
              </div>
            </div>

            {/* Result area */}
            <div className="p-6 min-h-[280px]">
              {step === "idle" && (
                <div className="flex items-center justify-center h-[240px] text-muted-foreground text-sm">
                  Select a channel and click "Send Request" to see AI routing in action
                </div>
              )}

              {step !== "idle" && step !== "response" && (
                <div className="flex items-center justify-center h-[240px]">
                  <div className="text-center space-y-4">
                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                      <Brain className="w-6 h-6 text-primary animate-pulse" />
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">{stepLabels[step]}</p>
                  </div>
                </div>
              )}

              {result && step === "response" && (
                <div className="grid md:grid-cols-2 gap-6 animate-fade-up" style={{ animationDuration: "400ms" }}>
                  {/* Left: AI decisions */}
                  <div className="space-y-5">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Detected Context
                      </h4>
                      <div className="space-y-1.5">
                        {Object.entries(result.detectedContext).map(([k, v]) => (
                          <div key={k} className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground font-mono text-xs">{k}</span>
                            <span className="font-medium font-mono text-xs">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Services Composed
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {result.servicesInvoked.map((s) => (
                          <span key={s} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-semibold">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Format: </span>
                        <span className="font-semibold">{result.responseFormat}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Latency: </span>
                        <span className="font-bold text-success">{result.latency}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Response payload */}
                  <div className="surface-sunken rounded-xl overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-border flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Response</span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-success">
                        <span className="w-1.5 h-1.5 rounded-full bg-success" />
                        200 OK
                      </span>
                    </div>
                    <pre className="p-4 text-xs font-mono leading-relaxed overflow-auto max-h-52 text-foreground/80">
                      {result.response}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}