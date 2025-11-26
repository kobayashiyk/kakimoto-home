export const Gallery = () => {
  // We need to inject the script for the slider logic since this is a simple JS setup
  // In a React app, this would be state. Here we'll use a data attribute and global event listener or IIFE.

  setTimeout(() => {
    const track = document.querySelector('.gallery-track');
    const items = document.querySelectorAll('.gallery-item');
    const nextBtn = document.querySelector('.gallery-next');
    const prevBtn = document.querySelector('.gallery-prev');
    const currentNum = document.querySelector('.current-num');
    const totalNum = document.querySelector('.total-num');

    if (!track || !items.length) return;

    let currentIndex = 0;
    const totalItems = items.length;

    // Update total count
    if (totalNum) totalNum.textContent = String(totalItems).padStart(2, '0');

    const updateSlider = () => {
      // Move track
      const itemWidth = items[0].offsetWidth;
      const gap = 32; // 2rem
      const moveAmount = (itemWidth + gap) * currentIndex;
      track.style.transform = `translateX(-${moveAmount}px)`;

      // Update active class
      items.forEach((item, index) => {
        if (index === currentIndex) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });

      // Update number
      if (currentNum) currentNum.textContent = String(currentIndex + 1).padStart(2, '0');

      // Update buttons
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === totalItems - 1;
      prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
      nextBtn.style.opacity = currentIndex === totalItems - 1 ? '0.3' : '1';
    };

    nextBtn.addEventListener('click', () => {
      if (currentIndex < totalItems - 1) {
        currentIndex++;
        updateSlider();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    });

    // Initialize
    updateSlider();
  }, 100);

  return `
    <section id="gallery" class="section gallery">
      <div class="container">
        <div class="gallery-header fade-in">
          <h2 class="section-title display-2">GALLERY</h2>
          <div class="gallery-controls">
            <div class="gallery-counter">
              <span class="current-num display-2">01</span>
              <span class="divider">/</span>
              <span class="total-num">04</span>
            </div>
            <div class="gallery-nav">
              <button class="gallery-prev" aria-label="Previous project">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
              </button>
              <button class="gallery-next" aria-label="Next project">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        <div class="gallery-viewport">
          <div class="gallery-track">
            <div class="gallery-item">
              <div class="gallery-image-wrapper">
                <div class="gallery-image" style="background-image: url('/施工事例/新築-pixta_7825206_M.jpg');"></div>
              </div>
              <div class="gallery-info fade-in">
                <h3>NEW CONSTRUCTION</h3>
                <p class="text-jp">新築注文住宅</p>
              </div>
            </div>
            <div class="gallery-item">
              <div class="gallery-image-wrapper">
                <div class="gallery-image" style="background-image: url('/施工事例/キッチン-pixta_4124418_M.jpg');"></div>
              </div>
              <div class="gallery-info fade-in">
                <h3>KITCHEN RENOVATION</h3>
                <p class="text-jp">キッチンリノベーション</p>
              </div>
            </div>
            <div class="gallery-item">
              <div class="gallery-image-wrapper">
                <div class="gallery-image" style="background-image: url('/施工事例/外壁塗装4.jpg');"></div>
              </div>
              <div class="gallery-info fade-in">
                <h3>EXTERIOR MAINTENANCE</h3>
                <p class="text-jp">外壁塗装</p>
              </div>
            </div>
            <div class="gallery-item">
              <div class="gallery-image-wrapper">
                <div class="gallery-image" style="background-image: url('/施工事例/腰窓1.jpg');"></div>
              </div>
              <div class="gallery-info fade-in">
                <h3>INTERIOR DETAIL</h3>
                <p class="text-jp">内装デザイン</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <style>
      .gallery {
        padding: var(--spacing-xl) 0;
        background-color: var(--color-bg-white);
        overflow: hidden;
      }

      .gallery-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        margin-bottom: var(--spacing-lg);
        border-bottom: 1px solid var(--color-border);
        padding-bottom: 2.5rem;
      }
      
      .gallery-header .section-title {
        margin-bottom: 0;
        text-align: left;
      }

      .gallery-controls {
        display: flex;
        align-items: center;
        gap: 4rem;
      }

      .gallery-counter {
        font-family: var(--font-sans);
        display: flex;
        align-items: baseline;
        gap: 0.75rem;
      }

      .gallery-counter .current-num {
        color: var(--color-text-primary);
        line-height: 1;
        font-weight: 300;
      }

      .gallery-counter .divider,
      .gallery-counter .total-num {
        color: var(--color-text-secondary);
        font-size: 1.2rem;
        font-weight: 300;
      }

      .gallery-nav {
        display: flex;
        gap: 1rem;
      }

      .gallery-nav button {
        background: var(--color-bg-white);
        border: 1px solid var(--color-border);
        color: var(--color-text-primary);
        width: 56px;
        height: 56px;
        border-radius: 50%;
        cursor: pointer;
        transition: all 0.4s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
      }

      .gallery-nav button:hover:not(:disabled) {
        background-color: var(--color-text-primary);
        color: var(--color-bg-white);
        border-color: var(--color-text-primary);
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      }

      .gallery-nav button:disabled {
        opacity: 0.2;
        cursor: not-allowed;
      }

      .gallery-viewport {
        overflow: hidden;
        margin-right: -15%;
      }

      .gallery-track {
        display: flex;
        gap: 3rem;
        transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .gallery-item {
        flex: 0 0 700px;
        opacity: 0.3;
        transition: opacity 0.8s ease, transform 0.8s ease;
        transform: scale(0.95);
      }

      .gallery-item.active {
        opacity: 1;
        transform: scale(1);
      }

      .gallery-image-wrapper {
        width: 100%;
        height: 500px;
        overflow: hidden;
        margin-bottom: 2.5rem;
        border-radius: 2px;
        box-shadow: 
          0 4px 12px rgba(0, 0, 0, 0.05),
          0 8px 24px rgba(0, 0, 0, 0.04);
      }

      .gallery-image {
        width: 100%;
        height: 100%;
        background-size: cover;
        background-position: center;
        transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .gallery-item.active:hover .gallery-image {
        transform: scale(1.03);
      }

      .gallery-info h3 {
        font-size: 1.2rem;
        margin-bottom: 0.75rem;
        font-weight: 400;
        letter-spacing: 0.1em;
      }

      .gallery-info p {
        color: var(--color-text-secondary);
        font-size: 0.95rem;
        line-height: 1.8;
      }

      @media (max-width: 768px) {
        .gallery-header {
          flex-direction: column;
          align-items: flex-start;
          gap: 2rem;
          padding-bottom: 2rem;
        }
        
        .gallery-controls {
          width: 100%;
          justify-content: space-between;
          gap: 2rem;
        }

        .gallery-nav button {
          width: 48px;
          height: 48px;
        }

        .gallery-viewport {
          margin-right: -10%;
        }

        .gallery-item {
          flex: 0 0 85vw;
        }
        
        .gallery-image-wrapper {
          height: 350px;
        }
      }
    </style>
  `;
}
