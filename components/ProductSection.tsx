'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

/**
 * Seção de Produto com grande foto
 * Imagem enorme em um lado e texto elegante no outro
 * Inspirado nas seções de iPhone/Mac no site da Apple
 * Efeitos imersivos: parallax, zoom e blur progressivo
 */
export default function ProductSection() {
  const firstSectionRef = useRef<HTMLDivElement>(null)
  const secondSectionRef = useRef<HTMLDivElement>(null)

  // Efeitos para primeira seção
  const firstScroll = useScroll({
    target: firstSectionRef,
    offset: ['start end', 'end start'],
  })
  const firstImageY = useTransform(firstScroll.scrollYProgress, [0, 1], ['-20%', '20%'])
  const firstImageScale = useTransform(firstScroll.scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.95])
  const firstImageOpacity = useTransform(firstScroll.scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.8])

  // Efeitos para segunda seção
  const secondScroll = useScroll({
    target: secondSectionRef,
    offset: ['start end', 'end start'],
  })
  const secondImageY = useTransform(secondScroll.scrollYProgress, [0, 1], ['-20%', '20%'])
  const secondImageScale = useTransform(secondScroll.scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.95])
  const secondImageOpacity = useTransform(secondScroll.scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.8])

  return (
    <section className="bg-white">
      {/* Primeira seção - Imagem à esquerda */}
      <div ref={firstSectionRef} className="min-h-screen flex items-center">
        <div className="container mx-auto px-6 py-32 md:py-40">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
            {/* Imagem com efeitos imersivos */}
            <motion.div
              initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="order-2 md:order-1"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <motion.div
                  style={{
                    y: firstImageY,
                    scale: firstImageScale,
                    opacity: firstImageOpacity,
                  }}
                  className="w-full h-full"
                >
                  <img
                    src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&q=80"
                    alt="Produto premium"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Texto */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="order-1 md:order-2"
            >
              <p className="text-sm uppercase tracking-widest text-gray-500 mb-4 font-medium">
                Novo
              </p>
              <h2 className="text-display md:text-6xl lg:text-7xl font-bold text-black mb-6 leading-tight tracking-tight">
                Perfeição
                <br />
                em cada detalhe
              </h2>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 font-light leading-relaxed max-w-lg">
                Uma experiência que redefine o que é possível quando design e
                funcionalidade se encontram.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Segunda seção - Imagem à direita */}
      <div ref={secondSectionRef} className="min-h-screen flex items-center bg-gray-50">
        <div className="container mx-auto px-6 py-32 md:py-40">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
            {/* Texto */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm uppercase tracking-widest text-gray-500 mb-4 font-medium">
                Inspiração
              </p>
              <h2 className="text-display md:text-6xl lg:text-7xl font-bold text-black mb-6 leading-tight tracking-tight">
                Beleza que
                <br />
                funciona
              </h2>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 font-light leading-relaxed max-w-lg">
                Criado para aqueles que não aceitam compromissos quando se trata
                de excelência.
              </p>
            </motion.div>

            {/* Imagem com efeitos imersivos */}
            <motion.div
              initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <motion.div
                  style={{
                    y: secondImageY,
                    scale: secondImageScale,
                    opacity: secondImageOpacity,
                  }}
                  className="w-full h-full"
                >
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80"
                    alt="Design elegante"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

