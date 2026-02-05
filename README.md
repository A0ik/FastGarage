# FastLavage - Site Professionnel

Site web professionnel pour FastLavage, service de nettoyage automobile et canapé à domicile.

## 🚀 Technologies

- **Next.js 14** - Framework React
- **TypeScript** - Typage statique
- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Animations fluides
- **Shadcn/ui** - Composants UI professionnels
- **WebGL** - Fond animé avec shaders

## 📦 Installation

### Prérequis

- Node.js 18+ 
- npm ou yarn

### Étapes

1. **Installer les dépendances**

```bash
npm install
```

2. **Lancer le serveur de développement**

```bash
npm run dev
```

3. **Ouvrir le site**

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🏗️ Structure du projet

```
fastlavage-react/
├── app/
│   ├── globals.css          # Styles globaux avec thème vert
│   ├── layout.tsx            # Layout principal
│   └── page.tsx              # Page d'accueil
├── components/
│   ├── ui/                   # Composants UI réutilisables
│   │   ├── shader-background.tsx
│   │   ├── interactive-hover-button.tsx
│   │   ├── testimonial-card.tsx
│   │   ├── button.tsx
│   │   ├── avatar.tsx
│   │   ├── label.tsx
│   │   └── switch.tsx
│   └── blocks/               # Sections complètes
│       ├── testimonials-with-marquee.tsx
│       └── pricing.tsx
├── lib/
│   └── utils.ts              # Utilitaires (cn, etc.)
├── hooks/
│   └── use-media-query.ts    # Hook responsive
├── tailwind.config.ts        # Configuration Tailwind
├── tsconfig.json             # Configuration TypeScript
├── next.config.js            # Configuration Next.js
└── package.json              # Dépendances

```

## ✨ Fonctionnalités

- ⚡ **Fond animé WebGL** - Effet shader professionnel avec thème vert
- 🎨 **Design moderne** - Interface épurée et professionnelle
- 📱 **100% Responsive** - Optimisé pour tous les appareils
- 🚀 **Animations fluides** - Framer Motion pour des transitions douces
- 💚 **Thème vert** - Identité visuelle cohérente
- 📞 **Click-to-call** - Numéro de téléphone cliquable
- ⭐ **Témoignages animés** - Effet marquee avec hover
- 💰 **Tarifs interactifs** - Section pricing avec animations

## 🎨 Personnalisation

### Modifier les couleurs

Éditez `app/globals.css` pour changer les couleurs du thème :

```css
:root {
  --primary: 158 64% 52%;  /* Vert principal */
  --primary-foreground: 0 0% 100%;
  /* ... */
}
```

### Modifier les tarifs

Éditez le tableau `pricingPlans` dans `app/page.tsx`.

### Modifier les témoignages

Éditez le tableau `testimonials` dans `app/page.tsx`.

## 🚀 Déploiement

### Vercel (Recommandé)

1. Push le code sur GitHub
2. Connectez votre repo à [Vercel](https://vercel.com)
3. Déployez en un clic

### Build de production

```bash
npm run build
npm start
```

## 📞 Contact

Téléphone : **06 87 45 23 19**

---

Made with 💚 by Claude
