import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type SiteConfig } from "@shared/schema";
import { Phone, ArrowRight, Check, Star, Shield, Clock, Award, MapPin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppButton from "@/components/whatsapp-button";
import QuoteSidebar from "@/components/quote-sidebar";
import HeroForm from "@/components/hero-form";
import teamImage from "@assets/generated_images/Roofing_team_at_work_566c5d4f.png";

export default function Home() {
  const [quoteSidebarOpen, setQuoteSidebarOpen] = useState(false);

  const { data: config } = useQuery<SiteConfig>({
    queryKey: ["/api/config"],
  });

  const businessName = config?.businessName || "DakPro Nederland";
  const logoUrl = config?.logoUrl;
  const phone = config?.phone || "+31 20 123 4567";
  const email = config?.email || "info@dakpro.nl";
  const whatsapp = config?.whatsappNumber || "31201234567";
  const address = config?.address || "Hoofdstraat 123, 1012 AB Amsterdam";

  return (
    <div className="min-h-screen bg-white">
      <QuoteSidebar open={quoteSidebarOpen} onClose={() => setQuoteSidebarOpen(false)} />
      <div className="fixed bottom-8 right-8 z-50">
        <WhatsAppButton phoneNumber={whatsapp} />
      </div>

      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {logoUrl ? (
            <img src={logoUrl} alt={businessName} className="h-10" />
          ) : (
            <span className="text-xl font-bold text-gray-900">{businessName}</span>
          )}
          <Button 
            size="sm" 
            className="bg-gray-900 hover:bg-gray-800 text-white font-semibold"
            asChild
          >
            <a href={`tel:${phone.replace(/\s/g, "")}`}>
              <Phone className="w-4 h-4 mr-2" />
              {phone}
            </a>
          </Button>
        </div>
      </header>

      {/* Hero Section with Form */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-2 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-gray-700 font-medium ml-2">500+ Tevreden Klanten</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Premium Dakdekker Nederland
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Specialist in hoogwaardige dakbedekking, reparatie en onderhoud. 10 jaar garantie op alle werkzaamheden.
              </p>

              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>10 Jaar Garantie</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Gecertificeerd</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>24/7 Bereikbaar</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  className="bg-gray-900 hover:bg-gray-800 text-white h-12 px-8 font-semibold"
                  asChild
                >
                  <a href={`tel:${phone.replace(/\s/g, "")}`}>
                    <Phone className="w-5 h-5 mr-2" />
                    Bel Direct
                  </a>
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-2 border-gray-300 text-gray-900 hover:bg-gray-50 h-12 px-8 font-semibold"
                  onClick={() => document.getElementById('diensten')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Onze Diensten
                </Button>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Gratis Offerte Aanvragen</h3>
                <HeroForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-white/70">Projecten</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10 Jaar</div>
              <div className="text-white/70">Garantie</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-white/70">Tevredenheid</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-white/70">Bereikbaar</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="diensten" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Onze Diensten</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professionele dakdekkersdiensten voor particulieren en bedrijven
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Dakbedekking", desc: "Complete dakbedekking met premium materialen en 10 jaar garantie" },
              { title: "Dakreparatie", desc: "Snelle en betrouwbare reparaties met 24/7 spoedservice" },
              { title: "Dakisolatie", desc: "Energiezuinige isolatie voor optimaal comfort en lagere kosten" },
              { title: "Zinkwerk", desc: "Vakkundig zinkwerk en dakbeschoeiing voor waterdichte afwerking" },
              { title: "Dakgoten", desc: "Professionele installatie en onderhoud van regenwaterafvoer" },
              { title: "Onderhoud", desc: "Regelmatig preventief onderhoud voor lange levensduur" }
            ].map((service, i) => (
              <div key={i} className="p-8 border border-gray-200 rounded-xl hover:border-gray-900 hover:shadow-lg transition-all">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Waarom {businessName}?
              </h2>
              <p className="text-xl text-gray-600 mb-10">
                Met jarenlange ervaring leveren wij hoogwaardige dakdekkersdiensten met focus op kwaliteit en klanttevredenheid.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: Shield, title: "10 Jaar Garantie", desc: "Volledige garantie op alle werkzaamheden en materialen" },
                  { icon: Award, title: "Gecertificeerd", desc: "Volledig gecertificeerde dakdekkers met jarenlange ervaring" },
                  { icon: Clock, title: "24/7 Service", desc: "Altijd bereikbaar voor spoedgevallen en noodreparaties" }
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <img 
                src={teamImage} 
                alt="Professional team" 
                className="rounded-2xl w-full shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Wat Klanten Zeggen</h2>
            <p className="text-xl text-gray-600">5.0 sterren op Google Reviews</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Jan de Vries", text: "Uitstekend werk! Professioneel team, netjes afgewerkt en binnen budget.", location: "Amsterdam" },
              { name: "Maria Jansen", text: "Zeer tevreden met de snelle service en het vakmanschap. Absoluut een aanrader!", location: "Utrecht" },
              { name: "Peter Bakker", text: "Goede communicatie, eerlijke prijzen en kwaliteitswerk. Top!", location: "Rotterdam" }
            ].map((review, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-xl border border-gray-200">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{review.name.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{review.name}</div>
                    <div className="text-sm text-gray-500">{review.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Klaar Voor Een Nieuw Dak?</h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Vraag vandaag nog een gratis offerte aan en ontvang binnen 24 uur een reactie
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => setQuoteSidebarOpen(true)}
              className="bg-white text-gray-900 hover:bg-gray-50 h-14 px-8 font-bold"
            >
              Gratis Offerte
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 h-14 px-8 font-bold"
              asChild
            >
              <a href={`tel:${phone.replace(/\s/g, "")}`}>
                <Phone className="w-5 h-5 mr-2" />
                Bel Direct
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white/60 border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-white font-bold text-xl mb-4">{businessName}</div>
              <p>Premium dakdekkersdiensten in Nederland</p>
            </div>
            <div>
              <div className="text-white font-semibold mb-4">Diensten</div>
              <div className="space-y-2">
                <div>Dakbedekking</div>
                <div>Dakreparatie</div>
                <div>Dakisolatie</div>
                <div>Zinkwerk</div>
              </div>
            </div>
            <div>
              <div className="text-white font-semibold mb-4">Contact</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  {phone}
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  {email}
                </div>
              </div>
            </div>
            <div>
              <div className="text-white font-semibold mb-4">Locatie</div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1" />
                {address}
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex justify-between items-center">
            <div>&copy; {new Date().getFullYear()} {businessName}</div>
            <a href="/admin/login" className="hover:text-white transition-colors">Admin</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
