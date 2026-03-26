import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Play, Copy, Check } from "lucide-react";
import { Button } from "./ui/button";

const endpoints = [
  {
    method: "GET",
    path: "/api/v2/products",
    description: "Product catalog — AI sorts by channel & user context",
    response: `{
  "data": [
    {
      "id": "prod_8xK2m",
      "name": "Wireless Headphones Pro",
      "price": 189.00,
      "relevance_score": 0.94
    },
    {
      "id": "prod_3jN7q",
      "name": "Smart Watch Ultra",
      "price": 349.00,
      "relevance_score": 0.87
    }
  ],
  "channel": "web",
  "personalized": true,
  "latency_ms": 23
}`,
  },
  {
    method: "GET",
    path: "/api/v2/users/{id}",
    description: "User profile with cross-channel preferences",
    response: `{
  "id": "usr_4mT8x",
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "channels_active": ["web", "mobile", "voice"],
  "preferences": {
    "language": "en",
    "currency": "USD",
    "notifications": true
  },
  "last_active": "2026-03-21T08:12:00Z"
}`,
  },
  {
    method: "POST",
    path: "/api/v2/orders",
    description: "Create order — works identically from any channel",
    response: `{
  "order_id": "ord_7kR2p",
  "status": "confirmed",
  "items": [
    { "product_id": "prod_8xK2m", "qty": 1, "price": 189.00 }
  ],
  "total": 189.00,
  "channel_origin": "mobile",
  "payment_status": "captured",
  "estimated_delivery": "2026-03-25"
}`,
  },
  {
    method: "POST",
    path: "/api/v2/orchestrate",
    description: "AI-driven service composition request",
    response: `{
  "composition_id": "comp_9vR4x",
  "services": [
    "auth-service",
    "product-catalog",
    "recommendation-engine",
    "payment-gateway"
  ],
  "channel": "web",
  "execution_plan": "parallel",
  "estimated_latency_ms": 34
}`,
  },
];

const methodColors: Record<string, string> = {
  GET: "text-success",
  POST: "text-info",
  PUT: "text-warning",
  DELETE: "text-destructive",
};

export default function ApiExplorer() {
  const { ref, isVisible } = useScrollReveal();
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(endpoints[active].response);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="py-24" id="api-explorer" ref={ref}>
      <div className="container">
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Headless API Backend
          </h2>
          <p className="text-lg text-muted-foreground">
            All business logic lives in versioned APIs — Product, User, Order, Payment. No UI attached. Any channel consumes the same endpoints.
          </p>
        </div>

        <div className={`max-w-5xl mx-auto grid lg:grid-cols-5 gap-6 transition-all duration-700 delay-150 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {/* Endpoint list */}
          <div className="lg:col-span-2 space-y-3">
            {endpoints.map((ep, i) => (
              <button
                key={ep.path}
                onClick={() => setActive(i)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${
                  active === i
                    ? "surface-elevated glow-primary border border-primary/20"
                    : "hover:bg-muted/50 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`font-mono text-xs font-bold ${methodColors[ep.method]}`}>{ep.method}</span>
                  <span className="font-mono text-sm truncate">{ep.path}</span>
                </div>
                <p className="text-sm text-muted-foreground">{ep.description}</p>
              </button>
            ))}
          </div>

          {/* Response panel */}
          <div className="lg:col-span-3 surface-elevated rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <div className="flex items-center gap-2">
                <span className={`font-mono text-xs font-bold ${methodColors[endpoints[active].method]}`}>
                  {endpoints[active].method}
                </span>
                <span className="font-mono text-sm text-muted-foreground">{endpoints[active].path}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="ghost" onClick={handleCopy}>
                  {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
                </Button>
                <Button size="sm">
                  <Play className="w-3.5 h-3.5" /> Run
                </Button>
              </div>
            </div>
            <pre className="p-5 text-sm font-mono leading-relaxed overflow-auto max-h-80 text-foreground/80">
              {endpoints[active].response}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}