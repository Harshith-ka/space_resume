'use client';

import React from 'react';
import { Starfield } from './Starfield';
import { Planet } from './Planet';
import { SpaceDust } from './SpaceDust';
import { WarpEffect } from './WarpEffect';
import { Nebula } from './Nebula';
import { Asteroids } from './Asteroids';
import { useSettingsStore } from '@/store/settingsStore';

export function SpaceEnvironment() {
  const { graphicsQuality } = useSettingsStore();

  const starCount =
    graphicsQuality === 'high' ? 4000 : graphicsQuality === 'medium' ? 2400 : 1200;
  const dustCount =
    graphicsQuality === 'high' ? 450 : graphicsQuality === 'medium' ? 250 : 120;
  const asteroidCount =
    graphicsQuality === 'high' ? 28 : graphicsQuality === 'medium' ? 16 : 8;

  return (
    <group name="space-environment">
      <Nebula />
      <Starfield count={starCount} />
      <Planet />
      <Asteroids count={asteroidCount} />
      <SpaceDust count={dustCount} />
      <WarpEffect />
    </group>
  );
}
