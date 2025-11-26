export const Hero = () => {
  return `
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="container hero-content">
        <p class="hero-tag fade-up delay-100">SINCE 1965 YOKOHAMA</p>
        <h1 class="hero-title display-1 gradient-text fade-up delay-200">
          Crafting Comfort<br>for Better Living
        </h1>
        <a href="#contact" class="btn btn-primary hero-cta fade-up delay-300 glow-on-hover">お問い合わせ・ご相談</a>
        <p class="hero-subtitle text-jp fade-up delay-400">
          住まいと快適のプロフェッショナル
        </p>
      </div>

    </section>
    <style>
      .hero {
        position: relative;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center; /* Center horizontally */
        padding-top: 80px;
        overflow: hidden;
        background-image: url('/hero-bg-stylish.png');
        background-size: cover;
        background-position: center;
        background-attachment: fixed; /* Parallax effect */
      }

      .hero-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(
          to bottom,
          rgba(250, 250, 250, 0.4),
          rgba(250, 250, 250, 0.7)
        );
        z-index: 0;
      }

      .hero-content {
        position: relative;
        z-index: 1;
        width: 100%;
        text-align: center; /* Center text */
      }

      .hero-tag {
        font-family: var(--font-sans);
        font-size: 0.9rem;
        letter-spacing: 0.3em;
        color: var(--color-text-primary);
        margin-bottom: 1rem;
        font-weight: 500;
      }

      .hero-title {
        margin-bottom: 2rem;
        color: var(--color-text-primary);
        text-shadow: none;
        font-weight: 300;
        font-size: clamp(2.5rem, 6vw, 5rem); /* Reduced font size */
        line-height: 1.2; /* Improved line height */
      }

      .hero-cta {
        margin-top: 2rem;
        font-size: 1rem;
        padding: 1.2rem 3rem;
        letter-spacing: 0.1em;
        background-color: var(--color-accent);
        border-color: var(--color-accent);
        box-shadow: 0 4px 12px rgba(184, 153, 104, 0.2);
      }

      .hero-cta:hover {
        background-color: var(--color-accent-hover);
        border-color: var(--color-accent-hover);
      }

      .hero-subtitle {
        font-size: 1.2rem;
        letter-spacing: 0.2em;
        color: var(--color-text-primary);
        opacity: 0.8;
        font-weight: 400;
        margin-top: 3rem;
      }



      @media (max-width: 768px) {
        .hero-title {
          font-size: 3rem; /* Smaller font on mobile */
          margin-bottom: 1.5rem;
        }

        .hero-tag {
          font-size: 0.8rem;
          letter-spacing: 0.2em;
        }

        .hero-subtitle {
          font-size: 1rem;
          margin-top: 2rem;
        }

        .hero-cta {
          padding: 1rem 2rem;
          font-size: 0.9rem;
        }
      }
    </style>
  `;
}
