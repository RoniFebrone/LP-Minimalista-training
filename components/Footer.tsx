'use client'

/**
 * Rodapé minimalista no estilo Apple
 * Fundo branco, texto cinza discreto e links pequenos
 */
export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4">
            {/* Copyright */}
            <p className="text-sm text-gray-500 order-2 md:order-1">
              © {new Date().getFullYear()} Minimalista. Todos os direitos reservados.
            </p>

            {/* Links */}
            <nav className="flex flex-wrap justify-center gap-6 md:gap-8 order-1 md:order-2">
              <a
                href="#termos"
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-200"
              >
                Termos
              </a>
              <a
                href="#privacidade"
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-200"
              >
                Privacidade
              </a>
              <a
                href="#contato"
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-200"
              >
                Contato
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}

