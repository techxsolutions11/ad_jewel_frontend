import React from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, FileQuestion, Sparkles } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col items-center justify-center p-6 relative overflow-hidden selection:bg-primary/20 z-0">
      <div className="absolute inset-0 bg-grid opacity-[0.25] pointer-events-none -z-10" />

      <div className="absolute top-1/4 left-1/4 w-75 h-75 bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-62.5 h-62.5 bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div
        className="absolute top-8 left-4 md:left-8 flex items-center gap-2 group cursor-pointer"
        onClick={() => (window.location.href = "/")}
      >
        <div className="gradient-gold p-2 rounded-xl shadow-gold group-hover:scale-105 transition-transform duration-300">
          <Sparkles
            className="w-5 h-5 text-primary-foreground"
            strokeWidth={2.5}
          />
        </div>
        <span className="text-xl md:text-2xl font-black tracking-tight text-foreground">
          TechX AI <span className="text-primary">Jewel</span>
        </span>
      </div>

      <div className="max-w-2xl w-full text-center space-y-8 relative z-10">
        <div className="flex justify-center mb-8">
          <div className="relative w-24 h-24 bg-card rounded-2xl flex items-center justify-center border border-border shadow-card animate-bounce duration-3000">
            <FileQuestion className="w-12 h-12 text-primary" />

            <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full animate-ping opacity-75" />
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full shadow-sm" />
          </div>
        </div>

        <h1 className="text-8xl md:text-[9rem] font-black tracking-tighter text-gradient-gold pb-4">
          404
        </h1>

        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">
            Lost in the studio?
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto font-medium leading-relaxed">
            The page or feature you are looking for doesn't exist, has been
            moved, or is currently taking a photoshoot break.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6">
          <Button
            variant="default"
            size="lg"
            className="w-full sm:w-auto h-14 px-8 gradient-gold text-primary-foreground shadow-gold hover:opacity-90 hover:scale-105 transition-all rounded-full font-bold border-none"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Go Back
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto h-14 px-8 border-2 border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted hover:shadow-soft transition-all rounded-full font-bold shadow-xs"
            onClick={() => (window.location.href = "/")}
          >
            <Home className="mr-2 w-5 h-5 text-primary" />
            Back to Home
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 text-xs font-black text-muted-foreground uppercase tracking-[0.2em]">
        Error Code: <span className="text-primary">NOT_FOUND</span>
      </div>
    </div>
  );
};

export default NotFound;
