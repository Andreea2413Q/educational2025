import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | evidențieri = alb / auriu (#EE3D22) | fundal = #0f0a1f
// Responsive: telefon (implicit) < tabletă (md:) < desktop (lg:)

// ---------- SEO ----------
const siteUrl = 'https://colview.netlify.app';
const pageUrl = `${siteUrl}/teorie/design`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Culorile în design: grafic, web și artă digitală',
      description:
        'Cum aplici teoria culorilor în design grafic, web design și artă digitală: exemple din branduri cunoscute, principii practice și tendințe pe ecrane noi.',
      inLanguage: 'ro',
      mainEntityOfPage: pageUrl,
      about: ['culori în design', 'design grafic', 'web design', 'artă digitală', 'paletă de culori'],
      isPartOf: { '@type': 'WebSite', name: 'ColView', url: `${siteUrl}/` },
      publisher: { '@type': 'Organization', name: 'ColView' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ColView', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Teorie', item: `${siteUrl}/teorie` },
        { '@type': 'ListItem', position: 3, name: 'Culorile în design' },
      ],
    },
  ],
};

// ---------- Date ----------
const designAreas = [
  {
    id: 'grafic',
    name: 'Design Grafic',
    description: 'În logo-uri, afișe și ambalaje, culoarea ajută un produs să fie observat și recunoscut.',
    principles: [
      ['Contrast', 'Un afiș se citește de la distanță doar dacă textul e mult mai închis sau mai deschis decât fundalul.'],
      ['Paletă restrânsă', 'Două sau trei culori principale sunt de obicei suficiente și se țin minte mai ușor.'],
      ['Ierarhie prin culoare', 'Cea mai puternică culoare merge pe elementul care trebuie văzut primul.'],
    ],
    examples: [
      { name: "McDonald's", colors: ['#FFC72C', '#DA020E'], effect: 'Vizibil și energic', text: 'Galbenul și roșul se observă ușor de la distanță.' },
      { name: 'IBM', colors: ['#1F70C1', '#000000'], effect: 'Încredere și profesionalism', text: 'Albastrul este asociat cu seriozitatea și competența.' },
      { name: 'Spotify', colors: ['#1DB954', '#191414'], effect: 'Proaspăt și modern', text: 'Verdele aprins iese puternic în evidență pe fundalul aproape negru.' },
      { name: 'Coca-Cola', colors: ['#F40009', '#FFFFFF'], effect: 'Energie și recunoaștere', text: 'Roșu și alb, folosite constant, fac marca ușor de recunoscut.' },
    ],
  },
  {
    id: 'web',
    name: 'Design Web',
    description: 'Pe site-uri și în aplicații, culoarea îl ajută pe utilizator să se orienteze, arătându-i ce informații sunt mai importante, ce elemente se pot apăsa și ce s-a întâmplat după o acțiune, mai ales atunci când aceeași culoare are mereu același rol.',
    principles: [
      ['Text lizibil', 'Textul obișnuit trebuie să se deosebească bine de fundal: WCAG (Ghidul pentru accesibilitatea conținutului web), un set de reguli care ajută cât mai mulți oameni să folosească site-urile, cere un contrast de cel puțin 4.5:1.'],
      ['Temă întunecată', 'Un gri foarte închis și culori mai puțin saturate obosesc de obicei mai puțin decât negrul cu tonuri aprinse.'],
      ['Culori cu rol', 'Verdele anunță că o acțiune a reușit, iar roșul că a apărut o eroare, dar culoarea nu este suficientă, de aceea un mesaj scurt și clar trebuie să spună ce s-a întâmplat și, la nevoie, ce are utilizatorul de făcut.'],
    ],
    examples: [
      { name: 'Airbnb', colors: ['#FF5A5F', '#00A699'], effect: 'Prietenos și primitor', text: 'Un coral cald, echilibrat de un turcoaz liniștit.' },
      { name: 'Booking.com', colors: ['#003580', '#FEBA02'], effect: 'Încredere și claritate', text: 'Albastrul închis oferă un fundal serios, iar galbenul scoate în evidență detaliile importante.' },
      { name: 'Netflix', colors: ['#E50914', '#000000'], effect: 'Dramatic, de cinema', text: 'Fundalul negru lasă imaginile și accentul roșu în prim-plan.' },
      { name: 'Duolingo', colors: ['#58CC02', '#1CB0F6'], effect: 'Vesel și încurajator', text: 'Culorile vii susțin atmosfera de joc a învățării.' },
    ],
  },
  {
    id: 'arta-digitala',
    name: 'Artă Digitală',
    description: 'Arta digitală este arta creată cu ajutorul unui calculator, al unei tablete sau chiar al unui telefon. Artistul folosește un creion digital, un mouse sau degetul și programe de desen în loc de pensule și vopsele, dar are nevoie de aceleași cunoștințe despre formă, lumină, compoziție și culoare. Ea cuprinde ilustrații pentru cărți și reviste, personaje și decoruri pentru jocuri și filme, animații, grafică 3D și picturi digitale. Un avantaj este că artistul poate lucra pe straturi separate, poate reveni asupra unei greșeli și poate încerca rapid mai multe palete.',
    principles: [
      ['Temperatura culorii', 'Culorile calde par să se apropie, cele reci par să se retragă.'],
      ['Perspectiva atmosferică', 'În depărtare, culorile devin mai pale, mai puțin contrastante și adesea mai albăstrui.'],
      ['Culori complementare', 'Un accent portocaliu pe un fundal albastru atrage imediat privirea.'],
      ['Valoare înainte de nuanță', 'Verifică imaginea în alb-negru: formele trebuie să se distingă și fără culoare.'],
    ],
    examples: [
      { name: 'Scenă de apus', colors: ['#FF6B35', '#F7931E'], effect: 'Căldură și romantism', text: 'Portocaliul imită lumina de seară.' },
      { name: 'Câmp de lavandă', colors: ['#6A4C93', '#B8A1D9'], effect: 'Calm și visare', text: 'Nuanțele apropiate de violet dau o atmosferă liniștită și unitară.' },
      { name: 'Magia pădurii', colors: ['#228B22', '#32CD32'], effect: 'Natură și liniște', text: 'Mai multe nuanțe de verde creează straturi de vegetație.' },
      { name: 'Auroră boreală', colors: ['#0B1D3A', '#3DDC97'], effect: 'Magie și uimire', text: 'Verdele luminos strălucește pe cerul albastru închis.' },
    ],
  },
];

