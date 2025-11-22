'use client'

import { motion } from 'framer-motion'

/**
 * Seção de Features super clean no estilo Apple
 * Muito espaço entre elementos, formato vertical e minimalista
 */
interface Feature {
  icon: string
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: '✨',
    title: 'Simplicidade Intencional',
    description: 'Cada elemento existe por uma razão. Nada mais, nada menos.',
  },
  {
    icon: '🎨',
    title: 'Design Pensado',
    description: 'Criado com atenção aos mínimos detalhes e máxima elegância.',
  },
  {
    icon: '⚡',
    title: 'Performance Superior',
    description: 'Velocidade e fluidez em cada interação, sem compromissos.',
  },
  {
    icon: '💎',
    title: 'Qualidade Premium',
    description: 'Padrões elevados que definem uma nova categoria.',
  },
]

export default function Features() {
  return (
    <section className="bg-white py-32 md:py-48">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Lista de features com muito espaço */}
          <div className="space-y-32 md:space-y-48">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.95, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ scale: 1.02 }}
                className="text-center max-w-2xl mx-auto"
              >
                {/* Ícone/Emoji com animação */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.2, type: 'spring' }}
                  className="text-6xl md:text-7xl mb-8 inline-block"
                >
                  {feature.icon}
                </motion.div>

                {/* Título */}
                <h3 className="text-title md:text-5xl lg:text-6xl font-bold text-black mb-6 tracking-tight leading-tight">
                  {feature.title}
                </h3>

                {/* Descrição */}
                <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

