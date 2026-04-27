/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { cn } from '../lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const Logo = ({ className, variant = 'light' }: LogoProps) => {
  const [imageError, setImageError] = React.useState(false);
  
  // Dynamic path that will resolve when the user uploads logo.jpg to /src/
  // User: Please upload your logo image file as 'logo.jpg' into the 'src' folder.
  const logoUrl = new URL('../logo.jpg', import.meta.url).href;

  if (imageError) {
    return (
      <div className={cn("flex flex-col items-center leading-none text-center", className)}>
        <span className={cn("serif text-2xl font-bold italic tracking-tighter", variant === 'dark' ? 'text-white' : 'text-ink')}>Auret</span>
        <span className={cn("text-[6px] uppercase tracking-[0.3em] font-bold mt-1", variant === 'dark' ? 'text-white/40' : 'text-gray-400')}>Diseño y Construcción</span>
        <span className={cn("text-[5px] uppercase tracking-[0.2em] font-medium mt-0.5", variant === 'dark' ? 'text-white/30' : 'text-gray-400/80')}>Arq. Alendy Ureña</span>
      </div>
    );
  }

  return (
    <img 
      src={logoUrl} 
      alt="Auret Logo" 
      className={cn("h-auto object-contain", className, variant === 'dark' && "brightness-0 invert")}
      onError={() => setImageError(true)}
      referrerPolicy="no-referrer"
    />
  );
};
