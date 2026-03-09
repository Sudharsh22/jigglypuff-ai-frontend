import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import AgentOrb from "@/components/AgentOrb";
import TranscriptPanel, { TranscriptMessage } from "@/components/TranscriptPanel";
import CameraPreview from "@/components/CameraPreview";
import SessionControls from "@/components/SessionControls";
import logo from "@/assets/quest-aid-logo.png";

const Session = () => {
  const navigate = useNavigate();
  const [isMicActive, setIsMicActive] = useState(false);
  const [agentStatus, setAgentStatus] = useState<"idle" | "listening" | "speaking" | "thinking">("idle");
  const [messages, setMessages] = useState<TranscriptMessage[]>([]);

  const handleToggleMic = useCallback(() => {
    setIsMicActive((prev) => {
      const next = !prev;
      if (next) {
        setAgentStatus("listening");
        // Simulate agent response cycle for demo
        setTimeout(() => {
          setMessages((m) => [
            ...m,
            {
              id: Date.now().toString(),
              role: "user",
              text: "Can you help me solve this quadratic equation?",
              timestamp: new Date(),
            },
          ]);
          setAgentStatus("thinking");

          setTimeout(() => {
            setAgentStatus("speaking");
            setMessages((m) => [
              ...m,
              {
                id: (Date.now() + 1).toString(),
                role: "agent",
                text: "Of course! I can see the equation on your paper. Let me walk you through it step by step. First, let's identify the coefficients a, b, and c...",
                timestamp: new Date(),
              },
            ]);

            setTimeout(() => {
              setAgentStatus("listening");
            }, 4000);
          }, 2000);
        }, 1500);
      } else {
        setAgentStatus("idle");
      }
      return next;
    });
  }, []);

  const handleEndSession = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const handleFrame = useCallback((imageData: string) => {
    // In production: send frame to backend via WebSocket
    console.log("Frame captured, length:", imageData.length);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border/50">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-body text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex items-center gap-2">
          <img src={logo} alt="Jigglypuff" className="w-10 h-10 object-contain drop-shadow-md" />
          <span className="font-display font-bold text-primary text-xl tracking-wide">Jigglypuff</span>
        </div>
        <div className="w-16" /> {/* spacer */}
      </header>

      {/* Main content */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 max-w-7xl mx-auto w-full">
        {/* Left: Camera */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-3"
        >
          <CameraPreview onFrame={handleFrame} />
        </motion.div>

        {/* Center: Agent orb + controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5 flex flex-col items-center justify-center gap-12"
        >
          <AgentOrb
            isSpeaking={agentStatus === "speaking"}
            isListening={agentStatus === "listening"}
            status={agentStatus}
          />
          <SessionControls
            isMicActive={isMicActive}
            onToggleMic={handleToggleMic}
            onEndSession={handleEndSession}
          />
          <p className="text-xs text-muted-foreground font-body text-center max-w-xs">
            Powered by Gemini Live API • Google Cloud • ADK
          </p>
        </motion.div>

        {/* Right: Transcript */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-4 h-[calc(100vh-12rem)]"
        >
          <TranscriptPanel messages={messages} />
        </motion.div>
      </div>
    </div>
  );
};

export default Session;
