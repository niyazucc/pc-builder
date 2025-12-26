// src/pages/Home.tsx
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';

export default function Home() {
  return (
    <div className="h-screen bg-linear-to-b from-black via-purple-950 to-black text-white overflow-hidden relative flex flex-col">
      <Nav />

      {/* Full-screen background texture */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage: `url('/images/bg_texture.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none z-0"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #c084fc 1px, transparent 1px),
                            radial-gradient(circle at 75% 75%, #ec4899 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Main Content - Takes remaining space */}
      <main className="flex-1 relative z-10 flex flex-col justify-between">
        {/* Top Section: Announcement + Hero */}
        <div>
          <div className="container mx-auto px-6 pt-6 text-center">
            <span className="inline-block bg-gray-800/80 backdrop-blur-sm text-gray-300 px-6 py-3 rounded-full text-sm font-medium">
              Latest deals on Ryzen 9000 series & RTX 50 series now live on Shopee!
            </span>
          </div>

          <div className="container mx-auto px-6 py-8 text-center">
            {/* Floating Parts */}
            <img
              src="/images/corner_mobo.webp"
              alt="Motherboard"
              className="absolute top-20 -left-30 md:-left-20 w-72 md:w-60 animate-wiggle animate-infinite pointer-events-none"
            />
            <img
              src="/images/corner_gpu.webp"
              alt="GPU"
              className="absolute top-20 -right-30 md:-right-20 w-80 md:w-60 animate-wiggle animate-infinite pointer-events-none"
            />

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-purple-400 via-pink-400 to-purple-300 bg-clip-text text-transparent">
              Interactive PC Building<br />with Shopee Malaysia
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-4xl mx-auto">
              Featuring real-time Shopee prices, compatibility checks, vouchers & free shipping deals,<br className="hidden md:block" />
              curated builds, and more.
            </p>

            <Link
              to="/builder"
              className="inline-block bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 
                         text-white text-2xl md:text-3xl font-bold px-12 py-5 rounded-full 
                         shadow-2xl hover:scale-110 transition-all duration-300"
            >
              Start Building Now!
            </Link>
          </div>
        </div>

        {/* Bottom Section: Quick Start Builds */}
        <div className="container mx-auto px-6 pb-8">
          <h3 className="text-2xl md:text-3xl font-semibold mb-8 text-center">Quick Start – Popular Builds</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { img: "/images/build1.webp", title: "All-AMD Red Build", price: "~RM 6,500" },
              { img: "/images/build2.webp", title: "Ultimate Gaming Rig", price: "~RM 12,000" },
              { img: "/images/build3.webp", title: "Modern 1440p Gaming", price: "~RM 8,000" },
            ].map((build, i) => (
              <div key={i} className="group cursor-pointer text-center">
                <img
                  src={build.img}
                  alt={build.title}
                  className="rounded-2xl shadow-2xl w-full max-w-xs mx-auto object-cover h-64 
                             border-4 border-purple-800/30 group-hover:border-pink-500/60 transition-all 
                             group-hover:scale-105 duration-500"
                />
                <h4 className="text-xl font-bold mt-4">{build.title}</h4>
                <p className="text-pink-400 text-lg font-semibold">{build.price}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}