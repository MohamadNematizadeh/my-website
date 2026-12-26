"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";

// GitHub Pages project-site base path. Keep this in sync with next.config.ts.
const BASE_PATH = "/my-website";
const asset = (path: string) => `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;

type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
};

const projects: Project[] = [
  {
    number: "01",
    category: "WEB DESIGN / DEVELOPMENT",
    title: "یامی پلی",
    description:
      "وب‌سایتی در حوزه بدغذایی کودکان و ارائه راهکارهای تغذیه‌ای، با تمرکز بر تجربه کاربری و محتوای کاربردی.",
    image: "/assets/project/project4.png",
    tags: ["Web Design", "Development"],
  },
  {
    number: "02",
    category: "ECOMMERCE / DJANGO",
    title: "کندی شریف",
    description:
      "طراحی و توسعه فروشگاه اینترنتی محصولات دکوراتیو و چاپ سه‌بعدی با رابط فارسی و ساختار فروشگاهی.",
    image: "/assets/project/project.png",
    tags: ["Python", "Django", "UI Design"],
  },
  {
    number: "03",
    category: "WORDPRESS / UI DESIGN",
    title: "وب‌سایت دکتر مریم گنجینه",
    description:
      "طراحی و پیاده‌سازی وب‌سایت حرفه‌ای برای معرفی خدمات کوچینگ و مشاوره کسب‌وکار.",
    image: "/assets/project/projet2.png",
    tags: ["WordPress", "UI Design"],
  },
  {
    number: "04",
    category: "COMPUTER VISION / API",
    title: "سامانه تشخیص پلاک خودرو",
    description:
      "توسعه راهکار پردازش تصویر برای تشخیص پلاک خودرو و ارائه سرویس از طریق وب.",
    image: "/assets/project/projet3.png",
    tags: ["Python", "Computer Vision", "API"],
  },
];

const services = [
  {
    n: "01 / FRONTEND",
    icon: "⌘",
    title: "توسعه فرانت‌اند مدرن",
    text: "پیاده‌سازی رابط‌های کاربری واکنش‌گرا، سریع و دسترس‌پذیر با React، TypeScript و Next.js.",
  },
  {
    n: "02 / BACKEND",
    icon: "⌁",
    title: "توسعه بک‌اند و API",
    text: "طراحی منطق سمت سرور، پنل‌های مدیریتی و APIهای قابل توسعه با Python و فریم‌ورک‌های وب.",
  },
  {
    n: "03 / AI",
    icon: "✳",
    title: "هوش مصنوعی و اتوماسیون",
    text: "ساخت ابزارهای هوشمند، پردازش تصویر و اتصال سرویس‌های AI به محصولات دیجیتال.",
  },
];

const skills = [
  "REACT",
  "TYPESCRIPT",
  "NEXT.JS",
  "JAVASCRIPT",
  "HTML / CSS",
  "PYTHON",
  "DJANGO",
  "REST API",
  "WORDPRESS",
  "THREE.JS",
];
const brands = [
  { name: "Brand 1", logo: "/assets/logos/logo1.png" },
  { name: "Phoenix", logo: "/assets/logos/logo2.png" },
  { name: "Darsoo", logo: "/assets/logos/logo3.png" },
  { name: "Zaban Master", logo: "/assets/logos/logo4.png" },
  { name: "Cheragh", logo: "/assets/logos/logo5.png" },
];

function Scene() {
  const mountRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 7;
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    const group = new THREE.Group();
    scene.add(group);
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.23, 2),
      new THREE.MeshPhysicalMaterial({
        color: 0xdfff43,
        metalness: 0.65,
        roughness: 0.2,
        clearcoat: 1,
      })
    );
    group.add(core);
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.29, 2),
      new THREE.MeshBasicMaterial({
        color: 0xf1ff9b,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      })
    );
    group.add(wire);
    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.56, 1),
      new THREE.MeshStandardMaterial({
        color: 0x15190d,
        metalness: 0.85,
        roughness: 0.2,
      })
    );
    group.add(inner);
    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.009, 8, 150),
      new THREE.MeshBasicMaterial({
        color: 0xdfff43,
        transparent: true,
        opacity: 0.7,
      })
    );
    orbit.rotation.set(1.05, 0.35, 0);
    group.add(orbit);
    const count = 130;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.1 + Math.random() * 1.7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xdfff43,
        size: 0.018,
        transparent: true,
        opacity: 0.65,
      })
    );
    group.add(particles);
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const light = new THREE.PointLight(0xdfff43, 2.4, 15);
    light.position.set(3, 3, 4);
    scene.add(light);
    const secondary = new THREE.PointLight(0xffffff, 1.3, 12);
    secondary.position.set(-3, -2, 3);
    scene.add(secondary);
    let pointerX = 0,
      pointerY = 0,
      targetX = 0,
      targetY = 0;
    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = (event.clientY - rect.top) / rect.height - 0.5;
    };
    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerleave", onPointerLeave);
    const resize = () => {
      const w = host.clientWidth,
        h = host.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let frame = 0;
    const clock = new THREE.Clock();
    let visible = !document.hidden;
    const onVisibility = () => {
      visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);
    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!visible) return;
      const t = clock.getElapsedTime();
      targetX += (pointerY * 0.48 - targetX) * 0.035;
      targetY += (pointerX * 0.55 - targetY) * 0.035;
      group.rotation.x = t * 0.12 + targetX;
      group.rotation.y = t * 0.17 + targetY;
      wire.rotation.y = -t * 0.12;
      wire.rotation.x = t * 0.07;
      inner.rotation.x = t * 0.22;
      inner.rotation.y = -t * 0.25;
      orbit.rotation.z = t * 0.13;
      particles.rotation.y = t * 0.025;
      group.position.y = reduceMotion ? 0 : Math.sin(t * 0.8) * 0.07;
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      particleGeometry.dispose();
      renderer.dispose();
      host.removeChild(renderer.domElement);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((m) => m.dispose());
          else material.dispose();
        }
      });
    };
  }, []);
  return (
    <div
      ref={mountRef}
      className="three-mount"
      aria-label="انیمیشن سه‌بعدی تعاملی"
    />
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setScrolled(window.scrollY > 35);
      setShowTop(window.scrollY > 450);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <div className="ambient" />
      <div className="noise" />
      <div className="cursor-glow" id="cursorGlow" />
      <div className="progress" style={{ width: `${progress}%` }} />
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="container nav">
          <a href="#home" className="brand" aria-label="صفحه اصلی">
            <span className="brand-mark">M.</span>
            <span className="brand-name">
              MOHAMMAD<small>DIGITAL EXPERIENCE</small>
            </span>
          </a>
          <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            <li>
              <a href="#home" onClick={closeMenu}>
                خانه
              </a>
            </li>
            <li>
              <a href="#services" onClick={closeMenu}>
                خدمات
              </a>
            </li>
            <li>
              <a href="#about" onClick={closeMenu}>
                درباره من
              </a>
            </li>
            <li>
              <a href="#skills" onClick={closeMenu}>
                مهارت‌ها
              </a>
            </li>
            <li>
              <a href="#projects" onClick={closeMenu}>
                نمونه‌کارها
              </a>
            </li>
            <li>
              <a href="#brands" onClick={closeMenu}>
                همکاری‌ها
              </a>
            </li>
          </ul>
          <a href="#contact" className="nav-cta">
            شروع همکاری ↗
          </a>
          <button
            className="menu-btn"
            aria-label="باز کردن منو"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="availability reveal">
                <i />
                توسعه‌دهنده وب با تمرکز بر فناوری‌های مدرن
              </div>
              <h1 className="reveal reveal-delay-1">
                ایده‌ها را به
                <br />
                <span className="highlight">تجربه دیجیتال</span>
                <br />
                تبدیل می‌کنم.
              </h1>
              <p className="hero-description reveal reveal-delay-2">
                من محمد نعمتی‌زاده هستم؛ توسعه‌دهنده وب و نرم‌افزار. با React،
                TypeScript و Next.js تجربه‌های دیجیتال مدرن، سریع و مقیاس‌پذیر
                طراحی و پیاده‌سازی می‌کنم.
              </p>
              <div className="hero-actions reveal reveal-delay-2">
                <a href="#projects" className="btn btn-primary">
                  مشاهده نمونه‌کارها <span className="arrow">↗</span>
                </a>
                <a href="#contact" className="btn btn-outline">
                  ارتباط با من
                </a>
              </div>
              <div className="hero-bottom reveal reveal-delay-3">
                <span>
                  <i>✳</i>
                  <b>کدنویسی ساختاریافته</b>
                </span>
                <span>
                  <i>✳</i>
                  <b>تجربه کاربری</b>
                </span>
                <span>
                  <i>✳</i>
                  <b>عملکرد و مقیاس‌پذیری</b>
                </span>
              </div>
            </div>
            <div className="scene-wrap">
              <div className="scene-halo" />
              <div className="scene-ring" />
              <div className="scene-orbit" />
              <Scene />
              <div className="floating-label one">
                <span>✳</span> REACT / TYPESCRIPT
              </div>
              <div className="floating-label two">
                <span>↗</span> NEXT.JS DEVELOPMENT
              </div>
              <div className="scene-caption">
                CREATIVE TECHNOLOGY <span>/ 01</span>
              </div>
            </div>
          </div>
        </section>

        <section className="brands" id="brands">
          <div className="container">
            <div className="brands-heading reveal">
              <span className="eyebrow">COLLABORATIONS</span>

              <h2 className="section-title">
                همکاری با <span className="lime">برندها</span>
              </h2>

              <p className="section-description">
                تجربه همکاری و ارتباط با مجموعه‌های مختلف
              </p>
            </div>
          </div>

          <div className="brand-window">
            <div className="brand-track">
              {[0, 1].map((copy) => (
                <div className="brand-set" key={copy}>
                  {brands.map((brand, i) => (
                    <div className="brand-item" key={`${copy}-${i}`}>
                      <Image
                        src={asset(brand.logo)}
                        unoptimized
                        alt={brand.name}
                        width={180}
                        height={90}
                        className="brand-logo"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <span className="eyebrow">WHAT I DO</span>
                <h2 className="section-title">
                  راهکارهایی برای
                  <br />
                  <span className="lime">نیازهای دیجیتال</span>
                </h2>
              </div>
              <p className="section-description">
                از توسعه رابط کاربری تا ساخت سرویس‌های هوشمند؛ تمرکز من ساخت
                راهکارهایی کاربردی، سریع و قابل نگهداری است.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service, i) => (
                <article
                  className={`service-card reveal ${
                    i ? `reveal-delay-${i}` : ""
                  }`}
                  key={service.n}
                >
                  <div className="service-top">
                    <span>{service.n}</span>
                    <span>↗</span>
                  </div>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section about" id="about">
          <div className="container about-grid">
            <div className="about-visual reveal">
              <div className="portrait">
                <Image
                  src={asset("/assets/image/profile.png")}
                  unoptimized
                  alt="محمد نعمتی‌زاده"
                  width={490}
                  height={640}
                  priority
                />
              </div>
            </div>
            <div className="about-copy reveal">
              <span className="eyebrow">A LITTLE ABOUT ME</span>
              <h2>
                ترکیب خلاقیت، منطق و <span className="lime">تکنولوژی</span>
              </h2>
              <p>
                من محمد نعمتی‌زاده هستم؛ توسعه‌دهنده وب و برنامه‌نویس پایتون. به
                طراحی و توسعه محصولات دیجیتال، معماری نرم‌افزار و فناوری‌های نو
                علاقه دارم.
              </p>
              <p>
                در پروژه‌ها، علاوه بر ظاهر حرفه‌ای، به ساختار کد، قابلیت توسعه،
                کارایی، دسترس‌پذیری و تجربه واقعی کاربران توجه می‌کنم.
              </p>
              <div className="about-tags">
                <span>React</span>
                <span>TypeScript</span>
                <span>Next.js</span>
                <span>Python</span>
                <span>UI / UX</span>
                <span>Problem Solving</span>
              </div>
            </div>
          </div>
        </section>
        <section className="skills" id="skills">
          <div className="container">
            <div className="skills-row">
              {skills.map((skill) => (
                <span className="skill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section className="section projects" id="projects">
          <div className="container">
            <div className="reveal">
              <span className="eyebrow">SELECTED WORK</span>
              <h2 className="section-title">
                چند نمونه از <span className="lime">کارهایم</span>
              </h2>
              <p className="section-description">
                منتخبی از تجربه‌های طراحی و توسعه وب و راهکارهای نرم‌افزاری.
              </p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card reveal" key={project.number}>
                  <div className="project-image">
                    <span className="project-number">
                      {project.number} / 04
                    </span>
                    <Image
                      src={asset(project.image)}
                      unoptimized
                      alt={project.title}
                      width={1000}
                      height={650}
                    />
                  </div>
                  <div className="project-content">
                    <span className="project-meta">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="contact" id="contact">
          <div className="container">
            <div className="contact-box reveal">
              <span className="eyebrow">LET’S WORK TOGETHER</span>
              <h2>
                برای ساختن یک چیز <span className="lime">خوب</span> آماده‌ای؟
              </h2>
              <p>
                اگر برای وب‌سایت، محصول دیجیتال یا یک راهکار مبتنی بر هوش مصنوعی
                ایده‌ای داری، خوشحال می‌شوم درباره همکاری صحبت کنیم.
              </p>
              <div className="contact-actions">
                <a
                  href="mailto:YOUR_EMAIL@example.com"
                  className="btn btn-primary"
                >
                  شروع گفتگو <span className="arrow">↗</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/mohammadnematizade/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="container footer-row">
          <a href="#home" className="brand">
            <span className="brand-mark">M.</span>
            <span className="brand-name">
              MOHAMMAD<small>DIGITAL EXPERIENCE</small>
            </span>
          </a>
          <p className="footer-copy">
            © {new Date().getFullYear()} Mohammad Nematizadeh — تمام حقوق محفوظ
            است.
          </p>
          <div className="socials">
            <a
              href="https://github.com/MohamadNematizadeh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              GH
            </a>
            <a
              href="https://www.linkedin.com/in/mohammadnematizade/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              IN
            </a>
            <a
              href="https://www.instagram.com/code_with_mohammad/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              IG
            </a>
          </div>
        </div>
      </footer>
      <button
        className={`back-top ${showTop ? "show" : ""}`}
        aria-label="بازگشت به بالا"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
}
