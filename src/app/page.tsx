export default function Home() {
  return (
    <main className="min-h-screen pt-24 px-4">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto text-center py-20">
        <h2 className="text-5xl md:text-8xl font-extrabold perspective-text mb-6">
          Religion of <span className="text-emerald-400">Harmony</span>
        </h2>
        
        {/* Advanced 3D Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 my-12">
          {['n1', 'n2', 'n3', 'n4', 'n5'].map((img) => (
            <div key={img} className="group relative h-64 rounded-2xl overflow-hidden shadow-2xl hover:rotate-3 transition-all">
              <img src={`/${img}.jpeg`} alt="Islamic Art" className="w-full h-full object-cover group-hover:scale-110 transition-duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="font-bold">Spirituality</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Love & Harmony Explanatory Note */}
      <section className="max-w-4xl mx-auto glass-morphism p-8 rounded-3xl mb-12 shadow-[0_0_50px_rgba(0,0,0,0.3)]">
        <h3 className="text-3xl font-bold mb-4 text-emerald-300">The Concept of Love & Harmony</h3>
        <p className="text-lg leading-relaxed text-gray-200">
          In Islam, love is the bridge between the Creator and the creation. The Prophet Muhammad (PBUH) 
          emphasized that "None of you truly believes until he loves for his brother what he loves for himself." 
          Harmony is achieved through the balance (*Mizan*) of justice, mercy, and the recognition that all 
          humanity originates from a single soul.
        </p>
      </section>

      {/* Patriotism Section */}
      <section className="max-w-4xl mx-auto glass-morphism p-8 rounded-3xl mb-12 border-l-4 border-yellow-500">
        <h3 className="text-3xl font-bold mb-4 text-yellow-500">Patriotism in Faith</h3>
        <p className="text-lg leading-relaxed">
          Loving one's homeland is a natural human instinct. In Islamic tradition, being a productive, 
          honest, and law-abiding citizen is a form of worship. Patriotism is not about superiority, 
          but about serving the community and preserving the peace of the land that shelters you.
        </p>
      </section>

      {/* Video Section */}
      <section className="max-w-4xl mx-auto mb-20">
        <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
          <iframe 
            className="w-full h-full"
            src="https://www.youtube.com/embed/P_P_zC38LIs" 
            title="Mufti Menk Islam"
            allowFullScreen
          ></iframe>
        </div>
      </section>
    </main>
  );
}