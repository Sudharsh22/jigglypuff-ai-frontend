import { motion, AnimatePresence } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useRef } from "react";

export interface TranscriptMessage {
  id: string;
  role: "user" | "agent";
  text: string;
  timestamp: Date;
}

interface TranscriptPanelProps {
  messages: TranscriptMessage[];
}

const TranscriptPanel = ({ messages }: TranscriptPanelProps) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="gradient-card rounded-xl border border-border/50 shadow-card h-full flex flex-col">
      <div className="px-5 py-4 border-b border-border/50">
        <h3 className="font-display font-semibold text-foreground text-sm tracking-wide">
          Live Transcript
        </h3>
      </div>
      <ScrollArea className="flex-1 px-5 py-3">
        <AnimatePresence initial={false}>
          {messages.length === 0 && (
            <p className="text-muted-foreground text-sm font-body italic py-8 text-center">
              Start speaking to see the conversation here...
            </p>
          )}
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`mb-4 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm font-body ${
                  msg.role === "user"
                    ? "bg-primary/20 text-foreground rounded-br-sm"
                    : "bg-secondary text-secondary-foreground rounded-bl-sm"
                }`}
              >
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold block mb-1">
                  {msg.role === "user" ? "You" : "Jigglypuff"}
                </span>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={bottomRef} />
      </ScrollArea>
    </div>
  );
};

export default TranscriptPanel;
