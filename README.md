# 👋 Jana Del Rosario | Portfolio

A high-performance, interactive portfolio website built to showcase my work as a Full-Stack Developer and Computer Science student. This project emphasizes modern web technologies, 3D interactivity, and strict performance optimization.

## 📑 Table of Contents

- [Overview](#overview)
- [Built With](#built-with)
- [Features](#features)
- [Contact](#contact)
- [Acknowledgements](#acknowledgements)

## 📖 Overview

![Portfolio Screenshot](./public/screenshot_1.png)
![Portfolio Screenshot](./public/screenshot_2.png)
### [🔴 Live Demo](https://your-live-link-here.com)

This portfolio was designed to be more than just a resume; it's a demonstration of my technical capabilities. Building this allowed me to bridge the gap between creative design and engineering, particularly in integrating complex 3D graphics into a performant React application.

**Key Technical Takeaways:**
* **WebGL & Shaders:** I learned how to integrate custom GLSL shaders into React using `react-three-fiber`, creating the interactive dithered wave background.
* **Performance Optimization:** One of the biggest challenges was getting a high Lighthouse score with heavy 3D assets. I improved my LCP (Largest Contentful Paint) by implementing aggressive lazy loading, `display: swap` for fonts, and creating client-side wrappers to defer non-critical JavaScript.
* **Next.js Architecture:** Deepened my understanding of Server vs. Client Components, specifically how to handle `ssr: false` restrictions for browser-only libraries like Three.js.

**Tips for others:**
If you are using Three.js in Next.js, always isolate your canvas in a separate component and load it dynamically with `ssr: false`. It saves seconds of blocking time on the main thread!

### 🛠️ Tech Stack

![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white) ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white) ![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB) ![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white) ![Framer](https://img.shields.io/badge/Framer-black?style=for-the-badge&logo=framer&logoColor=blue) ![Three js](https://img.shields.io/badge/threejs-black?style=for-the-badge&logo=three.js&logoColor=white)

## 🎲 Features

* **Interactive 3D Background:** A custom "Dithered Waves" shader that reacts to mouse movement, providing a unique visual identity without using video files.
* **Scroll Reveals:** Sections smoothly fade and slide in using Framer Motion, creating a polished, app-like feel.
* **Mobile-First Grid Layout:** A responsive bento-grid design that stacks elegantly on mobile devices and expands on larger screens.
* **Performance Optimized:** Achieved 90+ Lighthouse Performance scores by implementing dynamic imports and `useEffect` delays for heavy assets.
* **Dark Mode Theming:** Custom Tailwind color schemes using `oklch` colors for vibrant, accessible contrast.

## 🔗 Contact

I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions.

* **Jana Del Rosario**
[![LinkedIn](https://skills.syvixor.com/api/icons?perline=15&i=instagram)](https://www.instagram.com/yurnifaa)[![Facebook](https://skills.syvixor.com/api/icons?perline=15&i=facebook)](https://www.facebook.com/yurnifaa)[![Gmail](https://skills.syvixor.com/api/icons?perline=15&i=gmail)](mailto:delrosariojana9@gmail.com)


## 🌐 Socials:
[![Facebook](https://img.shields.io/badge/Facebook-%231877F2.svg?logo=Facebook&logoColor=white)](https://facebook.com/Jana Del Rosario) [![Instagram](https://img.shields.io/badge/Instagram-%23E4405F.svg?logo=Instagram&logoColor=white)](https://instagram.com/yurnifaa) [![email](https://img.shields.io/badge/Email-D14836?logo=gmail&logoColor=white)](mailto:delrosariojana9@gmail.com) 
