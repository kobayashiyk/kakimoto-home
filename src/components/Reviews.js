export const Reviews = () => {
  const reviews = [
    {
      title: "『満足のいく仕上がり』が良かった",
      age: "50代",
      gender: "男性",
      location: "東京都町田市",
      category: "外構・エクステリア",
      content: "見積もりのための立ち会いから、領収書の手渡まで、きめ細かく来訪いただき、当方予算に対するご提案いただいた内容が、塀の現状と当方要望（大谷石の腐食状況と大谷石の質感を極力生かしたい）をご勘案いただいたご提案であり、完成時の職人様のプライドと腕の良さを彷彿させる仕上がりには圧巻でした。"
    },
    {
      title: "『プロとしての的確なアドバイス』が良かった",
      age: "60代",
      gender: "男性",
      location: "神奈川県横浜市",
      category: "浴室・バス",
      content: "無理なスケジュールのお願いをしたにも関わらず、［水漏れでお困りでしょう］と素早く対応して下さりました。こまめな連絡も下さり、本当に助かりました。対処の早さと原因究明のプロ意識には驚きました。"
    },
    {
      title: "『満足のいく仕上がり』が良かった",
      age: "70代",
      gender: "女性",
      location: "東京都町田市",
      category: "勝手口ドア交換",
      content: "棟梁の熟練した技術と真摯な仕事振り、加えて熱心な営業（コーディネーター）の方のお蔭で、施工は大満足の仕上がりでした。機会があれば、また、同社にお願いしたいと思います。"
    },
    {
      title: "『納得の価格』が良かった",
      age: "80代",
      gender: "女性",
      location: "神奈川県横浜市",
      category: "廊下張り替え",
      content: "築43年家屋の廊下の張り替え工事でしたが、見事な仕上がりで大変満足しております。大工さんはとても腕の良い方で古い家のやりにくい個所が沢山あったのですが綺麗に均一にして見違える仕上がりで心から感謝しております。"
    },
    {
      title: "『満足のいく仕上がり』が良かった",
      age: "60代",
      gender: "男性",
      location: "神奈川県横浜市",
      category: "屋根・廊下",
      content: "工期は少しかかりましたが、丁寧な作業で大変満足の仕上がりです。またご相談することがありましたら、その際はよろしくお願い致します。"
    },
    {
      title: "『満足のいく仕上がり』が良かった",
      age: "50代",
      gender: "男性",
      location: "神奈川県川崎市",
      category: "外構・エクステリア",
      content: "細かい指示なくとも安心して任せられる業者さんです。外構工事でも養生から隣家への配慮も行き届き仕上がりも丁寧です。次回も機会があればお願いしたいと思います。"
    }
  ];

  return `
    <section id="reviews" class="reviews-section">
      <div class="container">
        <h2 class="section-title fade-up">お客様の声</h2>
        <p class="section-subtitle fade-up">VOICE</p>
        
        <div class="reviews-grid">
          ${reviews.map((review, index) => `
            <div class="review-card fade-up" style="animation-delay: ${index * 0.1}s">
              <div class="review-header">
                <div class="review-meta">
                  <span class="review-badge">${review.category}</span>
                  <span class="review-demographics">${review.location} ${review.age}/${review.gender}</span>
                </div>
                <h3 class="review-title">${review.title}</h3>
              </div>
              <p class="review-content">${review.content}</p>
              <div class="review-stars">★★★★★</div>
            </div>
          `).join('')}
        </div>
        
        <div class="reviews-footer fade-up">
          <p>ホームプロでの評価平均 4.8/5.0 (2024年現在)</p>
          <a href="https://www.homepro.jp/kaisha/325246/" target="_blank" rel="noopener noreferrer" class="btn btn-outline">もっと見る (ホームプロへ)</a>
        </div>
      </div>
    </section>
  `;
};
