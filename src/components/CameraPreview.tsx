import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Camera, CameraOff, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CameraPreviewProps {
  onFrame?: (imageData: string) => void;
}

const CameraPreview = ({ onFrame }: CameraPreviewProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: 640, height: 480 },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
      setIsActive(true);
    } catch (err) {
      console.error("Camera access denied:", err);
    }
  }, []);

  const stopCamera = useCallback(() => {
    stream?.getTracks().forEach((t) => t.stop());
    setStream(null);
    setIsActive(false);
  }, [stream]);

  // Capture frames periodically
  useEffect(() => {
    if (!isActive || !onFrame) return;
    const interval = setInterval(() => {
      if (videoRef.current && canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        if (ctx) {
          canvasRef.current.width = 640;
          canvasRef.current.height = 480;
          ctx.drawImage(videoRef.current, 0, 0, 640, 480);
          const data = canvasRef.current.toDataURL("image/jpeg", 0.7);
          onFrame(data);
        }
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [isActive, onFrame]);

  return (
    <div className="gradient-card rounded-xl border border-border/50 shadow-card overflow-hidden">
      <div className="px-5 py-4 border-b border-border/50 flex items-center justify-between">
        <h3 className="font-display font-semibold text-foreground text-sm tracking-wide">
          Camera Feed
        </h3>
        <div className="flex items-center gap-2">
          {isActive && (
            <span className="flex items-center gap-1.5 text-xs text-emerald font-body font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
              Live
            </span>
          )}
        </div>
      </div>

      <div className="relative aspect-video bg-muted/30 flex items-center justify-center">
        {isActive ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 text-muted-foreground">
            <Camera className="w-10 h-10" />
            <p className="text-sm font-body">Camera is off</p>
          </div>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      <div className="px-5 py-3 flex gap-2">
        <Button
          variant={isActive ? "destructive" : "default"}
          size="sm"
          onClick={isActive ? stopCamera : startCamera}
          className={`flex-1 font-body text-xs ${
            !isActive ? "gradient-gold text-primary-foreground" : ""
          }`}
        >
          {isActive ? (
            <>
              <CameraOff className="w-3.5 h-3.5 mr-1.5" /> Stop Camera
            </>
          ) : (
            <>
              <Camera className="w-3.5 h-3.5 mr-1.5" /> Start Camera
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default CameraPreview;
