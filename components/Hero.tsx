'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

/**
 * Componente Hero minimalista no estilo Apple
 * Título grande, subtítulo elegante e imagem central com animação suave
 * Efeitos imersivos: zoom progressivo e parallax suave ao rolar
 */
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Efeitos baseados no scroll
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0.7])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
      <div className="container mx-auto px-6 py-32 md:py-40">
        <div className="max-w-5xl mx-auto text-center">
          {/* Título principal */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-hero md:text-8xl lg:text-9xl font-bold text-black mb-6 leading-none tracking-tight"
          >
            A nova era
            <br />
            <span className="text-gray-800">do design digital</span>
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto mb-16 font-light leading-relaxed"
          >
            Simplicidade. Elegância. Perfeição.
          </motion.p>

          {/* Imagem central com efeitos imersivos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl mx-auto mt-20"
          >
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <motion.img
                src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1600&q=80"
                alt="Design minimalista"
                style={{
                  y: imageY,
                  scale: imageScale,
                  opacity: imageOpacity,
                }}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

