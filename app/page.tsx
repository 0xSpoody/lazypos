"use client"

import { useState } from "react"

export default function Page() {
  const [copied, setCopied] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const CONTRACT_ADDRESS = "2pVmu5B3QAX7GdfDkq84dpbewGag1hZoEyYZcHFYpump"

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const roadmapPhases = [
    {
      phase: "Phase 1",
      title: "The Awakening",
      subtitle: "The dream starts when you stop sleeping on yourself.",
      items: [
        "Launch of $LPOS on Solana",
        "Community formation: 'The No Lazy Gang'",
        "Meme ignition: turning sarcasm into symbolism",
        "Website + X + Telegram presence",
        "OG holder perks & early engagement rewards",
      ],
    },
    {
      phase: "Phase 2",
      title: "The Grind",
      subtitle: "Building while others nap.",
      items: [
        "Lazy POS NFTs: ironic but iconic collectibles",
        "Memetic campaign — 'Not So Lazy' moments",
        "Strategic collabs with meme projects",
        "Lazy Leaderboard (on-chain engagement tracker)",
        "DexTools, DexScreener listings & trending campaigns",
      ],
    },
    {
      phase: "Phase 3",
      title: "The Flip",
      subtitle: "Flipping the script from lazy to legacy.",
      items: [
        "Merch drop — Grinding and Working Collection",
        "DAO formation: holders decide what's not lazy",
        "Partnerships with productivity apps",
        "Community charity initiative for 'real workers'",
        "NFT platform partnerships",
      ],
    },
    {
      phase: "Phase 4",
      title: "The Movement",
      subtitle: "From meme to meaning.",
      items: [
        "Meme2Earn integrations",
        "IRL pop-up 'Lazy Lounges' (chill, earn, connect)",
        "Major CEX listing ambitions",
        "Global expansion",
        "Mass adoption roadmap",
      ],
    },
  ]

  const socials = [
    {
      name: "X",
      url: "https://x.com/lazypos15328?s=21",
      icon: "/outline-x-vector-logo_svgstack_com_5671762068471-7AmfG.svg",
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@lazypospumpfun?_t=ZP-90k4bqWJk11",
      icon: "/outline-tiktok-logo_svgstack_com_4841762068492-dEst7.svg",
    },
    {
      name: "Discord",
      url: "https://discord.gg/HuXWvCsUF",
      icon: "/outline-discord-vector-logo_svgstack_com_4911762068488-y7RlN.svg",
    },
    {
      name: "Reddit",
      url: "https://www.reddit.com/u/LAZYPOS-/s/jklUEdxJuG",
      icon: "/outline-reddit-logo_svgstack_com_4681762068674-KL9kK.svg",
    },
    {
      name: "Telegram",
      url: "https://t.me/+KQP5bYBCWExiYjUx",
      icon: "/outline-telegram-logo_svgstack_com_4661762068461-v8RWV.svg",
    },
    {
      name: "YouTube",
      url: "https://youtube.com/@steve01469?si=C8FkZRxnsy-Y20gM",
      icon: "/youtube-outline-logo_svgstack_com_4711762068495-LYar9.svg",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61579628756445",
      icon: "/outline-blue-facebook-icon_svgstack_com_5611762068500-m0FeH.svg",
    },
    {
      name: "Tumblr",
      url: "https://www.tumblr.com/lazyposcoin",
      icon: "/outline-tumblr-vector-logo_svgstack_com_5091762068678-E9T7M.svg",
    },
    { name: "Zora", url: "https://zora.co/@lazypos", icon: "/zora-icon.png" },
    { name: "Farcaster", url: "https://farcaster.xyz/lazypos", icon: "/farcaster.png" },
  ]

  return (
    <div
      className="min-h-screen bg-black"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            backgroundImage: `linear-gradient(rgba(168, 85, 247, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
            opacity: isHovering ? 0.6 : 0.1,
          }}
        ></div>
      </div>

      {/* Premium gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-black to-slate-900"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full mix-blend-screen filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-900/10 rounded-full mix-blend-screen filter blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 md:px-8 overflow-hidden pt-20">
        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text & CTA */}
            <div className="flex flex-col gap-8 order-1 md:order-1 justify-center">
              <div>
                <h1 className="text-6xl md:text-7xl font-black mb-4 text-balance tracking-tight leading-tight">
                  <span className="text-white">$</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-500 to-pink-500">
                    LAZYPOS
                  </span>
                </h1>
                <p className="text-xl font-light text-gray-300 mb-3">The Premier Solana Meme Coin</p>
                <p className="text-base text-gray-400 mb-6 leading-relaxed">
                  Experience the future of decentralized memecoin culture on Solana. Fast, fun, and community-driven.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <a
                  href="https://pump.fun/2pVmu5B3QAX7GdfDkq84dpbewGag1hZoEyYZcHFYpump"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 hover:from-purple-700 hover:via-purple-600 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-lg transition transform hover:scale-105 shadow-xl hover:shadow-2xl text-center text-lg"
                >
                  Buy on PumpFun
                </a>

                <button
                  onClick={copyToClipboard}
                  className="bg-white/5 hover:bg-white/10 border-2 border-purple-500/30 hover:border-purple-400/60 text-white font-semibold py-3 px-6 rounded-lg transition backdrop-blur-sm"
                >
                  {copied ? "✓ Copied CA!" : "Copy Contract Address"}
                </button>
              </div>
            </div>

            {/* Right: Hero Images */}
            <div className="flex items-center justify-center order-2 md:order-2">
              <img
                src="/images/photo-2025-11-02-11-58-29.jpg"
                alt="LAZYPOS Character"
                className="rounded-2xl shadow-2xl w-full h-auto object-contain border border-purple-500/20 hover:border-purple-400/60 transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 tracking-tight">
            Roadmap for $LAZYPOS
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {roadmapPhases.map((phase, idx) => (
              <div key={idx} className="relative group">
                <div className="bg-gradient-to-br from-white/5 to-white/0 border border-purple-500/30 hover:border-purple-400/60 rounded-xl p-6 transition-all duration-300 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 backdrop-blur-sm h-full">
                  <div className="text-purple-400 font-bold text-xs mb-2 uppercase tracking-wider">{phase.phase}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{phase.title}</h3>
                  <p className="text-xs text-purple-300 italic mb-4">{phase.subtitle}</p>
                  <ul className="space-y-3">
                    {phase.items.map((item, i) => (
                      <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                        <span className="w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex-shrink-0 mt-1.5"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {idx < roadmapPhases.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Socials Section */}
      <section className="w-full py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 tracking-tight">
            Join Our Community
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {socials.map((social) => (
              <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="group">
                <div className="relative bg-gradient-to-br from-white/8 to-white/0 border border-purple-500/30 hover:border-purple-400/80 rounded-xl p-8 flex flex-col items-center justify-center gap-4 transition-all duration-300 h-40 social-card backdrop-blur-sm">
                  <img
                    src={social.icon || "/placeholder.svg"}
                    alt={social.name}
                    className="w-16 h-16 transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="text-sm font-semibold text-gray-400 group-hover:text-purple-300 transition">
                    {social.name}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/10 py-8 px-4 text-center text-gray-500">
        <p className="font-light">$LAZYPOS • The Laziest Way to the Moon 🚀</p>
      </footer>
    </div>
  )
}
