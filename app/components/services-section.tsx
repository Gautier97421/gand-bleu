"use client"

import { useEffect, useRef, useState } from "react"
import { Anchor, Compass, MapPin, Sunset, Users, Waves } from "lucide-react"

const services = [
  {
    id: 1,
    title: "Croisière Safari",
    description: "Découvrez la faune marine et les dauphins dans leur habitat naturel",
    icon: Compass,
    position: { x: 5, y: 35 },
    side: "left",
  },
  {
    id: 2,
    title: "Croisière Azur",
    description: "Explorez les plus belles criques de la Côte d'Azur",
    icon: Waves,
    position: { x: 68, y: 50 },
    side: "right",
  },
  {
    id: 3,
    title: "Croisière Sunset",
    description: "Admirez le coucher de soleil depuis la mer avec un apéritif",
    icon: Sunset,
    position: { x: 12, y: 65 },
    side: "left",
  },
  {
    id: 4,
    title: "Événements Privés",
    description: "Organisez vos célébrations sur mesure en mer",
    icon: Users,
    position: { x: 68, y: 80 },
    side: "right",
  },
  {
    id: 5,
    title: "Excursions Îles",
    description: "Visitez les îles de Lérins et leurs trésors cachés",
    icon: MapPin,
    position: { x: 18, y: 95 },
    side: "left",
  },
]

export default function ServicesSection() {
  const [visibleServices, setVisibleServices] = useState<number[]>([])
  const [boatPosition, setBoatPosition] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const serviceRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const serviceId = Number.parseInt(entry.target.getAttribute("data-service-id") || "0")
          if (entry.isIntersecting) {
            setVisibleServices((prev) => [...prev.filter((id) => id !== serviceId), serviceId])
          }
        })
      },
      { threshold: 0.3, rootMargin: "-100px" },
    )

    serviceRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        const sectionHeight = rect.height
        const scrollProgress = Math.max(
          0,
          Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + sectionHeight)),
        )
        setBoatPosition(scrollProgress * 100)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-4">Nos Services</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Une gamme complète d'expériences maritimes pour tous vos désirs d'évasion
          </p>
        </div>

        <div className="relative min-h-[800px]">
          {/* Chemin en vague avec pointillés */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            style={{ zIndex: 1 }}
          >
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#1d4ed8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#1e40af" stopOpacity="0.7" />
              </linearGradient>
            </defs>

            {/* Chemin principal en pointillés */}
            <path
              d="M500,50 Q150,200 200,350 Q850,500 250,650 Q800,800 300,950"
              stroke="url(#pathGradient)"
              strokeWidth="8"
              fill="none"
              strokeDasharray="15,20"
              strokeLinecap="round"
              className="drop-shadow-sm"
            />

            {/* Chemin d'ombre pour plus de profondeur */}
            <path
              d="M500,50 Q150,200 200,350 Q850,500 250,650 Q800,800 300,950"
              stroke="#1e40af"
              strokeWidth="12"
              fill="none"
              strokeDasharray="15,20"
              strokeLinecap="round"
              opacity="0.3"
              transform="translate(2,2)"
            />
          </svg>

          {/* Icône de bateau qui suit le chemin */}
          {/* <div
            className="absolute transition-all duration-500 ease-out z-10"
            style={{
              left: `${50 + Math.sin(boatPosition * 0.15) * 25 - Math.cos(boatPosition * 0.1) * 15}%`,
              top: `${5 + boatPosition * 0.85}%`,
              transform: "translate(-50%, -50%) rotate(15deg)",
            }}
          >
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-4 rounded-full shadow-2xl border-4 border-white">
              <Anchor className="h-8 w-8 transform -rotate-15" />
            </div>

            <div className="absolute -top-1 -left-1 w-6 h-6 bg-blue-200 rounded-full opacity-50 animate-ping"></div>
          </div> */}

          {/* Services positionnés le long de la vague */}
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={service.id}
                ref={(el) => {
                        serviceRefs.current[index] = el
                        }
                }
                data-service-id={service.id}
                className="absolute z-20"
                style={{
                  left: `${service.position.x}%`,
                  top: `${service.position.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div
                  className={`transform transition-all duration-1000 ease-out ${
                    visibleServices.includes(service.id)
                      ? "translate-y-0 opacity-100 scale-100"
                      : "translate-y-8 opacity-0 scale-95"
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div
                    className={`bg-white rounded-2xl shadow-xl p-6 max-w-xs border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
                      service.side === "left" ? "text-left" : "text-right"
                    }`}
                  >
                    <div
                      className={`flex items-center mb-4 ${service.side === "left" ? "justify-start" : "justify-end"}`}
                    >
                      <div className="bg-blue-100 p-3 rounded-full">
                        <IconComponent className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">{service.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>

                    {/* Petite flèche pointant vers le chemin */}
                    <div
                      className={`absolute top-1/2 transform -translate-y-1/2 ${
                        service.side === "left" ? "-right-3" : "-left-3"
                      }`}
                    >
                      <div
                        className={`w-0 h-0 ${
                          service.side === "left"
                            ? "border-l-[12px] border-l-white border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent"
                            : "border-r-[12px] border-r-white border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Section CTA en bas */}
        <div className="text-center mt-16">
          <div className="bg-blue-600 text-white rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4">Prêt pour l'aventure ?</h3>
            <p className="mb-6 opacity-90">
              Contactez-nous pour personnaliser votre expérience maritime selon vos envies
            </p>
            <button
              onClick={() => {
                const element = document.getElementById("reservation")
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" })
                }
              }}
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors duration-300"
            >
              Réserver maintenant
            </button>
          </div>
        </div>
      </div>

      {/* Éléments décoratifs */}
      <div className="absolute top-10 left-10 opacity-20">
        <Waves className="h-16 w-16 text-blue-300 animate-pulse" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-20">
        <Compass className="h-12 w-12 text-blue-300 animate-spin" style={{ animationDuration: "20s" }} />
      </div>
    </section>
  )
}
