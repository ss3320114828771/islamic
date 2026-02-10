"use client";

import React from 'react';

interface GlassCardProps {
  title: string;
  description: string;
  icon?: string;
  gradientBorder?: string;
}

const GlassCard = ({ title, description, icon, gradientBorder }: GlassCardProps) => {
  return (
    <div className="group relative perspective-text">
      {/* 3D Background Glow Effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradientBorder || 'from-emerald-500 to-cyan-500'} rounded-3xl blur opacity-20 group-hover:opacity-60 transition duration-1000 group-hover:duration-200`}></div>
      
      {/* Main Card Body */}
      <div className="relative glass-morphism p-8 rounded-3xl h-full flex flex-col justify-between 
                      transition-all duration-500 ease-out
                      hover:translate-z-10 hover:-translate-y-3 hover:rotate-x-2 hover:rotate-y-2
                      border border-white/10 shadow-2xl">
        
        <div>
          {/* Animated Icon/Emoji Section */}
          {icon && (
            <div className="text-4xl mb-6 transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
              {icon}
            </div>
          )}

          <h3 className="text-2xl font-extrabold mb-4 bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent">
            {title}
          </h3>
          
          <p className="text-gray-300 leading-relaxed text-sm md:text-base">
            {description}
          </p>
        </div>

        {/* Decorative "Poly-featured" Element */}
        <div className="mt-8 flex items-center gap-2">
          <div className="h-1 w-12 bg-gradient-to-r from-yellow-400 to-transparent rounded-full"></div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-yellow-500/80 font-bold">
            Harmony
          </span>
        </div>
      </div>
    </div>
  );
};

export default GlassCard;