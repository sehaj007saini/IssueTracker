import React, { useState, useRef, useEffect } from 'react';
import { CameraIcon, XMarkIcon, CheckIcon, MapPinIcon } from '@heroicons/react/24/outline';

interface ARIssueReporterProps {
  onCapture?: (imageData: string, location: { lat: number; lng: number }) => void;
}

const ARIssueReporter: React.FC<ARIssueReporterProps> = ({ onCapture }) => {
  const [isActive, setIsActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string>('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Start camera
  const startCamera = async () => {
    try {
      setError('');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment', // Use back camera on mobile
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }

      // Get location
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (err) => {
          console.error('Location error:', err);
        }
      );

      setIsActive(true);
    } catch (err) {
      setError('Camera access denied. Please enable camera permissions.');
      console.error('Camera error:', err);
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsActive(false);
    setCapturedImage(null);
  };

  // Capture photo
  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        
        // Add AR overlay elements
        ctx.font = 'bold 24px Arial';
        ctx.fillStyle = '#DC2626';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        
        // Add marker
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 4;
        ctx.stroke();
        
        // Add timestamp
        const timestamp = new Date().toLocaleString();
        ctx.fillStyle = '#000000';
        ctx.fillRect(10, canvas.height - 50, 300, 40);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(timestamp, 20, canvas.height - 25);
        
        // Add location if available
        if (location) {
          ctx.fillStyle = '#000000';
          ctx.fillRect(10, 10, 350, 40);
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(`📍 ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`, 20, 35);
        }
        
        const imageData = canvas.toDataURL('image/jpeg', 0.9);
        setCapturedImage(imageData);
      }
    }
  };

  // Submit captured image
  const submitCapture = () => {
    if (capturedImage && location && onCapture) {
      onCapture(capturedImage, location);
      stopCamera();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  if (!isActive) {
    return (
      <div>
        <button
          onClick={startCamera}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-royal-600 to-sky-600 text-white rounded-xl font-medium hover:scale-105 transition-transform shadow-lg"
        >
          <CameraIcon className="w-5 h-5" />
          Start AR Camera
        </button>
        {error && (
          <p className="text-red-600 text-sm mt-2">{error}</p>
        )}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Camera View */}
      <div className="flex-1 relative">
        {!capturedImage ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            
            {/* AR Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Center Marker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-20 h-20 border-4 border-red-600 rounded-full animate-pulse"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-red-600 rounded-full"></div>
              </div>

              {/* Top Info Bar */}
              <div className="absolute top-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-xl p-3 text-white">
                <div className="flex items-center gap-2 text-sm">
                  <MapPinIcon className="w-5 h-5 text-green-400" />
                  {location ? (
                    <span>Location: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}</span>
                  ) : (
                    <span className="animate-pulse">Getting location...</span>
                  )}
                </div>
              </div>

              {/* Bottom Instructions */}
              <div className="absolute bottom-24 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-xl p-4 text-white text-center">
                <p className="font-medium">Point camera at the issue</p>
                <p className="text-sm text-gray-300 mt-1">Red marker will be embedded in the photo</p>
              </div>
            </div>
          </>
        ) : (
          <img
            src={capturedImage}
            alt="Captured"
            className="w-full h-full object-contain"
          />
        )}
      </div>

      {/* Controls */}
      <div className="bg-navy-900 p-6 flex items-center justify-center gap-4">
        {!capturedImage ? (
          <>
            <button
              onClick={stopCamera}
              className="p-4 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors"
            >
              <XMarkIcon className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={capturePhoto}
              className="p-6 bg-red-600 hover:bg-red-700 rounded-full transition-all hover:scale-110 shadow-2xl"
            >
              <CameraIcon className="w-8 h-8 text-white" />
            </button>
            <div className="w-16"></div> {/* Spacer */}
          </>
        ) : (
          <>
            <button
              onClick={() => setCapturedImage(null)}
              className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-medium transition-colors"
            >
              <XMarkIcon className="w-5 h-5" />
              Retake
            </button>
            <button
              onClick={submitCapture}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-medium hover:scale-105 transition-transform shadow-lg"
            >
              <CheckIcon className="w-5 h-5" />
              Use This Photo
            </button>
          </>
        )}
      </div>

      {/* Hidden canvas for image processing */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default ARIssueReporter;
