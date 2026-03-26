import { Layers } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-bold tracking-tight">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <Layers className="w-4 h-4 text-primary-foreground" />
          </div>
          Syntrix
        </div>
        <p className="text-sm text-muted-foreground">
          Headless · Composable · AI-Orchestrated Platform
        </p>
      </div>
    </footer>
  );
}