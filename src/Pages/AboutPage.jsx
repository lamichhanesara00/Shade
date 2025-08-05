import React from "react";
import { Eye, Shield, Zap, Users, Smartphone, TrendingUp, Award, Globe } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  <span className="text-white">Shade</span>
                  <span className="text-white"> X</span>
                </h1>
                <p className="text-xl lg:text-2xl text-gray-300 font-light">
                  Elevating Nepal's Fashion Eyewear Scene
                </p>
              </div>
              <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
                Where style meets protection, and every frame is a statement. We're redefining how Nepali youth see the world — literally and stylistically.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/20 border border-white/30 rounded-full px-6 py-2">
                  <span className="text-white font-medium">Style that protects</span>
                </div>
                <div className="bg-white/10 border border-white/20 rounded-full px-6 py-2">
                  <span className="text-white font-medium">Global vibe</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-white/20 to-transparent rounded-3xl p-8 backdrop-blur-sm border border-white/10">
                <div className="aspect-square bg-gradient-to-br from-gray-800 to-black rounded-2xl flex items-center justify-center">
                  <Eye size={120} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Positioning Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Brand Positioning</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Building Shade X as a youthful, trendy, and trusted local brand that blends style with protection
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Style that protects", desc: "UV & blue light protection with fashion-forward designs" },
              { icon: Globe, title: "Nepali fashion. Global vibe", desc: "Local roots with international appeal" },
              { icon: Eye, title: "See better. Look sharper", desc: "Enhanced vision meets elevated style" },
              { icon: Award, title: "Your eyes deserve Shade X", desc: "Premium quality accessible to all" }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-gray-800/10 rounded-lg p-4 w-fit mb-6">
                  <item.icon className="text-black" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual & Digital Identity Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Visual & Digital Identity</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Design Philosophy</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Sleek & minimal logo with eye-related visual elements. Bold color accents (black/white/gray) for a premium yet modern feel.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Photography Style</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Product-centric photo shoots with lifestyle backdrops: café, motorbike ride, digital workspace, hiking trails.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Brand Tone</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Cool, confident, informative — targeting the 18–35+ demographic with authentic messaging.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-12 flex items-center justify-center">
              <div className="text-center">
                <div className="bg-black rounded-xl p-8 mb-6">
                  <span className="text-4xl font-bold text-white">Shade</span>
                  <span className="text-4xl font-bold text-white"> X</span>
                </div>
                <div className="flex justify-center space-x-4">
                  <div className="w-8 h-8 bg-black rounded-full"></div>
                  <div className="w-8 h-8 bg-white border-2 border-gray-400 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-400 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Strategy Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Social Media Strategy</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Instagram | TikTok | Facebook | Threads | YouTube Shorts
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Product Highlights", desc: "Features, materials, lens quality showcase" },
              { title: "Face of Shade X", desc: "Influencer models & real customer stories" },
              { title: "Try-On Reels", desc: "Quick transformation effects and styling" },
              { title: "Shade X Sundays", desc: "Weekly eye tips and fashion inspiration" },
              { title: "Community Contests", desc: "Tag 3 friends giveaways and challenges" },
              { title: "Behind the Scenes", desc: "Manufacturing, store days, packaging process" }
            ].map((item, index) => (
              <div key={index} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-colors">
                <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 bg-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold mb-6">Visual Style Guidelines</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-white/20 rounded-lg p-6 mb-4">
                  <Zap className="text-white mx-auto" size={32} />
                </div>
                <h4 className="font-semibold text-white">Clean & High-Contrast</h4>
                <p className="text-gray-400 text-sm mt-2">Grids with natural lighting</p>
              </div>
              <div className="text-center">
                <div className="bg-white/20 rounded-lg p-6 mb-4">
                  <Users className="text-white mx-auto" size={32} />
                </div>
                <h4 className="font-semibold text-white">Urban Backdrops</h4>
                <p className="text-gray-400 text-sm mt-2">Real people, real environments</p>
              </div>
              <div className="text-center">
                <div className="bg-white/20 rounded-lg p-6 mb-4">
                  <TrendingUp className="text-white mx-auto" size={32} />
                </div>
                <h4 className="font-semibold text-white">Neutral Tone Filters</h4>
                <p className="text-gray-400 text-sm mt-2">Black, white, grey aesthetics</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campaigns & Collaborations Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">PR & Influencer Collaborations</h2>
            <p className="text-xl text-gray-600">
              Partnering with Nepal's creative community
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">"I Shade Different"</h3>
              <p className="text-gray-700 mb-6">
                Every face has a shade. Create videos of diverse Nepali people showing how one shade fits their life.
              </p>
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-gray-600 italic">
                  Campaign featuring real stories from customers across different professions and lifestyles
                </p>
              </div>
            </div>
            
            <div className="bg-gray-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">"Office to On-the-Go"</h3>
              <p className="text-gray-700 mb-6">
                Show how one frame works in both formal & casual outfits, perfect for Nepal's dynamic lifestyle.
              </p>
              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-gray-600 italic">
                  Versatility showcase targeting working professionals and students
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-gray-800 to-black rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Collaboration Offer</h3>
            <p className="text-lg mb-2">Fashion bloggers • Stylists • Models • Content creators</p>
            <p className="text-gray-300">Free pair of glasses + affiliate discount code</p>
          </div>
        </div>
      </section>

      {/* Sales & Website Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Sales & Website Features</h2>
            <p className="text-xl text-gray-600">
              Mobile-first shopping experience with cutting-edge technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Smartphone, title: "Virtual Try-On Filter", desc: "See how frames look on your face instantly" },
              { icon: Eye, title: "Product Specs with Zoom", desc: "Detailed views of materials and craftsmanship" },
              { icon: Users, title: "Style by Face Shape", desc: "Personalized recommendations for your face" },
              { icon: Shield, title: "Eyewear Care Tips", desc: "Comprehensive guides and maintenance advice" },
              { icon: Zap, title: "WhatsApp Support", desc: "Instant customer service and consultation" },
              { icon: TrendingUp, title: "Cart Recovery", desc: "Smart reminders and personalized offers" }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="bg-gray-800/10 rounded-lg p-3 w-fit mb-4">
                  <item.icon className="text-black" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Call-to-Action Examples</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-black text-white rounded-lg p-6 text-center hover:bg-gray-800 transition-colors cursor-pointer">
                <p className="font-semibold">"Not sure? Try on virtually."</p>
              </div>
              <div className="bg-gray-900 text-white rounded-lg p-6 text-center hover:bg-gray-700 transition-colors cursor-pointer">
                <p className="font-semibold">"Get 10% off your first order."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Growth Plan Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Growth & Reporting Plan</h2>
            <p className="text-xl text-gray-300">
              Data-driven approach to building Nepal's leading eyewear brand
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Monthly Analytics", desc: "Reach, engagement, sales conversion tracking" },
              { title: "UGC Collection", desc: "User-generated content curation and resharing" },
              { title: "Loyalty Program", desc: "Repeat customer rewards and retention" },
              { title: "Retargeting Ads", desc: "Smart audience targeting based on behavior" }
            ].map((item, index) => (
              <div key={index} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-colors">
                <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-800 to-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Shade the World Together</h2>
          <p className="text-xl mb-8 text-gray-300 leading-relaxed">
            Shade X isn't just a product — it's a lifestyle. Join our journey to make high-quality, 
            expressive eyewear accessible to all. Whether you're working late, exploring trails, 
            or making TikToks, we've got the shades for it.
          </p>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 border border-white/30">
            <h3 className="text-2xl font-bold mb-4">Ready to Partner with Us?</h3>
            <p className="text-gray-300 mb-6">
              Monthly packages starting from Rs. 25,000–55,000 including content creation, 
              ad management, and influencer collaborations.
            </p>
            <button className="bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition-colors">
              Get Started Today
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}