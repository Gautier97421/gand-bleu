"use client"

import { useEffect, useRef } from "react"

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // On désactive le loop HTML5 natif
    video.loop = false

    // Quand la vidéo se termine à vitesse normale, on la relance en arrière
    const onEnded = () => {
      video.playbackRate = -1
      video.play()
    }

    // Quand en reverse on revient au début, on remet la lecture normale
    const onTimeUpdate = () => {
      if (video.playbackRate < 0 && video.currentTime <= 0.1) {
        video.playbackRate = 1
        video.play()
      }
    }

    video.addEventListener("ended", onEnded)
    video.addEventListener("timeupdate", onTimeUpdate)

    return () => {
      video.removeEventListener("ended", onEnded)
      video.removeEventListener("timeupdate", onTimeUpdate)
    }
  }, [])

  return (
    <>
      <section className="relative h-screen w-full overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-1000 ease-in-out"
        >
          <source src="/boat.mp4" type="video/mp4" />
        </video>

        {/* Ton overlay, titres, etc. restent identiques */}
        <div className="absolute inset-0 bg-blue-700 mix-blend-multiply opacity-20 z-10" />
        <div className="absolute inset-0 bg-black/30 z-20" />

        <h1 className="absolute top-1/6 left-1/2 transform -translate-x-1/2 text-4xl font-light text-white z-30">LE</h1>
        <h1 className="absolute top-2/4 left-1/6 transform -translate-y-1/2 text-4xl font-light text-white z-30">GRAND</h1>
        <h1 className="absolute top-2/4 right-1/6 transform -translate-y-1/2 text-4xl font-light text-white z-30">BLEU</h1>

        {/* ... scroll indicator et gradient ... */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <div className="flex flex-col items-center">
            <span className="text-sm mb-2">Découvrir</span>
            <div className="w-px h-8 bg-white"></div>
          </div>
        </div>
      </section>
      

      <section className="bg-white">{/* Suite de la page */}</section>
    </>
  )
}