const grid3 = 'grid grid-cols-1 divide-y divide-white/40 md:grid-cols-3 md:divide-x md:divide-y-0';

// NOTĂ: practicalTips nu este afișat nicăieri pe pagină. Dacă vrei să apară, trebuie adăugată o secțiune care îl folosește.
const practicalTips = [
  {
    title: 'Regula 60-30-10',
    text: 'Un punct de plecare, nu o lege: 60% culoare de bază, 30% secundară, 10% accent.',
    visual: (
      <div className="flex h-12 overflow-hidden rounded-lg border border-white/30 text-center font-semibold leading-[3rem]">
        <div className="flex-[6] bg-gray-100 text-gray-600">60%</div>
        <div className="flex-[3] bg-gray-400 text-white">30%</div>
        <div className="flex-[1] bg-blue-500 text-white">10%</div>
      </div>
    ),
  },
  {
    title: 'Contrast accesibil',
    text: 'Minim 4.5:1 pentru text normal și 3:1 pentru titluri mari (WCAG 2.1).',
    visual: (
      <div className="grid grid-cols-2 gap-4 text-center font-bold">
        <div className="rounded-lg bg-white p-3 text-gray-800">Bun</div>
        <div className="rounded-lg bg-gray-200 p-3 text-gray-400">Slab</div>
      </div>
    ),
  },
  {
    title: 'Culoare în context',
    text: 'Același roșu poate însemna reducere, eroare sau sărbătoare. Textul și locul în care apare îi dau sensul.',
    visual: (
      <div className="flex flex-wrap gap-3 text-sm font-semibold text-white">
        <span className="rounded-lg bg-green-700 px-4 py-2">Adaugă în coș</span>
        <span className="rounded-lg bg-red-600 px-4 py-2">Ofertă limitată!</span>
      </div>
    ),
  },
  {
    title: 'Nu doar culoare',
    text: 'Aproximativ 8% dintre bărbații de origine europeană au daltonism roșu-verde, deci adaugă text sau iconițe.',
    visual: (
      <div className="space-y-2 text-sm font-semibold">
        <p className="text-green-400">✓ Salvat cu succes</p>
        <p className="text-red-400">✕ Parola este prea scurtă</p>
      </div>
    ),
  },
];

