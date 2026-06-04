/**
 * Motion Logo Component
 * Displays the ACZEN animated logo professionally with autoplay and loop
 */
import { useEffect, useRef } from 'react';

interface MotionLogoProps {
  width?: string | number;
  height?: string | number;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  className?: string;
}

export default function MotionLogo({
  width = '100%',
  height = 'auto',
  autoplay = true,
  muted = true,
  loop = true,
  className = '',
}: MotionLogoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && autoplay) {
      videoRef.current.play().catch((err) => {
        console.warn('Autoplay failed:', err);
      });
    }
  }, [autoplay]);

  return (
    <video
      ref={videoRef}
      width={width}
      height={height}
      autoPlay={autoplay}
      muted={muted}
      loop={loop}
      playsInline
      className={`${className}`}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
      }}
    >
      <source
        src="/manus-storage/aczencologomsn.aep_b279f166.mp4"
        type="video/mp4"
      />
      Your browser does not support the video tag.
    </video>
  );
}
