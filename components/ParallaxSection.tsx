'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

/**
 * Seção com efeito parallax no estilo Apple
 * Imagem enorme com texto sobreposto e movimento suave ao rolar
 */
export default function ParallaxSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Transforma o progresso do scroll em movimento da imagem
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.2])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Imagem com parallax e efeitos imersivos */}
      <motion.div
        style={{
          y,
          scale,
        }}
        className="absolute inset-0 w-full h-[150%]"
      >
        <img
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1920&q=80"
          alt="Parallax background"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Overlay escuro para legibilidade */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Conteúdo de texto sobreposto */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 container mx-auto px-6 py-32 text-center text-white"
      >
        <div className="max-w-4xl mx-auto">
          {/* Título pequeno acima */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm md:text-base uppercase tracking-widest mb-4 text-gray-300 font-medium"
          >
            Inovação
          </motion.p>

          {/* Título grande e impactante */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-display md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight"
          >
            Design que
            <br />
            transforma
          </motion.h2>

          {/* Frase curta abaixo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Cada pixel pensado. Cada detalhe perfeito.
          </motion.p>
        </div>
      </motion.div>
    </section>
  )
}

