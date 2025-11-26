export const Header = () => {
  return `
    <header class="header">
      <div class="container header-container">
        <a href="#" class="logo">
          <img src="/rogo/kakimotorogo-new.png" alt="KAKIMOTO HOME" />
        </a>
        <button class="mobile-menu-toggle" aria-label="Toggle menu">
          <span></span>
          <span></span>
        </button>
        <nav class="nav">
          <ul class="nav-list">
            <li><a href="#philosophy" class="nav-link">PHILOSOPHY</a></li>
            <li><a href="#services" class="nav-link">SERVICES</a></li>
            <li><a href="#gallery" class="nav-link">GALLERY</a></li>
            <li><a href="#company" class="nav-link">COMPANY</a></li>
            <li><a href="#contact" class="nav-link nav-btn">CONTACT</a></li>
          </ul>
        </nav>
      </div>
    </header>
    <style>
      .header {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 1000;
        padding: 2rem 0;
        transition: all 0.4s ease;
      }

      .header.scrolled {
        background: rgba(250, 250, 250, 0.8);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        padding: 1rem 0;
        border-bottom: 1px solid rgba(198, 168, 124, 0.1);
        box-shadow: 
          0 4px 12px rgba(0, 0, 0, 0.03),
          0 8px 24px rgba(0, 0, 0, 0.02),
          0 0 0 1px rgba(198, 168, 124, 0.05);
      }

      .header-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .logo img {
        height: 50px;
        width: auto;
        display: block;
        transition: 0.3s;
      }
      
      .header.scrolled .logo img {
        height: 45px;
      }

      .nav-list {
        display: flex;
        gap: 4rem;
      }

      .nav-link {
        font-size: 0.75rem;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        position: relative;
        opacity: 0.7;
        font-weight: 500;
      }

      .nav-link:hover {
        opacity: 1;
        color: var(--color-text-primary);
      }

      .nav-link::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 0;
        width: 0;
        height: 1px;
        background-color: var(--color-text-primary);
        transition: width 0.3s ease;
      }

      .nav-link:hover::after {
        width: 100%;
      }

      .nav-btn {
        background-color: var(--color-text-primary);
        color: var(--color-bg-dark) !important;
        padding: 0.8rem 1.5rem;
        border-radius: 2px;
        transition: all 0.3s ease;
      }

      .nav-btn:hover {
        background-color: var(--color-accent);
        opacity: 1;
      }

      .nav-btn::after {
        display: none;
      }

      .mobile-menu-toggle {
        display: none;
        background: none;
        border: none;
        cursor: pointer;
        flex-direction: column;
        gap: 6px;
        z-index: 1001;
      }

      .mobile-menu-toggle span {
        display: block;
        width: 30px;
        }

        .mobile-menu-toggle.active span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }
        .mobile-menu-toggle.active span:nth-child(2) {
          transform: rotate(-45deg) translate(5px, -5px);
        }
      @media (max-width: 768px) {
        .mobile-menu-toggle {
          display: flex;
        }

        .nav {
          position: fixed;
          top: 0;
          right: -100%;
          width: 100%;
          height: 100vh;
          background-color: var(--color-bg-dark);
          display: flex;
          justify-content: center;
          align-items: center;
          transition: right 0.4s ease;
          z-index: 1000; /* Behind toggle button */
        }

        .nav.active {
          right: 0;
        }

        .nav-list {
          flex-direction: column;
          align-items: center;
          gap: 2.5rem;
        }

        .nav-link {
          font-size: 1.2rem;
        }
      }
    </style>
  `;
}
