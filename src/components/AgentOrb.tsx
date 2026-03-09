import { motion } from "framer-motion";

interface AgentOrbProps {
  isSpeaking: boolean;
  isListening: boolean;
  status: "idle" | "listening" | "speaking" | "thinking";
}

const AgentOrb = ({ status }: AgentOrbProps) => {
  const orbColors = {
    idle: "from-primary/40 to-primary/20",
    listening: "from-emerald/60 to-emerald/30",
    speaking: "from-primary/70 to-accent/50",
    thinking: "from-primary/50 to-primary/30",
  };

  const ringDelay = [0, 0.3, 0.6];

  return (
    <div className="relative flex items-center justify-center w-48 h-48">
      {/* Pulse rings */}
      {(status === "speaking" || status === "listening") &&
        ringDelay.map((delay, i) => (
          <motion.div
            key={i}
            className={`absolute inset-0 rounded-full border-2 ${
              status === "speaking" ? "border-primary/30" : "border-emerald/30"
            }`}
            animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, delay, ease: "easeOut" }}
          />
        ))}

      {/* Main orb */}
      <motion.div
        className={`w-32 h-32 rounded-full bg-gradient-to-br ${orbColors[status]} shadow-glow backdrop-blur-sm border border-primary/20 flex items-center justify-center`}
        animate={
          status === "speaking"
            ? { scale: [1, 1.08, 1, 1.05, 1] }
            : status === "thinking"
            ? { rotate: 360 }
            : { scale: 1 }
        }
        transition={
          status === "speaking"
            ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
            : status === "thinking"
            ? { duration: 3, repeat: Infinity, ease: "linear" }
            : {}
        }
      >
        {/* Inner glow */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/60 to-primary/20 blur-sm" />
        <div className="absolute w-8 h-8 rounded-full bg-primary/80" />
      </motion.div>

      {/* Status label */}
      <motion.span
        className="absolute -bottom-6 text-xs font-body font-medium text-muted-foreground uppercase tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {status === "idle" && "Ready"}
        {status === "listening" && "Listening..."}
        {status === "speaking" && "Speaking..."}
        {status === "thinking" && "Thinking..."}
      </motion.span>
    </div>
  );
};

export default AgentOrb;
