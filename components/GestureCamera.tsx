import React, { useEffect, useRef, useState, useCallback } from 'react';
import { detectGesture } from '../services/geminiService';
import { GestureType } from '../types';

interface GestureCameraProps {
  onGestureDetected: (gesture: GestureType) => void;
}

const GestureCamera: React.FC<GestureCameraProps> = ({ onGestureDetected }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [lastDetected, setLastDetected] = useState<GestureType>(GestureType.NONE);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 320, height: 240 } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
        setError(null);
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError("Unable to access camera. Please allow permissions.");
    }
  };

  const captureAndAnalyze = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current || isProcessing || !isCameraActive) return;

    const video = videoRef.current;
    if (video.readyState !== 4) return; // Wait for video to be ready

    setIsProcessing(true);

    try {
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Flip horizontally for mirror effect which is more natural for user
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Convert to base64, removing the data URL prefix
        const base64Image = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
        
        const gesture = await detectGesture(base64Image);
        
        if (gesture !== GestureType.UNKNOWN) {
            setLastDetected(gesture);
            onGestureDetected(gesture);
        }
      }
    } catch (err) {
      console.error("Analysis error:", err);
    } finally {
      setIsProcessing(false);
    }
  }, [isCameraActive, isProcessing, onGestureDetected]);

  useEffect(() => {
    let intervalId: number;
    if (isCameraActive) {
      // Analyze every 1.5 seconds to balance responsiveness and API usage
      intervalId = window.setInterval(captureAndAnalyze, 1500);
    }
    return () => clearInterval(intervalId);
  }, [isCameraActive, captureAndAnalyze]);

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col items-end space-y-2">
      <div className="relative w-32 h-24 bg-black rounded-lg overflow-hidden border-2 border-green-500/30 shadow-lg">
        {!isCameraActive && !error && (
            <div className="absolute inset-0 flex items-center justify-center">
                <button 
                    onClick={startCamera}
                    className="bg-green-600 hover:bg-green-500 text-white text-xs px-2 py-1 rounded transition-colors"
                >
                    Start Camera
                </button>
            </div>
        )}
        {error && (
             <div className="absolute inset-0 flex items-center justify-center p-2 text-center">
                <span className="text-red-500 text-[10px] leading-tight">{error}</span>
            </div>
        )}
        <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className={`w-full h-full object-cover transform -scale-x-100 ${!isCameraActive ? 'hidden' : ''}`}
        />
        <canvas ref={canvasRef} className="hidden" />
        
        {/* Processing Indicator */}
        {isProcessing && (
            <div className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
        )}
      </div>

      {/* Status Badge */}
      <div className="bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-mono text-green-300 border border-green-500/20">
        Gesture: <span className="font-bold text-white">{lastDetected}</span>
      </div>
    </div>
  );
};

export default GestureCamera;