const trends = [
  {
    title: 'Culoarea pe ecrane noi',
    items: [
      ['Gamă largă (Display P3)', 'sRGB este setul standard de culori folosit de multă vreme de ecrane și de web. Display P3 este un set mai larg, cu care ecranele compatibile pot arăta nuanțe mai intense, mai ales de roșu și verde.'],
      ['OLED', 'OLED este un tip de ecran în care fiecare pixel, adică fiecare punct din imagine, își produce propria lumină. Pentru negru, pixelul se stinge, de aceea negrul pare foarte adânc.'],
      ['HDR', 'HDR (High Dynamic Range, „gamă dinamică ridicată") înseamnă o diferență mai mare între zonele întunecate și cele luminoase, așa că se văd mai multe detalii, de exemplu într-un apus.'],
      ['Realitate virtuală', 'Realitatea virtuală (VR) te pune într-o lume creată pe calculator, pe care o privești printr-o cască specială. Culorile foarte aprinse pe suprafețe mari pot obosi ochii.'],
    ],
  },
  {
    title: 'Culoarea și utilizatorul',
    items: [
      ['Temă deschisă sau închisă', 'Tema este aspectul general al aplicației: fundal deschis cu text închis sau invers. Multe aplicații te lasă să alegi.'],
      ['Culoare de accent la alegere', 'Culoarea de accent scoate în evidență butoanele și elementele selectate. Unele telefoane și calculatoare te lasă să o schimbi.'],
      ['Lumină de seară', 'Modul de noapte face culorile ecranului mai calde, spre portocaliu, și reduce lumina albastră.'],
      ['Contrast ridicat', 'Este o setare care face diferența dintre text și fundal mult mai puternică. Îi ajută mai ales pe cei cu vedere slabă.'],
    ],
  },
];

// ---------- Componente (aceleași ca la pagina de psihologie) ----------
const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

// 1 coloană (telefon), 2 (sm), 3 (lg), 4 (xl)
const grid = 'grid grid-cols-1 gap-x-0 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
const grid2 = 'grid grid-cols-1 gap-x-0 gap-y-6 sm:grid-cols-2';

// Cu prop-ul `to` se randează ca link real (<a href>), pe care Google îl poate urmări.
// Fără `to` rămâne <button> (pentru acțiuni, nu pentru navigare).
const Btn = ({ to, onClick, variant = 'outline', children }) => {
  const styles = {
    outline: 'rounded-lg border border-[#22d3ee]/60 px-3 py-1.5 text-[#22d3ee] md:px-4 md:py-2',
    solid: 'rounded-xl bg-[#EE3D22] px-4 py-2 text-white shadow-lg md:px-6 md:py-3',
  };
  const cls = `inline-block text-sm font-semibold md:text-base ${styles[variant]} ${focus}`;

  if (to) {
    return (
      <Link to={to} onClick={() => window.scrollTo(0, 0)} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button onClick={onClick} className={cls}>
      {children}
    </button>
  );
};

const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mb-16 md:mb-24 lg:mb-32">
    <div className="mx-auto my-[4%]">
      <h2 className="mb-4 text-base font-bold text-[#EE22D3] md:text-xl lg:mb-6 lg:text-2xl">{title}</h2>
      {intro && <p className="text-sm leading-relaxed text-white md:text-base lg:text-xl">{intro}</p>}
    </div>
    {children}
  </section>
);

const Callout = ({ title, children }) => (
  <div className="mx-auto mt-12 border border-white/40 p-6 md:mt-16 md:p-10 lg:mt-20 lg:p-12">
    <h3 className="mb-4 text-lg font-semibold text-[#22d3ee] md:text-xl lg:mb-6 lg:text-2xl">{title}</h3>
    {children}
  </div>
);

// linii verticale în dreapta fiecărei coloane (fără linie la capătul rândului); pe telefon, linie între rânduri
const colLines =
  'border-t sm:border-t-0 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0 xl:[&:nth-child(3n)]:border-r xl:[&:nth-child(4n)]:border-r-0 last:!border-r-0';

const Col = ({ children }) => <div className={`border-white/40 px-2 py-4 sm:px-6 ${colLines}`}>{children}</div>;

const ColTitle = ({ children }) => (
  <h3 className="mb-4 text-lg font-bold text-[#22d3ee] md:text-xl lg:text-2xl">{children}</h3>
);

const Label = ({ children }) => <p className="mb-1 text-sm font-semibold text-[#EE3D22]">{children}</p>;

const Txt = ({ children }) => <p className="text-sm leading-relaxed text-white/80 md:text-base">{children}</p>;

const Item = ({ title, text }) => (
  <div>
    <Label>{title}</Label>
    <Txt>{text}</Txt>
  </div>
);

const BulletList = ({ items }) => (
  <ul className="space-y-3 text-sm text-white/80 md:text-base lg:text-lg">
    {items.map((item, i) => {
      const color = ['#EE3D22', '#22d3ee', '#EE22D3'][i % 3];
      return (
        <li key={item} className="flex items-start gap-3 lg:gap-4">
          <span
            aria-hidden="true"
            className="mt-1.5 h-2 w-2 shrink-0 rounded-full lg:mt-2.5"
            style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
          />
          <span>{item}</span>
        </li>
      );
    })}
  </ul>
);

