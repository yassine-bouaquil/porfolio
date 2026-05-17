import React from "react";
import { motion } from "framer-motion";
import { Camera, Video, Instagram, Mail, Phone, MapPin, ArrowRight, Star, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CreativePortfolioWebsite() {
  const works = [
    {
      title: "Wedding Photography",
      category: "Photography",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Product Commercials",
      category: "Video Ads",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Portrait Sessions",
      category: "Portrait",
      image:
        "https://images.unsplash.com/photo-1492447166138-50c3889fccb1?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Restaurant Content",
      category: "Social Media",
      image:
        "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const services = [
    {
      icon: <Camera className="w-7 h-7" />,
      title: "Photography",
      text: "Professional portraits, events, products, and lifestyle shoots with a premium visual style.",
    },
    {
      icon: <Video className="w-7 h-7" />,
      title: "Video Production",
      text: "Creative Reels, ads, and commercial videos designed for Instagram, TikTok, and Facebook.",
    },
    {
      icon: <Sparkles className="w-7 h-7" />,
      title: "Brand Content",
      text: "Visual concepts, captions, and social media content that make your brand look stronger online.",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/70 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-yellow-300 to-orange-500 text-zinc-950 flex items-center justify-center font-black text-lg shadow-lg shadow-yellow-500/20">
              YB
            </div>
            <div>
              <p className="font-bold leading-none">YB Portfolio</p>
              <p className="text-xs text-zinc-400">Photographer & Creative</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-300">
            <a href="#work" className="hover:text-white transition">Work</a>
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </nav>

          <Button className="rounded-full bg-white text-zinc-950 hover:bg-zinc-200">
            Book Now
          </Button>
        </div>
      </header>

      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-600 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-5 relative grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 mb-7">
              <Star className="w-4 h-4 text-yellow-400" />
              Premium visual content for brands and people
            </div>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.95] mb-7">
              I create visuals that make your brand look unforgettable.
            </h1>

            <p className="text-lg text-zinc-300 max-w-xl leading-relaxed mb-9">
              Photography, video ads, portraits, product shoots, and social media content with a modern cinematic style.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="rounded-full px-7 py-6 bg-gradient-to-r from-yellow-300 to-orange-500 text-zinc-950 hover:opacity-90 font-bold">
                View My Work <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="outline" className="rounded-full px-7 py-6 border-white/20 bg-white/5 hover:bg-white/10 text-white">
                Contact Me
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <div className="rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/40 rotate-2">
              <img
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80"
                alt="Camera portfolio hero"
                className="w-full h-[520px] object-cover"
              />
            </div>
            <div className="absolute -bottom-7 -left-4 md:-left-8 bg-white text-zinc-950 rounded-3xl p-5 shadow-2xl max-w-xs">
              <p className="font-black text-3xl">4K</p>
              <p className="text-sm text-zinc-600">High-quality photos and videos ready for social media.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="work" className="py-20 bg-zinc-900/70">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="text-yellow-400 font-semibold mb-3">Selected Work</p>
              <h2 className="text-4xl md:text-5xl font-black">Recent Projects</h2>
            </div>
            <p className="text-zinc-400 max-w-lg">
              A collection of creative photography and video projects for personal brands, businesses, and social media campaigns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {works.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative rounded-[2rem] overflow-hidden border border-white/10 bg-zinc-950"
              >
                <img src={item.image} alt={item.title} className="w-full h-80 object-cover group-hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <p className="text-yellow-300 text-sm font-semibold mb-2">{item.category}</p>
                  <h3 className="text-2xl font-black">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-yellow-400 font-semibold mb-3">What I Do</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Creative Services</h2>
            <p className="text-zinc-400">
              Everything you need to make your online presence look professional, attractive, and ready to sell.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.title} className="rounded-[2rem] bg-white/5 border-white/10 text-white shadow-xl">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-300 to-orange-500 text-zinc-950 flex items-center justify-center mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-black mb-3">{service.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{service.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-zinc-900/70">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-[2rem] overflow-hidden border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1200&q=80"
              alt="Creative studio"
              className="w-full h-[480px] object-cover"
            />
          </div>
          <div>
            <p className="text-yellow-400 font-semibold mb-3">About Me</p>
            <h2 className="text-4xl md:text-5xl font-black mb-6">Visual storyteller based in Morocco.</h2>
            <p className="text-zinc-300 leading-relaxed mb-5">
              I help brands, creators, restaurants, stores, and professionals build strong visual identities through photography and video content.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-8">
              My style focuses on cinematic lighting, clean compositions, strong colors, and content that performs well on social media.
            </p>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <p className="text-3xl font-black">150K+</p>
                <p className="text-xs text-zinc-400">Audience Reach</p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <p className="text-3xl font-black">4K</p>
                <p className="text-xs text-zinc-400">Quality</p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <p className="text-3xl font-black">100%</p>
                <p className="text-xs text-zinc-400">Creative</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="rounded-[2rem] bg-gradient-to-br from-yellow-300 to-orange-500 text-zinc-950 p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center shadow-2xl shadow-yellow-500/10">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-4">Let’s create something powerful.</h2>
              <p className="text-zinc-800 text-lg">
                Ready for professional photos, videos, or brand content? Send me a message and let’s build your next project.
              </p>
            </div>
            <div className="md:text-right">
              <Button className="rounded-full px-8 py-6 bg-zinc-950 text-white hover:bg-zinc-800 font-bold">
                Start a Project <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-yellow-300 to-orange-500 text-zinc-950 flex items-center justify-center font-black text-lg">
                YB
              </div>
              <p className="font-black text-xl">YB Portfolio</p>
            </div>
            <p className="text-zinc-400 max-w-md">
              Photographer, videographer, and creative content maker for brands and professionals.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-zinc-400 text-sm">
              <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> your-email@gmail.com</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> +212 6 00 00 00 00</p>
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Morocco</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Social</h4>
            <div className="space-y-3 text-zinc-400 text-sm">
              <p className="flex items-center gap-2"><Instagram className="w-4 h-4" /> Instagram</p>
              <p>Facebook</p>
              <p>TikTok</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
