'use client';
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

export const HeroBackground = () => {
  const frame = useCurrentFrame();
  
  // Create a slow pulsing and shifting effect
  const pulse = interpolate(Math.sin(frame / 30), [-1, 1], [0.4, 0.8]);
  const shiftX = interpolate(Math.sin(frame / 50), [-1, 1], [20, 40]);
  const shiftY = interpolate(Math.cos(frame / 40), [-1, 1], [30, 70]);
  
  return (
    <AbsoluteFill style={{ 
      backgroundColor: '#0a192f',
      overflow: 'hidden'
    }}>
      {/* Dynamic radial gradients */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `radial-gradient(circle at ${shiftX}% ${shiftY}%, rgba(100, 255, 218, ${pulse * 0.15}), transparent 50%), 
                     radial-gradient(circle at ${100 - shiftX}% ${100 - shiftY}%, rgba(14, 165, 233, ${pulse * 0.1}), transparent 50%)`
      }} />
      
      {/* Subtle technical grid overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(rgba(100, 255, 218, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 255, 218, 0.03) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
      }} />
    </AbsoluteFill>
  );
};
