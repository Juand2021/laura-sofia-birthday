# Feliz Cumpleaños Laura Sofía

Página web interactiva de cumpleaños, optimizada para móvil, con estilo pixel retro rosa.

## Flujo de la app

1. **Intro** — Texto "FELIZ CUMPLAÑOS" con efecto máquina de escribir
2. **Carta** — Sobre animado que se abre con un mensaje personalizable
3. **Ella** — 4 fotos de Laura Sofía (foto 1–4)
4. **Pool** — Mesa de billar con animación de bolas y mensajes
5. **Nuestros momentos** — 4 fotos juntos (foto 5–8)
6. **Pastel** — Enciende las velas, cuenta regresiva y sopla el pastel
7. **Final** — Mensaje especial con confeti, corazones y animaciones

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173` en tu navegador (mejor en modo móvil o DevTools).

## Personalizar

Todo el contenido está en **`src/config.js`**:

- Nombre de Laura Sofía
- Texto de la carta (Lorem Ipsum — cámbialo por tu mensaje)
- Títulos y frases de **galeriaElla** (fotos 1–4, solo ella)
- Títulos de **galeria** (fotos 5–8, juntos)
- Mensajes de la mesa de pool (bolas 2, 1, 6 y 8)
- Mensaje final con animaciones

### Fotos

En `public/images/`:

- **Ella (1–4):** `foto1.jpg.jpeg` … `foto4.jpg.jpeg` → `galeriaElla` en config
- **Juntos (5–8):** `foto5.jpeg`, `foto6.jpeg`, `foto 7.jpeg`, `foto8.jpeg` → `galeria` en config

## Desplegar en Vercel

### Opción 1: Desde la web (recomendado)

1. Sube el proyecto a GitHub
2. Ve a [vercel.com](https://vercel.com) e inicia sesión
3. Click en **Add New Project**
4. Importa tu repositorio
5. Vercel detecta Vite automáticamente — click en **Deploy**

### Opción 2: CLI

```bash
npm i -g vercel
vercel
```

Sigue las instrucciones. Tu app quedará en una URL como `https://tu-proyecto.vercel.app`.

## Compartir con Laura Sofía

Envíale el link de Vercel por WhatsApp. La página está diseñada para verse perfecta en celular.
