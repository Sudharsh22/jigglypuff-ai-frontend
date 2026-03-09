import { motion } from "framer-motion";
import { Mic, Camera, Brain, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroPattern from "@/assets/hero-pattern.jpg";
import logo from "@/assets/quest-aid-logo.png";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Mic, label: "Voice Interaction", desc: "Talk naturally, interrupt anytime" },
  { icon: Camera, label: "Vision Input", desc: "Show your homework via camera" },
  { icon: Brain, label: "Adaptive Learning", desc: "Remembers your weaknesses" },
  { icon: Sparkles, label: "Gemini Powered", desc: "Google's most capable AI" },
];

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />
      <img
        src={heroPattern}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-70 mix-blend-overlay dark:opacity-30 dark:mix-blend-lighten"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 mb-8 bg-white/50 px-6 py-3 rounded-full shadow-sm backdrop-blur-sm border border-primary/20"
        >
          <img src={logo} alt="Jigglypuff logo" className="w-16 h-16 object-contain drop-shadow-md" />
          <span className="font-display text-3xl font-extrabold text-primary tracking-wider uppercase">
            Jigglypuff
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6"
        >
          Your AI Study{" "}
          <span className="text-gradient-gold">Companion</span>
          <br />
          That Sees & Speaks
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mb-10 font-body"
        >
          Show your homework, ask questions naturally, and get real-time 
          tutoring powered by Gemini Live. Interrupt, explore, and learn 
          like you would with a brilliant human tutor.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <Button
            size="lg"
            onClick={() => navigate("/session")}
            className="gradient-gold text-primary-foreground font-body font-semibold text-lg px-10 py-6 rounded-full shadow-gold hover:opacity-90 transition-opacity"
          >
            Start Learning Session
          </Button>
        </motion.div>

        {/* Features grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 w-full"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
              className="gradient-card rounded-xl p-6 shadow-card border border-border/50 group hover:border-primary/30 transition-colors"
            >
              <f.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-display font-semibold text-foreground mb-1">{f.label}</h3>
              <p className="text-sm text-muted-foreground font-body">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
