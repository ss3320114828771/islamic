"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/', color: 'from-blue-500 to-cyan-400' },
    { name: 'About', href: '/about', color: 'from-emerald-500 to-teal-400' },
    { name: 'Contact', href: '/contact', color: 'from-amber-500 to-orange-400' }
  ];

  return (
    <nav className="fixed w-full z-50 glass-morphism px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-200 to-yellow-500 bg-clip-text text-transparent">
          ISLAM: PEACE
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-4">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} 
              className={`px-5 py-2 rounded-full bg-gradient-to-r ${link.color} hover:scale-110 transition-transform shadow-lg font-semibold text-white`}>
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white text-3xl">
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass-morphism flex flex-col p-6 gap-4 animate-in fade-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)}
              className={`p-4 rounded-xl bg-gradient-to-r ${link.color} text-center font-bold`}>
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}