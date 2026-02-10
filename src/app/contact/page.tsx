"use client";

import React from 'react';

export default function ContactPage() {
  const contactMethods = [
    { label: "WhatsApp", value: "+1 234 567 890", color: "from-green-400 to-emerald-600", icon: "💬" },
    { label: "Email", value: "sajidsyedhafizsajidsyed@gmail.com", color: "from-blue-400 to-indigo-600", icon: "📧" },
    { label: "Location", value: "123 Harmony Street, Peace City", color: "from-amber-400 to-orange-600", icon: "📍" }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black mb-4 perspective-text bg-gradient-to-r from-emerald-400 via-white to-blue-400 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Have questions about Islam, our community, or just want to say Salam? 
            Reach out through any of the channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left: Contact Form */}
          <div className="glass-morphism p-8 md:p-12 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl -z-10"></div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-emerald-400 mb-2">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-emerald-400 mb-2">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all" placeholder="email@example.com" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-emerald-400 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all" placeholder="How can we help you?"></textarea>
              </div>

              <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-blue-600 font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-emerald-500/20">
                Send Message
              </button>
            </form>
          </div>

          {/* Right: Info & Directions */}
          <div className="flex flex-col gap-8">
            {/* Quick Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactMethods.map((method, idx) => (
                <div key={idx} className="glass-morphism p-6 rounded-3xl border border-white/5 hover:border-white/20 transition-all group">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center text-xl mb-4 group-hover:rotate-12 transition-transform`}>
                    {method.icon}
                  </div>
                  <h4 className="text-gray-400 text-sm font-medium">{method.label}</h4>
                  <p className="text-white font-bold">{method.value}</p>
                </div>
              ))}
            </div>

            {/* Directions Section */}
            <div className="glass-morphism p-8 rounded-[40px] border border-white/10 h-full">
              <h3 className="text-2xl font-bold mb-4 text-white">Directions</h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Located in the heart of the city, our center is easily accessible by public transport. 
                Follow the <strong>Main Boulevard</strong> toward the <strong>Green Plaza</strong>; we are the building 
                with the distinctive poly-featured architecture.
              </p>
              
              {/* Mock Map / Visual Direction */}
              <div className="relative h-48 bg-gray-900/50 rounded-2xl border border-white/5 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="text-center">
                     <span className="text-4xl animate-bounce inline-block">📍</span>
                     <p className="text-xs font-bold tracking-widest uppercase mt-2">View Interactive Map</p>
                   </div>
                </div>
                <img src="/n5.jpeg" className="w-full h-full object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-40 transition-all duration-700" alt="Location Map" />
              </div>
            </div>
          </div>

        </div>

        {/* Social Media Links (Advanced Grid) */}
        <div className="mt-20 text-center">
          <h3 className="text-xl font-bold mb-8 text-white uppercase tracking-widest">Connect Globally</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['WhatsApp', 'YouTube', 'Facebook', 'GitHub', 'Twitter'].map((social) => (
              <button key={social} className="px-8 py-3 rounded-xl glass-morphism border border-white/10 hover:bg-white hover:text-black font-bold transition-all transform hover:-translate-y-2">
                {social}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}