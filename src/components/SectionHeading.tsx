/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export const SectionHeading = ({ title, subtitle, dark = false, centered = false }: { title: string; subtitle?: string; dark?: boolean; centered?: boolean }) => (
  <div className={`mb-20 overflow-hidden ${centered ? 'text-center' : 'text-center lg:text-left'}`}>
    <motion.p 
      initial={{ opacity: 0, x: centered ? 0 : -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`text-[9px] uppercase tracking-[0.4em] font-bold mb-4 ${dark ? 'text-gold/80' : 'text-gold'}`}
    >
      {subtitle || 'Auret Studio'}
    </motion.p>
    
    <motion.h2 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`serif text-4xl md:text-6xl lg:text-7xl mb-6 ${dark ? 'text-white' : 'text-ink'}`}
    >
      {title}
    </motion.h2>

    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: "60px" }}
      viewport={{ once: true }}
      transition={{ delay: 0.5, duration: 1 }}
      className={`h-px ${dark ? 'bg-white/20' : 'bg-ink/10'} ${centered ? 'mx-auto' : 'mx-auto lg:mx-0'}`}
    />
  </div>
);
