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

### Built With

* [![Next.js](https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/) [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/) [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/) [![Three.js](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)](https://docs.pmnd.rs/react-three-fiber) [![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)](https://www.framer.com/motion/) [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

## Features

This application solves the problem of "boring portfolios" by engaging users immediately while respecting their device's resources.

* **Interactive 3D Background:** A custom "Dithered Waves" shader that reacts to mouse movement, providing a unique visual identity without using video files.
* **Scroll Reveals:** Sections smoothly fade and slide in using Framer Motion, creating a polished, app-like feel.
* **Mobile-First Grid Layout:** A responsive bento-grid design that stacks elegantly on mobile devices and expands on larger screens.
* **Performance Optimized:** Achieved 90+ Lighthouse Performance scores by implementing dynamic imports and `useEffect` delays for heavy assets.
* **Dark Mode Theming:** Custom Tailwind color schemes using `oklch` colors for vibrant, accessible contrast.

## Contact

I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions.

* **Jana Del Rosario**
* [![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/your-linkedin-profile)
* [![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/your-github-username)
* [![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:your-email@example.com)

## Acknowledgements

Special thanks to the resources and communities that helped make this project possible:

* **React Three Fiber Documentation:** For making Three.js accessible in the React ecosystem.
* **Lighthouse:** For providing the metrics needed to truly optimize web performance.
* **Lucide React:** For the clean, lightweight icon set used throughout the UI.