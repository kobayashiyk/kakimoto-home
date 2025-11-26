export const Services = () => {
  return `
    <section id="services" class="section services">
      <div class="container">
        <h2 class="section-title display-2">SERVICES</h2>
        
        <div class="services-grid">
          
          <!-- Reform -->
          <div class="service-card fade-up">
            <div class="service-image-wrapper">
              <img src="/service-renovation.png" alt="Reform" />
            </div>
            <div class="service-content">
              <h3 class="service-title">リフォーム</h3>
              <ul class="service-items text-jp">
                <li>キッチン</li>
                <li>バスルーム</li>
                <li>トイレ</li>
                <li>内装・外装</li>
                <li>店舗</li>
              </ul>
              <p class="service-desc text-jp">
                鍵の交換といった小規模な工事から、中古住宅のフルリノベーションまで、リフォームのことなら何でもお任せください。<br>
                地域に密着した工務店として、迅速で柔軟な対応を心がけ、自社大工や熟練の職人が責任を持って丁寧施工いたします。<br>
                快適で安心できる住まいづくりを、しっかりとサポートいたします。
              </p>
            </div>
          </div>

          <!-- Exterior -->
          <div class="service-card fade-up delay-200">
            <div class="service-image-wrapper">
              <img src="/service-exterior.png" alt="Exterior" />
            </div>
            <div class="service-content">
              <h3 class="service-title">外構エクステリア</h3>
              <ul class="service-items text-jp">
                <li>ウッドデッキ</li>
                <li>カーポート</li>
                <li>テラス</li>
                <li>エントランス</li>
                <li>塗装</li>
                <li>外構・その他</li>
              </ul>
              <p class="service-desc text-jp">
                住宅や外構エクステリアの分野で、長年経験を積んだ一級建築施工管理技士が、豊富な知識を活かして、お住まいとのバランスを考慮した最適なプランをご提案します。<br>
                外構一筋40年のベテランをはじめとする精鋭スタッフが、駐車場・門扉・アプローチ・ウッドデッキ・バルコニーなどを、確かな技術で丁寧に施工いたします。
              </p>
            </div>
          </div>

          <!-- New Construction -->
          <div class="service-card fade-up delay-400">
            <div class="service-image-wrapper">
              <img src="/service-consulting.png" alt="New Construction" />
            </div>
            <div class="service-content">
              <h3 class="service-title">新築・建替え</h3>
              <ul class="service-items text-jp">
                <li>戸建て住宅</li>
                <li>店舗</li>
                <li>事務所</li>
                <li>軽量鉄骨</li>
              </ul>
              <p class="service-desc text-jp">
                お客様のイメージを大切に、じっくりと造り上げる注文住宅から、工期が短い鉄骨造まで、総合建築一筋50年の「柿本ホーム」が、豊富な経験と確かな技術で理想の住まいづくりをお手伝いいたします。<br>
                長年の経験で培ったノウハウを活かした緻密な設計と、熟練職人による丁寧な施工で、お客様のご要望にしっかりとお応えします。
              </p>
            </div>
          </div>

        </div>
        
        <div class="services-cta fade-in" style="text-align: center; margin-top: 4rem;">
          <a href="#contact" class="btn btn-primary">まずは無料相談する</a>
        </div>
      </div>
    </section>
    <style>
      .services {
        padding: var(--spacing-xl) 0;
        background-color: var(--color-bg-secondary);
      }

      .services-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 2rem;
      }

      .service-card {
        background-color: var(--color-bg-white);
        display: flex;
        flex-direction: column;
        height: 100%;
        padding: 2rem;
        border: 1px solid var(--color-border);
        transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
        box-shadow: 
          0 2px 8px rgba(0, 0, 0, 0.03),
          0 4px 16px rgba(0, 0, 0, 0.02);
      }

      .service-image-wrapper {
        width: calc(100% + 4rem);
        height: 250px;
        overflow: hidden;
        margin: -2rem -2rem 2rem -2rem;
        flex-shrink: 0;
      }

      .service-image-wrapper img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      .service-card:hover {
        transform: translateY(-4px);
        box-shadow: 
          0 8px 20px rgba(0, 0, 0, 0.05),
          0 16px 40px rgba(0, 0, 0, 0.04);
        border-color: var(--color-accent);
      }

      .service-card:hover .service-image-wrapper img {
        transform: scale(1.05);
      }

      .service-content {
        text-align: center;
        display: flex;
        flex-direction: column;
        flex-grow: 1; /* Allow content to fill space */
      }

      .service-title {
        font-family: var(--font-serif); /* Use Serif for premium Japanese look */
        font-size: 1.4rem;
        margin-bottom: 1.5rem;
        font-weight: 500;
        letter-spacing: 0.1em;
        height: 3em; /* Fixed height to ensure perfect alignment */
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1.4;
      }

      .service-items {
        list-style: none;
        padding: 0;
        margin-bottom: 2rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        min-height: 180px; /* Align lists - adjusted based on content */
        justify-content: flex-start;
      }

      .service-items li {
        font-size: 0.95rem;
        color: var(--color-text-primary);
      }

      .service-desc {
        font-size: 0.9rem;
        color: var(--color-text-secondary);
        line-height: 1.8;
        text-align: left;
        margin-top: auto; /* Push description to bottom if needed, or just let it flow */
      }

      @media (max-width: 900px) {
        .services-grid {
          grid-template-columns: 1fr;
          gap: 4rem;
        }

        .service-image-wrapper {
          height: 300px;
        }
        
        .service-items {
          min-height: auto;
          align-items: center;
        }
        
        .service-desc {
          text-align: left;
        }
      }
    </style>
  `;
}
