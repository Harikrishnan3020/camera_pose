import { useState, useRef, useCallback, useEffect } from 'react';

export type FacingMode = 'user' | 'environment';

export interface CameraState {
  isActive: boolean;
  isLoading: boolean;
  error: 'permission' | 'unsupported' | null;
}

export function useCamera(facingMode: FacingMode) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [state, setState] = useState<CameraState>({
    isActive: false,
    isLoading: true,
    error: null,
  });

  const startCamera = useCallback(async () => {
    setState({ isActive: false, isLoading: true, error: null });

    if (!navigator.mediaDevices?.getUserMedia) {
      setState({ isActive: false, isLoading: false, error: 'unsupported' });
      return;
    }

    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
      
      const constraints = {
        video: {
          facingMode,
          // 9:16 aspect ratio targets (typical for mobile full-screen)
          width: { ideal: 1080 },
          height: { ideal: 1920 },
          aspectRatio: { ideal: 9/16 }
        },
        audio: false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        
        // Ensure the video metadata is loaded before marking active
        await new Promise<void>((resolve) => {
           if (videoRef.current) {
             videoRef.current.onloadedmetadata = () => resolve();
           } else resolve();
        });
        
        await videoRef.current.play().catch(() => {});
        setState({ isActive: true, isLoading: false, error: null });
      }
    } catch (err: unknown) {
      console.error("Camera fail", err);
      const domErr = err as DOMException;
      if (domErr?.name === 'NotAllowedError' || domErr?.name === 'PermissionDeniedError') {
        setState({ isActive: false, isLoading: false, error: 'permission' });
      } else {
        setState({ isActive: false, isLoading: false, error: 'unsupported' });
      }
    }
  }, [facingMode]);

  useEffect(() => {
    startCamera();
    return () => {
      streamRef.current?.getTracks().forEach(t => t.stop());
    };
  }, [startCamera]);

  return { videoRef, streamRef, state };
}
