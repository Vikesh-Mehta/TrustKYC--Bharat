import { useState, useEffect } from 'react';

export const useCamera = () => {
  const [stream, setStream] = useState(null);
  const [isSupported, setIsSupported] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if camera is supported
    setIsSupported(!!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia));
  }, []);

  const startCamera = async (constraints = { video: true, audio: false }) => {
    try {
      if (!isSupported) {
        throw new Error('Camera not supported on this device');
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(mediaStream);
      setError(null);
      return mediaStream;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = (videoElement) => {
    if (!videoElement) return null;

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    
    canvas.width = videoElement.videoWidth;
    canvas.height = videoElement.videoHeight;
    
    context.drawImage(videoElement, 0, 0);
    
    return canvas.toDataURL('image/jpeg', 0.8);
  };

  return {
    stream,
    isSupported,
    error,
    startCamera,
    stopCamera,
    capturePhoto,
  };
};
