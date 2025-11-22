# Minimalista - Landing Page Estilo Apple

Uma landing page completa criada em Next.js com design minimalista inspirado na Apple.

## 🚀 Tecnologias

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **Framer Motion** (animações)

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Rodar em modo de desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar servidor de produção
npm start
```

## ✨ Características

- Design minimalista e clean no estilo Apple
- Tipografia forte com Inter (similar a San Francisco)
- Animações suaves com Framer Motion
- Efeito parallax ao rolar
- 100% responsivo
- Componentes organizados e comentados

## 📁 Estrutura

```
/
├── app/
│   ├── globals.css       # Estilos globais e Tailwind
│   ├── layout.tsx        # Layout raiz
│   └── page.tsx          # Página principal
├── components/
│   ├── Hero.tsx          # Hero section
│   ├── ParallaxSection.tsx  # Seção com parallax
│   ├── Features.tsx      # Features clean
│   ├── ProductSection.tsx   # Seção de produto
│   └── Footer.tsx        # Rodapé minimalista
└── public/               # Assets estáticos
```

## 🎨 Estilo Visual

- Paleta: Branco, preto e cinzas suaves
- Tipografia: Inter (similar a San Francisco)
- Espaçamento: Generoso, muito espaço em branco
- Animações: Leves e minimalistas
- Responsividade: Mobile-first

## 📝 Notas

As imagens estão sendo carregadas do Unsplash via URL. Para produção, recomenda-se:
- Baixar as imagens e colocá-las em `/public`
- Usar o componente `Image` do Next.js para otimização
- Considerar formatos modernos como WebP ou AVIF