// ---------- Pagina ----------
export default function ColorDesignPresentation() {
  return (
    <>
      <Helmet>
        <title>Culorile în design: grafic, web și artă digitală | ColView</title>
        <meta
          name="description"
          content="Vezi cum se folosesc culorile în design grafic, web design și artă digitală: paletele unor branduri cunoscute, principii practice, contrast și tendințe pe ecrane noi."
        />
        <link rel="canonical" href={pageUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="ColView" />
        <meta property="og:locale" content="ro_RO" />
        <meta property="og:title" content="Culorile în design: grafic, web și artă digitală" />
        <meta
          property="og:description"
          content="Aplicarea practică a teoriei culorilor, cu exemple din branduri și principii pentru fiecare domeniu."
        />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${siteUrl}/preview.png`} />
        <meta name="twitter:card" content="summary_large_image" />

        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="relative mx-auto min-h-screen w-[95%] overflow-hidden bg-[#0f0a1f]">
        <div className="relative z-10 px-2 md:px-4">
          <header className="mx-auto w-full px-2 pb-12 pt-12 text-center md:px-4 md:pb-16 md:pt-16 lg:pb-24 lg:pt-24">
            <div className="mb-8 text-left md:mb-12">
              <Btn to="/teorie">Înapoi la Teorie</Btn>
            </div>
            <h1 className="mb-6 text-2xl font-bold text-[#EE22D3] md:mb-8 md:text-3xl lg:text-4xl">Culorile în Design</h1>
            {/* Verifică în tailwind.config.js că există culoarea "albastru-deschis"; dacă nu, textul nu are culoare */}
            <p className="ml-0 text-left text-sm leading-relaxed text-albastru-deschis md:ml-[5%] md:text-base lg:ml-[10%] lg:text-xl">
              Aplicarea practică a teoriei culorilor în design grafic, web design și artă digitală.
            </p>
          </header>

          <main className="mx-auto pb-12 md:pb-16 lg:pb-24">
            <Section
              id="putere"
              title="Puterea culorilor în design"
              intro="În design, fiecare culoare ar trebui să aibă un rol: fundal, text, accent sau semnal. Alege-le după mesaj și public, nu doar după gust.">
              <div className={grid2}>
                <Col>
                  <ColTitle>Ce trebuie să facă o paletă</ColTitle>
                  <BulletList items={['Să se potrivească mesajului', 'Să lase textul lizibil', 'Să arate ce e important', 'Să fie folosită consecvent']} />
                </Col>
                <Col>
                  <ColTitle>Unde se aplică</ColTitle>
                  <BulletList items={['Logo-uri și ambalaje', 'Site-uri și aplicații', 'Afișe și reclame', 'Ilustrații și jocuri']} />
                </Col>
              </div>
            </Section>

            {designAreas.map((area) => (
              <Section key={area.id} id={area.id} title={area.name} intro={area.description}>
                <div className={grid}>
                  {area.examples.map((ex) => (
                    <Col key={ex.name}>
                      <div className="mb-4 flex gap-2" aria-hidden="true">
                        {ex.colors.map((c) => (
                          <span key={c} className="h-12 w-12 rounded-full" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                      <ColTitle>{ex.name}</ColTitle>
                      <Item title={ex.effect} text={ex.text} />
                    </Col>
                  ))}
                </div>
                <Callout title="Principii fundamentale">
                  <div className={area.principles.length === 3 ? grid3 : grid}>
                    {area.principles.map(([title, text]) =>
                      area.principles.length === 3 ? (
                        <div key={title} className="px-2 py-4 md:px-6">
                          <Item title={title} text={text} />
                        </div>
                      ) : (
                        <Col key={title}>
                          <Item title={title} text={text} />
                        </Col>
                      )
                    )}
                  </div>
                </Callout>
              </Section>
            ))}

            <Section
              id="tendinte"
              title="Tendințe în designul cromatic"
              intro="Ce se schimbă în felul în care folosim culoarea pe ecrane.">
              {trends.map((group) => (
                <div key={group.title} className="mb-10">
                  <ColTitle>{group.title}</ColTitle>
                  <div className={grid}>
                    {group.items.map(([title, text]) => (
                      <Col key={title}>
                        <Item title={title} text={text} />
                      </Col>
                    ))}
                  </div>
                </div>
              ))}
            </Section>

            <section className="my-[4%] text-left">
              <h2 className="mb-4 text-base font-bold text-[#EE22D3] md:text-xl lg:mb-6 lg:text-2xl">Recapitulare</h2>
              <p className="mb-10 text-sm leading-relaxed text-white md:text-base lg:text-xl">
                Un design bun folosește puține culori, fiecare cu un rol clar. Începe cu o paletă simplă,
                verifică contrastul și ajustează-o după reacțiile utilizatorilor.
              </p>
              <div className="flex flex-wrap gap-4">
                <Btn variant="solid" to="/teorie/simboluri">
                  Următorul: Simbolistica Culorilor
                </Btn>
                <Btn to="/quiz">Testează: Quiz Design și Aplicații</Btn>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}