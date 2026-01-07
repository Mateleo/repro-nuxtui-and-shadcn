# 📱 Minimal Nuxt 4 + Tailwind + pnpm Template

💤 A quick-start template to avoid repeating the same setup every time.

## ⚠️ This Branch Uses NuxtUI + Shadcn Vue

This branch uses **NuxtUI** (installed first) with **Shadcn Vue** components (installed afterwards).

### Known Issue

To make both work together, you must remove the following from `app/assets/css/main.css`:

```css
@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

## 📦 Install

```bash
pnpm i
```

## 🏃‍♂️ Development

```bash
pnpm dev
```

## 🚀 Build

```bash
pnpm build
```

Check [Nuxt docs](https://nuxt.com/docs/getting-started/introduction) for more.
