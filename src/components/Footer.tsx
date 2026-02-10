export default function Footer() {
  const socials = [
    { name: 'YouTube', color: 'bg-red-600', link: '#' },
    { name: 'WhatsApp', color: 'bg-green-500', link: '#' },
    { name: 'Facebook', color: 'bg-blue-700', link: '#' },
    { name: 'GitHub', color: 'bg-gray-800', link: '#' },
    { name: 'Twitter', color: 'bg-sky-500', link: '#' }
  ];

  return (
    <footer className="glass-morphism mt-20 p-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h4 className="text-xl font-bold mb-4">Islam: Religion of Peace</h4>
          <p className="text-gray-400">Promoting global harmony through understanding and faith.</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {socials.map((s) => (
            <a key={s.name} href={s.link} 
              className={`${s.color} px-4 py-2 rounded-lg text-sm font-bold hover:scale-105 transition-all`}>
              {s.name}
            </a>
          ))}
        </div>

        <div className="text-right">
          <p>© 2026 Advanced Peace Project</p>
          <p className="text-sm text-gray-500">Built with Next.js & TypeScript</p>
        </div>
      </div>
    </footer>
  );
}