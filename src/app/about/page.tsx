"use client";

import React from 'react';
import GlassCard from '@/components/GlassCard';

export default function AboutPage() {
  const values = [
    {
      title: "Universal Love",
      desc: "In Islam, love is a divine attribute. To love the Creator is to love His creation, fostering a heart free from malice.",
      icon: "💖",
      border: "from-rose-500 to-orange-400"
    },
    {
      title: "Global Harmony",
      desc: "Harmony is the 'Mizan' (Balance). We promote coexistence through mutual respect and understanding across all cultures.",
      icon: "🌍",
      border: "from-cyan-400 to-emerald-500"
    },
    {
      title: "True Peace",
      desc: "The word 'Islam' shares roots with 'Salam' (Peace). It is a path to inner tranquility and external safety for all.",
      icon: "🕊️",
      border: "from-violet-500 to-fuchsia-500"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-black mb-6 perspective-text bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
            Our Mission
          </h1>
          <p className="text-xl text-emerald-300 font-medium tracking-widest uppercase">
            Love • Peace • Harmony
          </p>
        </div>

        {/* 3D Featured Image Section */}
        <div className="relative mb-24 group">
          <div className="absolute inset-0 bg-emerald-500/10 blur-3xl rounded-full"></div>
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="col-span-2 row-span-2 overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <img src="/n1.jpeg" alt="Faith" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl h-48 md:h-auto">
              <img src="/n2.jpeg" alt="Unity" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl h-48 md:h-auto">
              <img src="/n3.jpeg" alt="Peace" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="col-span-2 overflow-hidden rounded-3xl border border-white/10 shadow-2xl h-64">
              <img src="/n4.jpeg" alt="Harmony" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>

        {/* Values Grid using GlassCard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {values.map((v, i) => (
            <GlassCard 
              key={i}
              title={v.title}
              description={v.desc}
              icon={v.icon}
              gradientBorder={v.border}
            />
          ))}
        </div>

        {/* Deep Dive: Love & Patriotism */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="glass-morphism p-10 rounded-[40px] border-r-4 border-yellow-500 shadow-yellow-500/10 shadow-2xl">
            <h2 className="text-3xl font-bold mb-6 text-yellow-500">The Spirit of Patriotism</h2>
            <p className="text-gray-200 leading-relaxed mb-4 text-lg">
              Islam teaches that the love of one's homeland is a profound virtue. A true believer is a source of 
              benefit to their country, striving for its progress, protecting its environment, and upholding 
              the rights of its fellow citizens.
            </p>
            <div className="h-1 w-20 bg-yellow-500 rounded-full"></div>
          </div>

          <div className="glass-morphism p-10 rounded-[40px] border-l-4 border-emerald-500 shadow-emerald-500/10 shadow-2xl">
            <h2 className="text-3xl font-bold mb-6 text-emerald-400">Harmony in Diversity</h2>
            <p className="text-gray-200 leading-relaxed mb-4 text-lg">
              "O mankind, indeed We have created you from male and female and made you peoples and tribes 
              that you may know one another." This Quranic vision is the ultimate blueprint for global 
              harmony and the rejection of all forms of prejudice.
            </p>
            <div className="h-1 w-20 bg-emerald-500 rounded-full"></div>
          </div>
        </div>

        {/* Final CTA/Image Section */}
        <div className="mt-24 text-center">
            <div className="inline-block relative p-1 rounded-3xl bg-gradient-to-tr from-yellow-400 via-emerald-500 to-blue-500">
                <div className="bg-black/80 backdrop-blur-xl px-12 py-10 rounded-[22px]">
                    <h3 className="text-2xl md:text-4xl font-bold text-white mb-4">Ready to explore more?</h3>
                    <p className="text-gray-400 mb-8 max-w-md mx-auto">Join us in spreading the message of harmony across the digital world.</p>
                    <img src="/n5.jpeg" alt="Community" className="w-64 h-40 object-cover mx-auto rounded-2xl mb-8 shadow-xl" />
                    <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-emerald-400 hover:text-white transition-all transform hover:scale-110">
                        Get Involved
                    </button>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}