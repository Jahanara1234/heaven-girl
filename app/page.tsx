'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'

export default function HeavenJourney() {
  const [scrollY, setScrollY] = useState(0)
  const [currentSection, setCurrentSection] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      const windowHeight = window.innerHeight
      const section = Math.floor(window.scrollY / windowHeight)
      setCurrentSection(section)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    })
  }

  return (
    <main className="relative">
      {/* Hero Section - Opening */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/girl-looking-up.jpg)',
            transform: `scale(${1 + scrollY * 0.0003})`,
            opacity: Math.max(0, 1 - scrollY / 800),
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
        
        <div
          className="relative z-10 text-center px-4 max-w-4xl"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            opacity: Math.max(0, 1 - scrollY / 400),
          }}
        >
          <h1 className="text-6xl md:text-8xl font-serif font-light text-white mb-6 tracking-wide text-balance">
            Looking for Heaven
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed text-pretty">
            A journey beyond the clouds, where hope meets the infinite
          </p>
        </div>

        <button
          onClick={scrollToNext}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-bounce"
          style={{ opacity: Math.max(0, 1 - scrollY / 300) }}
          aria-label="Scroll to next section"
        >
          <ChevronDown className="w-10 h-10 text-white" strokeWidth={1.5} />
        </button>
      </section>

      {/* Journey Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-accent/20 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div
              className="space-y-6"
              style={{
                transform: `translateX(${Math.max(-50, (scrollY - 800) * 0.1 - 50)}px)`,
                opacity: Math.min(1, Math.max(0, (scrollY - 600) / 400)),
              }}
            >
              <h2 className="text-5xl md:text-6xl font-serif font-light text-foreground text-balance">
                The Ascent
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                Every step taken in faith brings us closer to the light. Through valleys of doubt
                and mountains of hope, the journey continues upward, guided by something greater
                than ourselves.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                She walks with wonder in her eyes, seeking answers written in the stars,
                believing that somewhere beyond the horizon, heaven awaits.
              </p>
            </div>
            <div
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
              style={{
                transform: `translateX(${Math.min(50, -(scrollY - 800) * 0.1 + 50)}px)`,
                opacity: Math.min(1, Math.max(0, (scrollY - 600) / 400)),
              }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: 'url(/stairway-clouds.jpg)',
                  transform: `scale(${1 + (scrollY - 800) * 0.0002})`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hope Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-accent/20 via-secondary/30 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl order-2 md:order-1"
              style={{
                transform: `translateY(${Math.max(-30, (scrollY - 1800) * 0.05 - 30)}px)`,
                opacity: Math.min(1, Math.max(0, (scrollY - 1600) / 400)),
              }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: 'url(/light-portal.jpg)',
                  transform: `scale(${1 + (scrollY - 1800) * 0.0002})`,
                }}
              />
            </div>
            <div
              className="space-y-6 order-1 md:order-2"
              style={{
                transform: `translateY(${Math.max(-30, (scrollY - 1800) * 0.05 - 30)}px)`,
                opacity: Math.min(1, Math.max(0, (scrollY - 1600) / 400)),
              }}
            >
              <h2 className="text-5xl md:text-6xl font-serif font-light text-foreground text-balance">
                The Light Beyond
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                In moments of stillness, we glimpse it—a radiant warmth that transcends
                understanding. It calls to the soul, promising peace, belonging, and eternal grace.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                Heaven is not just a destination. It is the hope that sustains us, the love that
                guides us, and the faith that lifts us higher than we ever imagined possible.
              </p>
              <div className="pt-4">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-lg font-light"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Begin the Journey Again
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Section - Ethereal Ending */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-primary/10 py-20">
        <div
          className="text-center px-4 max-w-3xl"
          style={{
            opacity: Math.min(1, Math.max(0, (scrollY - 2600) / 400)),
          }}
        >
          <h2 className="text-6xl md:text-7xl font-serif font-light text-foreground mb-8 text-balance">
            She Found It
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed mb-12 text-pretty">
            Not in the clouds, not beyond the stars, but within—where it had always been waiting.
            Heaven is the peace we carry, the love we give, and the hope we never abandon.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 py-6 text-lg font-light border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Return to the Beginning
            </Button>
          </div>
        </div>
      </section>

      {/* Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-1 bg-border z-50">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{
            width: `${Math.min(100, (scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)}%`,
          }}
        />
      </div>
    </main>
  )
}
