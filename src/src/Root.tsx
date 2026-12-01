import React from 'react';
import { Composition } from 'remotion';
import { MainMontage } from './Composition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainMontage"
        component={MainMontage}
        durationInFrames={180}
        fps={60}
        width={1920}
        height={1080}
      />
    </>
  );
};
