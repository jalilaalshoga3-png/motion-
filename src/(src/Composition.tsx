import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Cairo';

const { fontFamily } = loadFont('normal', {
  weights: ['700', '900'],
  subsets: ['arabic', 'latin'],
});

export const MainMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scene1Opacity = frame < 62 ? 1 : 0;
  const title1Scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const sub1Opacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sub1Y = interpolate(frame, [15, 30], [40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulseScale = interpolate(frame, [5, 35], [0.4, 3.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulseOpacity = interpolate(frame, [5, 20, 38], [0, 0.5, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const wipeProgress = interpolate(frame, [52, 62, 72], [-100, 0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scene2Active = frame >= 62 && frame < 125;
  const title2X = interpolate(frame, [62, 78], [-250, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const title2Opacity = interpolate(frame, [62, 74], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sub2Scale = spring({
    frame: Math.max(0, frame - 75),
    fps,
    config: { damping: 10, stiffness: 160 },
  });

  const zoomOutScale = interpolate(frame, [115, 125], [1, 2.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shakeX =
    frame >= 115 && frame <= 125 ? Math.sin(frame * 2.5) * 18 : 0;

  const scene3Active = frame >= 125;
  const finalY = spring({
    frame: Math.max(0, frame - 125),
    fps,
    from: -140,
    to: 0,
    config: { damping: 11, stiffness: 170 },
  });
  const finalOpacity = interpolate(frame, [125, 138], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const gridOffset = (frame * 2) % 80;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#09090b',
        fontFamily,
        direction: 'rtl',
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        transform: `translateX(${shakeX}px)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '-20%',
          backgroundImage:
            'linear-gradient(to right, rgba(99, 102, 241, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.14) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          transform: `translateY(${gridOffset}px)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(99,102,241,0.28) 0%, rgba(9,9,11,0) 70%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          width: 260,
          height: 260,
          borderRadius: '50%',
          border: '6px solid #38bdf8',
          transform: `scale(${pulseScale})`,
          opacity: pulseOpacity,
        }}
      />

      {scene1Opacity === 1 && (
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              fontSize: 130,
              fontWeight: 900,
              color: '#38bdf8',
              transform: `scale(${title1Scale})`,
              textShadow: '0 0 40px rgba(56, 189, 248, 0.55)',
              lineHeight: 1.2,
            }}
          >
            أهلاً بك
          </div>
          <div
            style={{
              fontSize: 46,
              fontWeight: 700,
              color: '#e2e8f0',
              opacity: sub1Opacity,
              transform: `translateY(${sub1Y}px)`,
              marginTop: 18,
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              padding: '10px 36px',
              borderRadius: 999,
              border: '1px solid rgba(255, 255, 255, 0.16)',
            }}
          >
            مونتاج بالكود عبر GitHub
          </div>
        </div>
      )}

      {scene2Active && (
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `scale(${zoomOutScale})`,
          }}
        >
          <div
            style={{
              fontSize: 105,
              fontWeight: 900,
              color: '#c084fc',
              transform: `translateX(${title2X}px)`,
              opacity: title2Opacity,
              textShadow: '0 0 35px rgba(192, 132, 252, 0.5)',
              lineHeight: 1.2,
            }}
          >
            سرعة • دقة • إبداع
          </div>
          <div
            style={{
              fontSize: 42,
              fontWeight: 700,
              color: '#f8fafc',
              transform: `scale(${sub2Scale})`,
              marginTop: 22,
              backgroundColor: 'rgba(129, 140, 248, 0.2)',
              padding: '10px 34px',
              borderRadius: 16,
              border: '1px solid rgba(129, 140, 248, 0.45)',
            }}
          >
            تصدير مباشر بصيغة MP4
          </div>
        </div>
      )}

      {scene3Active && (
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: finalOpacity,
            transform: `translateY(${finalY}px)`,
          }}
        >
          <div
            style={{
              fontSize: 135,
              fontWeight: 900,
              color: '#38bdf8',
              textShadow: '0 0 45px rgba(56, 189, 248, 0.65)',
              lineHeight: 1.2,
            }}
          >
            ابدأ مشروعك الآن
          </div>
        </div>
      )}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          background: 'linear-gradient(90deg, #6366f1, #ec4899)',
          transform: `translateX(${wipeProgress}%)`,
        }}
      />
    </AbsoluteFill>
  );
};
