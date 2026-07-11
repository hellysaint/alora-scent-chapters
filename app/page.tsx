const scents = [
  {
    number: "01",
    name: "DAWN",
    mood: "Свет на коже",
    notes: "нероли · лист инжира · белый мускус",
    copy: "Чистое утро, открытое окно и ощущение, что всё только начинается.",
    color: "#d6c785",
  },
  {
    number: "02",
    name: "HEAT",
    mood: "Ближе, чем слова",
    notes: "чёрный чай · розовый перец · замша",
    copy: "Тёплый, тактильный и немного дерзкий. Остаётся там, где пульс.",
    color: "#c87e72",
  },
  {
    number: "03",
    name: "AFTER",
    mood: "Ночь ещё здесь",
    notes: "тёмная слива · кедр · янтарь",
    copy: "Сухая древесина, вечерний воздух и след, который хочется догнать.",
    color: "#9a6a45",
  },
];

const assetPath = (name: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${name}`;

export default function Home() {
  return (
    <main>
      <header className="nav">
        <a className="wordmark" href="#top" aria-label="ALORA — на главную">
          ALORA
        </a>
        <nav aria-label="Навигация по странице">
          <a href="#scents">Ароматы</a>
          <a href="#box">Бокс</a>
          <a href="#story">Манифест</a>
        </nav>
        <a className="nav-cta" href="#launch">Первый дроп</a>
      </header>

      <section className="hero" id="top">
        <img className="hero-image" src={assetPath("alora-hero.png")} alt="Открытый парфюмерный бокс ALORA с тремя флаконами" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow">Parfum · Discovery box · Kyiv</p>
          <h1>
            Три аромата.<br />
            <em>Одна история — ваша.</em>
          </h1>
          <p className="hero-lede">
            Парфюмерный гардероб из трёх состояний. Выбирайте аромат не по правилам — по тому, кем хочется быть сегодня.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#scents">Открыть коллекцию <span>↘</span></a>
            <span className="micro">3 × 10 мл · eau de parfum</span>
          </div>
        </div>
        <div className="edition-stamp" aria-hidden="true">
          <span>01</span>
          <span>FIRST<br />EDITION</span>
        </div>
        <a className="scroll-cue" href="#story">Листайте <span>↓</span></a>
      </section>

      <section className="manifesto" id="story">
        <p className="section-label">/ Манифест</p>
        <div className="manifesto-grid">
          <h2>Мы не ищем<br />«тот самый» аромат.</h2>
          <div className="manifesto-copy">
            <p className="lead">Потому что вы — не одна версия себя.</p>
            <p>ALORA превращает парфюм из большой покупки «на годы» в живой ритуал. Три главы, три настроения, три способа звучать — в одном боксе.</p>
          </div>
        </div>
        <div className="ticker" aria-label="Слоганы бренда">
          <div>WEAR THE MOMENT <i>✶</i> CHANGE THE CHAPTER <i>✶</i> WEAR THE MOMENT <i>✶</i> CHANGE THE CHAPTER <i>✶</i></div>
        </div>
      </section>

      <section className="scents" id="scents">
        <div className="section-head">
          <p className="section-label">/ Три главы</p>
          <p className="section-note">Носите соло или наслаивайте.<br />Здесь нет неправильного выбора.</p>
        </div>
        <div className="scent-grid">
          {scents.map((scent) => (
            <article className="scent-card" key={scent.number} style={{ "--scent": scent.color } as React.CSSProperties}>
              <div className="scent-top">
                <span>{scent.number}</span>
                <span>10 ML</span>
              </div>
              <div className="bottle" aria-hidden="true">
                <div className="cap" />
                <div className="glass"><span>{scent.number}</span></div>
              </div>
              <div className="scent-info">
                <p>{scent.mood}</p>
                <h3>{scent.name}</h3>
                <p className="notes">{scent.notes}</p>
                <p className="scent-description">{scent.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ritual">
        <div className="ritual-image-wrap">
          <img src={assetPath("alora-ritual.png")} alt="Ритуал выбора миниатюрного аромата ALORA утром" />
          <span className="photo-caption">ALORA / morning ritual / 09:17</span>
        </div>
        <div className="ritual-copy">
          <p className="section-label">/ Как носить</p>
          <h2>Аромат<br />меняется.<br /><em>Как и вы.</em></h2>
          <ol>
            <li><span>01</span><p><b>Начните с настроения.</b><br />Не разбирайте ноты — выберите импульс.</p></li>
            <li><span>02</span><p><b>Нанесите близко.</b><br />Запястья, ключицы, ткань — там, где аромат живёт с вами.</p></li>
            <li><span>03</span><p><b>Смешивайте главы.</b><br />Dawn + After для прохлады. Heat + Dawn для света.</p></li>
          </ol>
        </div>
      </section>

      <section className="box-section" id="box">
        <div className="box-copy">
          <p className="section-label">/ Объект желания</p>
          <h2>Бокс, который<br />не хочется прятать.</h2>
          <p className="box-lede">Книга с тремя ароматными главами. Тактильная бумага, слепое тиснение, никакого пластика внутри.</p>
          <dl>
            <div><dt>01</dt><dd><b>Формат</b><br />3 флакона × 10 мл<br />в защищённом ложементе</dd></div>
            <div><dt>02</dt><dd><b>Материалы</b><br />хлопковая бумага<br />и формованная пульпа</dd></div>
            <div><dt>03</dt><dd><b>Деталь</b><br />карта ароматов<br />и сценарии наслаивания</dd></div>
          </dl>
        </div>
        <div className="box-image-wrap">
          <img src={assetPath("alora-box.png")} alt="Конструкция подарочной упаковки ALORA с тремя ароматами" />
          <div className="box-badge"><span>A</span><small>SCENT<br />CHAPTERS</small></div>
        </div>
      </section>

      <section className="principles">
        <p className="section-label">/ Почему ALORA</p>
        <div className="principle-grid">
          <article><span>✶</span><h3>Свобода выбора</h3><p>Не один «фирменный» запах, а парфюмерный гардероб под реальную жизнь.</p></article>
          <article><span>◌</span><h3>Малый формат</h3><p>10 мл достаточно, чтобы прожить историю — и захотеть следующую.</p></article>
          <article><span>↗</span><h3>Продуманный объект</h3><p>Бокс создан для подарка, хранения и удовольствия от самого ритуала.</p></article>
        </div>
      </section>

      <section className="launch" id="launch">
        <div>
          <p className="eyebrow">First drop · limited edition</p>
          <h2>Какая ваша<br />следующая глава?</h2>
        </div>
        <div className="launch-side">
          <p>Первый дроп ALORA — скоро.<br />Три аромата, один discovery box.</p>
          <a className="button button-light" href="#top">Познакомиться с ALORA <span>↑</span></a>
          <small>Контакты для предзаказа будут добавлены к запуску.</small>
        </div>
      </section>

      <footer>
        <div className="footer-mark">ALORA</div>
        <div className="footer-row">
          <p>SCENT CHAPTERS<br />KYIV · 2026</p>
          <p>Wear the moment.<br />Change the chapter.</p>
          <a href="#top">Наверх ↑</a>
        </div>
      </footer>
    </main>
  );
}
