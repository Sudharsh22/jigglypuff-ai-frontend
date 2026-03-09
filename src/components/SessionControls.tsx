import { motion } from "framer-motion";
import { Mic, MicOff, PhoneOff } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SessionControlsProps {
  isMicActive: boolean;
  onToggleMic: () => void;
  onEndSession: () => void;
}

const SessionControls = ({ isMicActive, onToggleMic, onEndSession }: SessionControlsProps) => {
  return (
    <div className="flex items-center justify-center gap-6">
      {/* Mic button */}
      <motion.div whileTap={{ scale: 0.92 }} className="relative">
        {isMicActive && (
          <div className="absolute inset-0 rounded-full bg-emerald/20 animate-pulse-ring" />
        )}
        <Button
          size="lg"
          onClick={onToggleMic}
          className={`w-16 h-16 rounded-full p-0 ${
            isMicActive
              ? "bg-emerald hover:bg-emerald/90 text-emerald-foreground"
              : "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          } shadow-card transition-colors`}
        >
          {isMicActive ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
        </Button>
      </motion.div>

      {/* End session */}
      <motion.div whileTap={{ scale: 0.92 }}>
        <Button
          size="lg"
          onClick={onEndSession}
          className="w-14 h-14 rounded-full p-0 bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-card"
        >
          <PhoneOff className="w-5 h-5" />
        </Button>
      </motion.div>
    </div>
  );
};

export default SessionControls;
