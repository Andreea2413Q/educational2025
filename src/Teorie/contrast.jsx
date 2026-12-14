import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | evidențieri = alb / auriu (#EE3D22) | fundal = #0f0a1f
// Responsive: telefon (implicit) < tabletă (md:) < desktop (lg:)

// ---------- SEO ----------
const siteUrl = 'https://colview.netlify.app';
const pageUrl = `${siteUrl}/teorie/contrast`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Contrastul și lizibilitatea ',
      description:
        'Ce este contrastul, cum se calculează raportul de contrast, ce înseamnă nivelurile WCAG AA și AAA și cum afectează problemele de vedere lizibilitatea textului.',
      inLanguage: 'ro',
      mainEntityOfPage: pageUrl,
      about: ['contrast culori', 'raport de contrast', 'WCAG', 'lizibilitate', 'luminanță'],
      isPartOf: { '@type': 'WebSite', name: 'ColView', url: `${siteUrl}/` },
      publisher: { '@type': 'Organization', name: 'ColView' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ColView', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Teorie', item: `${siteUrl}/teorie` },
        { '@type': 'ListItem', position: 3, name: 'Contrastul și lizibilitatea' },
      ],
    },
  ],
};

// ---------- Funcții de calcul ----------

const isHex = (v) => /^#[0-9a-fA-F]{6}$/.test(v);

const calculateLuminance = (hex) => {
  const rgb = parseInt(hex.slice(1), 16);
  const r = (rgb >> 16) & 0xff;
  const g = (rgb >> 8) & 0xff;
  const b = rgb & 0xff;
  const [rs, gs, bs] = [r, g, b].map((c) => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

const calculateContrastRatio = (fg, bg) => {
  const l1 = calculateLuminance(fg);
  const l2 = calculateLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};

// 21 -> "21", 5.56 -> "5.6"
const fmt = (r) => (Math.round(r * 10) / 10).toString();

const getWCAGLevel = (ratio) => {
  if (ratio >= 7) return { level: 'AAA', text: 'text-green-400', badge: 'bg-green-400', description: 'Excelent - perfect pentru toată lumea' };
  if (ratio >= 4.5) return { level: 'AA', text: 'text-yellow-400', badge: 'bg-yellow-400', description: 'Bun - acceptabil pentru majoritatea' };
  if (ratio >= 3) return { level: 'AA Large', text: 'text-orange-400', badge: 'bg-orange-400', description: 'La limită - OK doar pentru text mare' };
  return { level: 'FAIL', text: 'text-red-400', badge: 'bg-red-400', description: 'Slab - inacceptabil pentru text' };
};

const getDetailedAnalysis = (ratio) => {
  if (ratio >= 15) return {
    quality: 'Perfect',
    accessibility: 'Excelent pentru toate tipurile de probleme de vedere',
    recommendations: 'Ideal pentru aplicații medicale, educaționale sau pentru vârstnici',
  };
  if (ratio >= 7) return {
    quality: 'Foarte bun',
    accessibility: 'Potrivit pentru majoritatea persoanelor cu probleme de vedere',
    recommendations: 'Recomandat pentru conținut important și interfețe profesionale',
  };
  if (ratio >= 4.5) return {
    quality: 'Acceptabil',
    accessibility: 'Standardul minim pentru majoritatea utilizatorilor',
    recommendations: 'OK pentru text normal, dar evitați-l pentru text mic sau subțire',
  };
  if (ratio >= 3) return {
    quality: 'Marginal',
    accessibility: 'Problematic pentru multe persoane',
    recommendations: 'Folosiți-l doar pentru text mare (18pt+) și nu pentru informații critice',
  };
  return {
    quality: 'Inacceptabil',
    accessibility: 'Greu de citit pentru majoritatea oamenilor',
    recommendations: 'Nu îl folosiți pentru text, doar pentru elemente decorative',
  };
};

// ---------- Date folosite de elementele interactive ----------
// Raportul de contrast și nivelul WCAG se calculează automat din culori.
const contrastExamples = [
  {
    name: 'Contrast maxim',
    foreground: '#000000',
    background: '#ffffff',
    readability: 'Perfect pentru toată lumea',
    description: 'Negru pe alb - contrastul maxim posibil',
    analogy: 'Ca diferența dintre liniște completă și muzică la maxim',
    useCases: 'Textul principal, etichete importante, instrucțiuni critice',
  },
  {
    name: 'Contrast bun',
    foreground: '#ffffff',
    background: '#0066cc',
    readability: 'Bun pentru citire',
    description: 'Alb pe albastru',
    analogy: 'Ca diferența dintre o șoaptă și o voce normală',
    useCases: 'Butoane principale, titluri, link-uri importante',
  },
  {
    name: 'Contrast minim acceptabil',
    foreground: '#767676',
    background: '#ffffff',
    readability: 'Acceptabil pentru majoritatea',
    description: 'Gri mediu pe alb - exact la limită',
    analogy: 'Ca diferența dintre muzică încet și volum mediu',
    useCases: 'Text secundar, subtitluri, informații suplimentare',
  },
  {
    name: 'Contrast insuficient',
    foreground: '#999999',
    background: '#ffffff',
    readability: 'Problematic pentru mulți',
    description: 'Gri deschis pe alb - sub standard',
    analogy: 'Ca diferența dintre muzică încet și puțin mai tare',
    useCases: 'Nu îl folosiți pentru text important',
  },
  {
    name: 'Contrast foarte slab',
    foreground: '#cccccc',
    background: '#ffffff',
    readability: 'Greu de citit pentru majoritatea',
    description: 'Gri foarte deschis pe alb',
    analogy: 'Ca două volume de muzică aproape identice',
    useCases: 'Doar pentru elemente decorative fără text',
  },
];

const visionTypes = [
  {
    name: 'Vedere normală',
    description:
      'Ochii văd clar și de aproape, și de departe, iar culorile se văd așa cum sunt. Totuși, chiar și cine vede bine are nevoie de litere ușor de citit, mai ales când e obosit sau când ecranul e la soare.',
    requirements:
      'Nivelul AA (4.5:1) este de ajuns. Înseamnă că literele se văd destul de bine pe fundalul lor, ca scrisul negru pe hârtie albă.',
  },
  {
    name: 'Prezbiopia',
    description:
      'Apare de obicei la oamenii mai în vârstă, după 40 de ani. Ochiul nu mai poate „face focus" ușor pe lucrurile apropiate, așa că textul de pe telefon sau din carte pare mai întâi tremurat și apoi neclar. De asta unii bunici țin telefonul mai departe de față sau își pun ochelari de citit.',
    requirements:
      'Folosește litere mai mari și un contrast puternic între litere și fundal. Cel mai bine e nivelul AAA (7:1), ca să nu fie nevoie să se chinuie ca să citească.',
  },
  {
    name: 'Cataractă',
    description:
      'Cristalinul, adică „lentila" din ochi, devine tulbure, ca un geam aburit. Totul se vede ca prin ceață, iar lumina puternică deranjează și orbește ochii.',
    requirements:
      'Folosește un contrast mare, dar fără exagerări. Evită albul foarte strălucitor, mai ales pe fundal negru, pentru că lumina albă „se întinde" și îi încurcă pe cei care au cataractă.',
  },
  {
    name: 'Glaucom',
    description:
      'O boală în care ochiul pierde treptat din ceea ce vede pe lateral. E ca și cum ai privi printr-un tub: vezi bine doar ce este în fața ta, iar marginile dispar.',
    requirements:
      'Folosește un contrast mare și elemente clare, cu margini bine marcate, ca să se vadă ușor unde începe și unde se termină fiecare buton. Evită culorile care se topesc una în alta (gradientele) și detaliile foarte mici, pentru că ele se pierd ușor.',
  },
  {
    name: 'Daltonism',
    description:
      'Unii oameni văd anumite culori altfel sau nu le pot deosebi. Cel mai des se încurcă roșul cu verdele. Nu înseamnă că nu văd deloc culorile, ci că unele arată la fel pentru ei. Este mai frecvent la băieți decât la fete.',
    requirements:
      'Nu te baza doar pe culoare ca să spui ceva. De exemplu, dacă o eroare e doar roșie, un om daltonist poate să n-o observe. Adaugă și un text („Eroare!"), o formă (un semn de exclamare) sau o diferență între cât de deschise ori închise sunt culorile.',
  },
];

// ---------- Componente ----------
const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

// Buton: outline (implicit), selected (ales într-un selector) sau solid (acțiune principală)
// Cu prop-ul `to` se randează ca link real (<a href>), pe care Google îl poate urmări.
// Fără `to` rămâne <button> (pentru acțiuni, nu pentru navigare).
const Btn = ({ to, onClick, variant = 'outline', pressed, children }) => {
  const styles = {
    outline: 'rounded-lg border border-[#22d3ee]/60 px-3 py-1.5 text-[#22d3ee] md:px-4 md:py-2',
    selected: 'rounded-lg border border-[#22d3ee] bg-[#22d3ee] px-3 py-1.5 text-[#0f0a1f] md:px-4 md:py-2',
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
    <button onClick={onClick} aria-pressed={pressed} className={cls}>
      {children}
    </button>
  );
};

const Card = ({ children, className = '' }) => (
  <div className={`rounded-2xl border ${className}`}>{children}</div>
);

// Bulină decorativă de culoare (ascunsă pentru cititoarele de ecran)
const Dot = ({ hex, size = 32, className = '' }) => (
  <span
    aria-hidden="true"
    className={`inline-block shrink-0 rounded-full ${className}`}
    style={{ backgroundColor: hex, width: size, height: size }}
  />
);

// punct de listă, cu strălucire în culoarea lui
const Bullet = ({ color }) => (
  <span
    aria-hidden="true"
    className="mt-1.5 h-2 w-2 shrink-0 rounded-full lg:mt-2.5"
    style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
  />
);

const Gold = ({ children }) => <strong className="font-semibold text-white">{children}</strong>;

const Hex = ({ children }) => (
  <code className="inline-block max-w-full break-words rounded-lg bg-white/5 px-3 py-2 text-center font-mono text-xs text-[#EE3D22] md:px-4 md:text-sm lg:text-base">{children}</code>
);

// titlu de secțiune = magenta
// intro e într-un <div> (nu <p>), pentru că unele intro-uri conțin paragrafe, iar <p> în <p> e HTML invalid
const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mb-16 md:mb-24 lg:mb-32">
    <div className="mx-auto mb-8 md:mb-12 lg:mb-16">
      <h2 className="mb-4 text-base font-bold text-[#EE22D3] md:text-xl lg:mb-6 lg:text-2xl">{title}</h2>
      <div className="text-sm leading-relaxed text-white md:text-base lg:text-xl">{intro}</div>
    </div>
    {children}
  </section>
);

// subtitlu = cyan
const Callout = ({ title, children }) => (
  <Card className="mx-auto mt-12 rounded-none border p-6 md:mt-16 md:p-10 lg:mt-20 lg:p-12">
    <h3 className="mb-4 text-lg font-semibold text-[#22d3ee] md:text-xl lg:mb-6 lg:text-2xl">{title}</h3>
    {children}
  </Card>
);

const P = ({ children, className = '' }) => (
  <p className={`text-sm text-white md:text-base lg:text-lg my-[-1%] ${className}`}>{children}</p>
);

const SubHeading = ({ children }) => (
  <h3 className="mb-6 text-center text-lg font-semibold text-[#22d3ee] md:mb-8 md:text-xl lg:mb-12 lg:text-2xl">{children}</h3>
);

// ---------- Pagina ----------
export default function ContrastRatioExplanation() {
  const [selectedExample, setSelectedExample] = useState(0);
  const [showCalculation, setShowCalculation] = useState(false);
  const [userForeground, setUserForeground] = useState('#000000');
  const [userBackground, setUserBackground] = useState('#ffffff');
  const [selectedVision, setSelectedVision] = useState(0);

  // exemplul ales
  const ex = contrastExamples[selectedExample];
  const exRatio = calculateContrastRatio(ex.foreground, ex.background);
  const exWcag = getWCAGLevel(exRatio);

  // calculatorul
  const validColors = isHex(userForeground) && isHex(userBackground);
  const calculatedRatio = validColors ? calculateContrastRatio(userForeground, userBackground) : null;
  const previewFg = isHex(userForeground) ? userForeground : '#000000';
  const previewBg = isHex(userBackground) ? userBackground : '#ffffff';

  const vision = visionTypes[selectedVision];

  return (
    <>
      <Helmet>
        <title>Contrast și lizibilitate: raport de contrast și WCAG | ColView</title>
        <meta
          name="description"
          content="Află ce este contrastul dintre culori, cum se calculează raportul de contrast, ce înseamnă nivelurile WCAG AA și AAA și testează-ți culorile cu un calculator interactiv."
        />
        <link rel="canonical" href={pageUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="ColView" />
        <meta property="og:locale" content="ro_RO" />
        <meta property="og:title" content="Contrast și lizibilitate: raport de contrast și WCAG" />
        <meta
          property="og:description"
          content="Calculează raportul de contrast dintre două culori și înțelege standardul WCAG, cu exemple interactive."
        />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${siteUrl}/preview.png`} />
        <meta name="twitter:card" content="summary_large_image" />

        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="relative mx-auto min-h-screen w-[95%] overflow-hidden bg-[#0f0a1f]">
        <div className="relative z-10 px-2 md:px-4">
          {/* Antet */}
          <header className="mx-auto w-full px-2 pb-12 pt-12 text-center md:px-4 md:pb-16 md:pt-16 lg:pb-24 lg:pt-24">
            <div className="mb-8 text-left md:mb-12">
              <Btn to="/teorie">Înapoi la Teorie</Btn>
            </div>
            <h1 className="mb-6 text-2xl font-bold text-[#EE22D3] md:mb-8 md:text-3xl lg:text-4xl">Contrastul și lizibilitatea</h1>
            {/* Verifică în tailwind.config.js că există culoarea "albastru-deschis"; dacă nu, textul nu are culoare */}
            <p className="ml-0 text-left text-sm leading-relaxed text-albastru-deschis md:ml-[5%] md:text-base lg:ml-[10%] lg:text-xl">
              Contrastul reprezintă diferența dintre două culori sau dintre două elemente, care ne ajută să le observăm și să le deosebim mai ușor.
              Acesta apare atunci când folosim culori diferite, de exemplu, un text de culoare neagră pe un fundal alb sau un text galben pe un
              fundal albastru închis. Cu cât diferența dintre culori este mai mare, cu atât elementele sunt mai ușor de observat.
            </p>
            <p className="ml-0 mt-4 text-left text-sm leading-relaxed text-albastru-deschis md:ml-[5%] md:mt-6 md:text-base lg:ml-[10%] lg:text-xl">
              Lizibilitatea reprezintă cât de ușor și de repede putem citi și înțelege un text. Aceasta depinde de mai multe lucruri, cum ar fi mărimea literelor,
              forma acestora, distanța dintre litere și rânduri, dar și culorile folosite pentru text și fundal. De exemplu, un text negru pe un fundal alb este
              foarte ușor de citit, deoarece culorile sunt diferite și se pot observa clar. În schimb, un text galben pe un fundal alb poate fi greu de citit,
              deoarece culorile sunt prea apropiate ca luminozitate.
            </p>
          </header>

          <main className="mx-auto pb-12 md:pb-16 lg:pb-24">
            {/* Știința contrastului */}
            <Section
              id="science"
              title="Știința din spatele contrastului"
              intro={
                <>
                  <p>
                    Luminanța reprezintă cantitatea de lumină pe care o emite sau o reflectă o suprafață și ne ajută să înțelegem cât de luminoasă pare o culoare atunci
                    când o privim. Ochii noștri nu percep toate culorile la fel, chiar dacă acestea par la fel de deschise sau de închise,
                    de exemplu galbenul pare mult mai luminos decât albastrul închis, chiar dacă ambele culori au aceeași valoare a luminozității într-un anumit sistem
                    de culori.
                  </p>
                  <p className="mt-[1%]">
                    Luminanța nu trebuie confundată cu luminozitatea culorii.
                    Luminozitatea ne arată cât de deschisă sau întunecată este o culoare, în timp ce luminanța ne arată câtă lumină ajunge la ochii noștri de la
                    acea culoare. Luminanța este foarte importantă în realizarea paginilor web, deoarece ne ajută să alegem culori potrivite pentru text și fundal,
                    astfel încât informațiile să fie ușor de citit și de observat.
                  </p>
                </>
              }>
              <div className="grid divide-y divide-white/40 md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="px-2 py-6 md:px-8 md:py-4 lg:px-14">
                  <h3 className="mb-4 text-lg font-semibold text-[#22d3ee] md:text-xl lg:mb-6 lg:text-2xl">Formula luminanței</h3>
                  <Hex>L = 0.2126×R + 0.7152×G + 0.0722×B</Hex>
                  <p className="mt-4 text-sm leading-relaxed text-white/80 md:text-base lg:mt-6 lg:text-lg">
                    Formula luminanței ne ajută să calculăm cât de multă lumină are o culoare, folosind cele trei culori principale ale luminii:
                    roșu (R), verde (G) și albastru (B), fiecare având o valoare diferită și sunt adăugate într-o formulă.
                  </p>
                </div>
                <div className="px-2 py-6 md:px-8 md:py-4 lg:px-14">
                  <h3 className="mb-4 text-lg font-semibold text-[#22d3ee] md:text-xl lg:mb-6 lg:text-2xl">Aceeași luminozitate, luminanțe diferite</h3>
                  <div className="mb-4 flex items-center gap-3 text-sm text-white/80 md:text-base lg:gap-4 lg:text-lg">
                    <Dot hex="#FFFF00" size={40} className="border-2 border-white/30" />
                    <span>Galben <span className="font-mono text-[#EE3D22]">#FFFF00</span>: luminanță 0.93</span>
                  </div>
                  <div className="mb-6 flex items-center gap-3 text-sm text-white/80 md:text-base lg:gap-4 lg:text-lg">
                    <Dot hex="#0000FF" size={40} className="border-2 border-white/30" />
                    <span>Albastru <span className="font-mono text-[#EE3D22]">#0000FF</span>: luminanță 0.07</span>
                  </div>
                  <p className="text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                    Cele două culori au aceeași luminozitate HSL (50%), dar contrastul dintre ele este de
                    aproximativ <Gold>8:1</Gold>. Contrastul depinde de luminanță, nu de nuanță.
                  </p>
                </div>
              </div>

              <div className="mt-14 md:mt-20 lg:mt-28">
                <SubHeading>De ce este important contrastul</SubHeading>
                <div className="grid gap-x-6 gap-y-6 md:grid-cols-2 lg:gap-x-12 lg:gap-y-8">
                  <div>
                    <h3 className="mb-2 text-base font-bold text-[#22d3ee] md:text-lg lg:text-2xl">Procesarea cerebrală</h3>
                    <p className="text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                      Creierul nostru primește informații de la ochi și le folosește pentru a recunoaște obiectele, formele și imaginile din jurul nostru,
                      acesta observă diferențele dintre zonele deschise și cele întunecate.
                      De exemplu, putem observa mai ușor o literă neagră pe o foaie albă decât o literă galbenă pe o foaie albă.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-base font-bold text-[#22d3ee] md:text-lg lg:text-2xl">Funcționarea ochiului</h3>
                    <p className="text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                      În ochii noștri există celule speciale care ne ajută să vedem, unele dintre ele se numesc bastonașe și ne ajută să observăm obiectele
                      atunci când este întuneric sau lumină slabă.
                      Aceste celule nu recunosc culorile, ci ne ajută să vedem cât de deschise sau întunecate sunt lucrurile din jurul nostru.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-base font-bold text-[#22d3ee] md:text-lg lg:text-2xl">Oboseala vizuală</h3>
                    <p className="text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                      Atunci când citim un text cu un contrast foarte slab, ochii noștri trebuie să depună mai mult efort pentru a deosebi literele de fundal.
                      Acest lucru poate face cititul mai dificil și poate provoca oboseală după o perioadă mai lungă de timp. De exemplu, un text gri deschis pe
                      un fundal alb este mai greu de citit decât un text negru pe același fundal.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-base font-bold text-[#22d3ee] md:text-lg lg:text-2xl">Vârsta și vederea</h3>
                    <p className="text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                      Pe măsură ce oamenii înaintează în vârstă, vederea lor se poate schimba, iar ochii pot deveni mai puțin sensibili la diferențele dintre culori
                      și lumini, din acest motiv, textele cu un contrast slab pot deveni mai greu de citit.
                      Astfel, este important să folosim culori care se deosebesc bine între ele, astfel încât informațiile să poată fi citite ușor pentru cât mai multe persoane.
                    </p>
                  </div>
                </div>
              </div>
            </Section>

            {/* WCAG */}
            <Section
              id="wcag"
              title="Standardul WCAG"
              intro={
                <>
                  WCAG este un set de reguli care îi ajută pe oameni să creeze site-uri pe care toată lumea le poate folosi
                  cu ușurință. Aceste reguli arată cum trebuie să arate și să funcționeze un site, astfel încât textele să
                  fie ușor de citit,
                  culorile să fie suficient de clare, butoanele să fie ușor de găsit și informațiile să fie ușor de înțeles.
                </>
              }>
              <p className="text-sm text-white/90 md:text-base lg:text-lg">
                Contrastul înseamnă cât de bine se vede textul pe fundalul lui. Gândește-te la litere negre pe hârtie albă: se văd foarte bine.
                Acum gândește-te la litere gri deschis pe fundal alb: abia le zărești. Contrastul se măsoară cu un număr, de exemplu 4.5:1,
                cu cât numărul e mai mare, cu atât textul se vede mai bine.
              </p>
              <div className="mt-[4%] grid divide-y divide-white/40 md:grid-cols-2 md:gap-x-8 md:gap-y-10 md:divide-y-0 lg:grid-cols-4 lg:gap-0 lg:divide-x">
                <div className="px-2 py-6 md:px-6 lg:px-8 lg:py-4">
                  <p className="text-xl font-bold text-green-400 md:text-2xl lg:text-3xl">AAA</p>
                  <p className="mb-3 mt-1 text-sm font-semibold text-[#EE3D22] md:text-base lg:mb-4">7:1 nivelul de top</p>
                  <p className="mb-3 text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                    Textul se vede foarte clar, chiar și pentru cineva care vede foarte slab. Imaginează-ți un text scris cu negru pe
                    un fundal alb ca zăpada, se vede imediat de la orice distanță.
                  </p>
                  <p className="text-xs text-white/70 md:text-sm">
                    Astfel, se citește bine și cu ochii obosiți sau slabi,
                    de aceea e ideal pentru aplicații medicale, pentru educație și pentru persoanele în vârstă.
                  </p>
                </div>
                <div className="px-2 py-6 md:px-6 lg:px-8 lg:py-4">
                  <p className="text-xl font-bold text-yellow-400 md:text-2xl lg:text-3xl">AA</p>
                  <p className="mb-3 mt-1 text-sm font-semibold text-[#EE3D22] md:text-base lg:mb-4">4.5:1 nivelul normal</p>
                  <p className="mb-3 text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                    Aproape toate site-urile și aplicațiile folosesc acest nivel, pentru că este un nivel bun și suficient de clar pentru majoritatea oamenilor.
                  </p>
                  <p className="text-xs text-white/70 md:text-sm">
                    Legile din Europa nu spun direct „folosiți nivelul AA". Ele spun să respecți un set de reguli tehnice, iar acele reguli cer nivelul AA.
                  </p>
                </div>
                <div className="px-2 py-6 md:px-6 lg:px-8 lg:py-4">
                  <p className="text-xl font-bold text-orange-400 md:text-2xl lg:text-3xl">AA Large</p>
                  <p className="mb-3 mt-1 text-sm font-semibold text-[#EE3D22] md:text-base lg:mb-4">3:1</p>
                  <p className="mb-3 text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                    Merge doar pentru litere foarte mari (cum ar fi un titlu), pentru grafice sau pentru butoane mari. Nu e bun pentru textul obișnuit.
                  </p>
                  <p className="text-xs text-white/70 md:text-sm">Acceptabil pentru text decorativ sau secțiuni neprioritare.</p>
                </div>
                <div className="px-2 py-6 md:px-6 lg:px-8 lg:py-4">
                  <p className="text-xl font-bold text-red-400 md:text-2xl lg:text-3xl">FAIL</p>
                  <p className="mb-3 mt-1 text-sm font-semibold text-[#EE3D22] md:text-base lg:mb-4">Sub 3:1</p>
                  <p className="mb-3 text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                    Nu folosiți pentru: text, etichete sau informații importante.
                  </p>
                  <p className="text-xs text-white/70 md:text-sm">
                    E ca și cum ai scrie un mesaj cu creionul pe hârtie gri: nu-l mai citește nimeni.
                    De aceea nu folosi acest nivel pentru texte sau informații importante, pentru că site-ul poate să nu respecte regulile.
                  </p>
                </div>
              </div>
            </Section>

            {/* Probleme de vedere */}
            <Section
              id="vision"
              title="Cum afectează problemele de vedere contrastul"
              intro={<>Nu toți utilizatorii văd la fel. Alege o categorie ca să vezi ce cerințe de contrast apar.</>}>
              <div className="mb-8 flex flex-wrap gap-2 md:mb-10 md:gap-3 lg:mb-14 lg:gap-4">
                {visionTypes.map((type, i) => (
                  <Btn
                    key={type.name}
                    variant={selectedVision === i ? 'selected' : 'outline'}
                    pressed={selectedVision === i}
                    onClick={() => setSelectedVision(i)}>
                    {type.name}
                  </Btn>
                ))}
              </div>

              <div className="grid divide-y divide-white/40 md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="px-2 py-6 md:px-8 md:py-4 lg:px-14">
                  <h3 className="mb-3 text-lg font-bold text-[#22d3ee] md:text-xl lg:mb-4 lg:text-2xl">{vision.name}</h3>
                  <p className="mb-6 text-sm leading-relaxed text-white/80 md:text-base lg:mb-8 lg:text-lg">{vision.description}</p>
                  <p className="mb-2 text-sm font-semibold text-[#EE3D22] lg:text-base">Cerințe speciale</p>
                  <p className="text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">{vision.requirements}</p>
                </div>
                <div className="px-2 py-6 md:px-8 md:py-4 lg:px-14">
                  <h3 className="mb-4 text-lg font-semibold text-[#22d3ee] md:text-xl lg:mb-6 lg:text-2xl">Cât de frecvente sunt</h3>
                  <ul className="space-y-3 text-sm text-white/80 md:text-base lg:space-y-4 lg:text-lg">
                    <li className="flex justify-between gap-3 lg:gap-6"><span>Prezbiopia</span><span className="text-right font-bold text-[#EE3D22]">după 45 de ani</span></li>
                    <li className="flex justify-between gap-3 lg:gap-6"><span>Cataracta</span><span className="text-right font-bold text-[#EE3D22]">frecventă după 60 de ani</span></li>
                    <li className="flex justify-between gap-3 lg:gap-6"><span>Daltonismul (bărbați)</span><span className="text-right font-bold text-[#EE3D22]">aproximativ 8%</span></li>
                    <li className="flex justify-between gap-3 lg:gap-6"><span>Glaucomul (40–80 de ani)</span><span className="text-right font-bold text-[#EE3D22]">aproximativ 3.5%</span></li>
                  </ul>
                  <p className="mt-6 text-sm leading-relaxed text-white md:text-base lg:mt-8 lg:text-lg">
                    Un contrast bun ajută pe toată lumea, nu doar persoanele cu probleme de vedere.
                  </p>
                </div>
              </div>
            </Section>

            {/* Factori lizibilitate */}
            <Section
              id="factors"
              title="Factori care afectează lizibilitatea"
              intro={<>Contrastul nu este singurul factor. Lizibilitatea depinde și de felul în care este afișat textul.</>}>
              <div className="px-2 md:px-6 lg:px-8">
                <h3 className="mb-3 text-lg font-bold text-[#22d3ee] md:text-xl lg:text-2xl">Lumina ambientală</h3>
                <p className="mb-4 text-sm leading-relaxed text-white/80 md:text-base lg:mb-5 lg:text-lg">Condițiile de iluminare afectează percepția.</p>
                <ul className="space-y-3 text-sm text-white/80 md:text-base">
                  <li className="flex items-start gap-3 lg:gap-4"><Bullet color="#EE3D22" />Ecran în soare: este nevoie de contrast mai mare</li>
                  <li className="flex items-start gap-3 lg:gap-4"><Bullet color="#22d3ee" />Cameră întunecată: standardul este suficient</li>
                  <li className="flex items-start gap-3 lg:gap-4"><Bullet color="#EE22D3" />Lumină puternică: reflexiile scad contrastul perceput</li>
                </ul>
              </div>
            </Section>

            {/* Calcul */}
            <Section
              id="calculation"
              title="Cum se calculează raportul de contrast"
              intro={<>Raportul de contrast compară luminanța celor două culori. Rezultatul este un număr între
                1:1 (aceeași culoare) și 21:1 (negru pe alb).</>}>
              <div className="grid divide-y divide-white/40 md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="px-2 py-6 md:px-8 md:py-4 lg:px-14">
                  <h3 className="mb-4 text-lg font-semibold text-[#22d3ee] md:text-xl lg:mb-6 lg:text-2xl">Formula</h3>
                  <Hex>(L1 + 0.05) ÷ (L2 + 0.05)</Hex>
                  <p className="mb-6 mt-4 text-sm leading-relaxed text-white/80 md:text-base lg:mb-8 lg:text-lg">
                    L1 este luminanța mai mare, iar L2 este luminanța mai mică.
                  </p>

                  <Btn onClick={() => setShowCalculation(!showCalculation)} pressed={showCalculation}>
                    {showCalculation ? 'Ascunde' : 'Arată'} calculul pas cu pas (click)
                  </Btn>

                  {showCalculation && (
                    <div className="mt-6 space-y-3 text-sm text-white/80 md:text-base lg:mt-8">
                      <p className="font-semibold text-[#EE3D22]">Exemplu: negru (#000000) pe alb (#ffffff)</p>
                      <p><Gold>Pas 1:</Gold> calculăm luminanța albului (L = luminanța)</p>
                      <p className="ml-2 break-words font-mono text-xs md:ml-4 lg:text-sm">L_alb = 0.2126×1 + 0.7152×1 + 0.0722×1 = 1.0</p>
                      <p><Gold>Pas 2:</Gold> calculăm luminanța negrului</p>
                      <p className="ml-2 break-words font-mono text-xs md:ml-4 lg:text-sm">L_negru = 0.2126×0 + 0.7152×0 + 0.0722×0 = 0.0</p>
                      <p><Gold>Pas 3:</Gold> aplicăm formula raportului</p>
                      <p className="ml-2 break-words font-mono text-xs md:ml-4 lg:text-sm">Raport = (1.0 + 0.05) ÷ (0.0 + 0.05) = 1.05 ÷ 0.05 = 21</p>
                      <p className="rounded-lg bg-white/5 p-3 md:p-4"><Gold>Rezultat: 21:1</Gold>, contrastul maxim posibil.</p>
                    </div>
                  )}
                </div>

                <div className="px-2 py-6 md:px-8 md:py-4 lg:px-14">
                  <h3 className="mb-4 text-lg font-semibold text-[#22d3ee] md:text-xl lg:mb-6 lg:text-2xl">Analogia cu volumul muzicii</h3>
                  <div className="space-y-4 lg:space-y-6">
                    <div>
                      <p className="text-sm font-semibold text-[#EE3D22] md:text-base lg:text-lg">21:1 = liniște vs concert rock</p>
                      <p className="text-sm text-white/80 lg:text-base">Diferența maximă, pe care o simte oricine instantaneu.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#EE3D22] md:text-base lg:text-lg">7:1 = cameră liniștită vs conversație</p>
                      <p className="text-sm text-white/80 lg:text-base">Diferență clară, confortabilă pentru toată lumea.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#EE3D22] md:text-base lg:text-lg">4.5:1 = șoaptă vs voce normală</p>
                      <p className="text-sm text-white/80 lg:text-base">Diferență perceptibilă, dar care cere atenție.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#EE3D22] md:text-base lg:text-lg">3:1 = două șoapte diferite</p>
                      <p className="text-sm text-white/80 lg:text-base">Diferență subtilă, greu de distins.</p>
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* Exemple interactive */}
            <Section
              id="examples"
              title="Exemple interactive"
              intro={<>Alege un exemplu și compară cât de ușor se citește textul. Raportul de contrast este calculat
                automat din culorile folosite.</>}>
              <div className="mb-8 flex flex-wrap gap-2 md:mb-10 md:gap-3 lg:mb-14 lg:gap-4">
                {contrastExamples.map((example, i) => (
                  <Btn
                    key={example.name}
                    variant={selectedExample === i ? 'selected' : 'outline'}
                    pressed={selectedExample === i}
                    onClick={() => setSelectedExample(i)}>
                    {example.name}
                  </Btn>
                ))}
              </div>

              <div className="grid gap-8 md:gap-10 lg:grid-cols-3 lg:gap-16">
                <div
                  className="rounded-lg p-5 md:p-8 lg:col-span-2 lg:p-10"
                  style={{ backgroundColor: ex.background, color: ex.foreground }}>
                  <h3 className="mb-3 text-xl font-bold md:mb-4 md:text-2xl lg:text-3xl">Test de lizibilitate</h3>
                  <p className="mb-3 text-sm md:mb-4 md:text-base lg:text-lg">
                    Acesta este un exemplu de text cu raportul de contrast {fmt(exRatio)}:1.
                  </p>
                  <p className="mb-3 text-xs md:mb-4 md:text-sm lg:text-base">
                    Poți citi acest paragraf confortabil? Observi cât de greu sau ușor procesezi informația?
                  </p>
                  <p className="mb-4 text-xs lg:mb-6 lg:text-sm">
                    Acest text mai mic testează lizibilitatea pentru fonturi de dimensiuni reduse. Persoanele cu
                    probleme de vedere pot avea aici dificultăți mai mari.
                  </p>
                  <div className="border-t border-current pt-4 lg:pt-6">
                    <h4 className="text-sm font-bold md:text-base lg:text-lg">Test de viteză de citire</h4>
                    <p className="text-xs lg:text-sm">
                      Încearcă să citești acest text cât mai repede. Observi dacă un contrast slab te încetinește?
                    </p>
                  </div>
                </div>

                <div className="space-y-5 lg:space-y-6">
                  <div className="flex items-center gap-3 lg:gap-4">
                    <span className="text-2xl font-bold text-[#EE3D22] md:text-3xl lg:text-4xl">{fmt(exRatio)}:1</span>
                    <span className={`rounded px-3 py-1 text-xs font-bold text-[#0f0a1f] lg:text-sm ${exWcag.badge}`}>{exWcag.level}</span>
                  </div>
                  <div>
                    <h4 className="mb-1 text-sm font-semibold text-[#22d3ee] lg:text-base">Descriere</h4>
                    <p className="text-sm text-white/80 lg:text-base">{ex.description}</p>
                  </div>
                  <div>
                    <h4 className="mb-1 text-sm font-semibold text-[#22d3ee] lg:text-base">Lizibilitate</h4>
                    <p className="text-sm text-white/80 lg:text-base">{ex.readability}</p>
                  </div>
                  <div>
                    <h4 className="mb-1 text-sm font-semibold text-[#22d3ee] lg:text-base">Analogie</h4>
                    <p className="text-sm italic text-white/80 lg:text-base">{ex.analogy}</p>
                  </div>
                  <div>
                    <h4 className="mb-1 text-sm font-semibold text-[#22d3ee] lg:text-base">Cazuri de folosire</h4>
                    <p className="text-sm text-white/80 lg:text-base">{ex.useCases}</p>
                  </div>
                  <div>
                    <h4 className="mb-3 text-sm font-semibold text-[#22d3ee] lg:text-base">Culorile folosite</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Dot hex={ex.background} size={32} className="border-2 border-white/30" />
                        <div>
                          <p className="text-xs text-white/80 lg:text-sm">Fundal</p>
                          <p className="font-mono text-xs text-[#EE3D22]">{ex.background}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Dot hex={ex.foreground} size={32} className="border-2 border-white/30" />
                        <div>
                          <p className="text-xs text-white/80 lg:text-sm">Text</p>
                          <p className="font-mono text-xs text-[#EE3D22]">{ex.foreground}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* Calculator */}
            <Section
              id="calculator"
              title="Calculator de contrast"
              intro={<>Alege două culori și vezi imediat raportul de contrast și nivelul WCAG.</>}>
              <div className="grid divide-y divide-white/40 md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="px-2 py-6 md:px-8 md:py-4 lg:px-14">
                  <h3 className="mb-6 text-lg font-semibold text-[#22d3ee] md:text-xl lg:mb-8 lg:text-2xl">Culorile tale</h3>

                  <div className="mb-6 lg:mb-8">
                    <p className="mb-3 text-sm text-white/80 lg:text-base">Culoarea textului</p>
                    <div className="mb-2 flex items-center gap-3">
                      <input
                        type="color"
                        aria-label="Alege culoarea textului"
                        value={isHex(userForeground) ? userForeground : '#000000'}
                        onChange={(e) => setUserForeground(e.target.value)}
                        className={`h-12 w-12 shrink-0 cursor-pointer rounded-lg bg-transparent lg:h-16 lg:w-16 ${focus}`}
                      />
                      <input
                        type="text"
                        aria-label="Codul hex al culorii textului"
                        value={userForeground}
                        onChange={(e) => setUserForeground(e.target.value)}
                        className={`min-w-0 flex-1 rounded-lg bg-white/5 px-3 py-2 font-mono text-xs text-white lg:px-4 lg:py-3 lg:text-sm ${focus}`}
                        placeholder="#000000"
                      />
                    </div>
                    {isHex(userForeground) && (
                      <p className="text-xs text-white/70">Luminanța: {calculateLuminance(userForeground).toFixed(3)}</p>
                    )}
                  </div>

                  <div className="mb-6 lg:mb-8">
                    <p className="mb-3 text-sm text-white/80 lg:text-base">Culoarea fundalului</p>
                    <div className="mb-2 flex items-center gap-3">
                      <input
                        type="color"
                        aria-label="Alege culoarea fundalului"
                        value={isHex(userBackground) ? userBackground : '#ffffff'}
                        onChange={(e) => setUserBackground(e.target.value)}
                        className={`h-12 w-12 shrink-0 cursor-pointer rounded-lg bg-transparent lg:h-16 lg:w-16 ${focus}`}
                      />
                      <input
                        type="text"
                        aria-label="Codul hex al culorii fundalului"
                        value={userBackground}
                        onChange={(e) => setUserBackground(e.target.value)}
                        className={`min-w-0 flex-1 rounded-lg bg-white/5 px-3 py-2 font-mono text-xs text-white lg:px-4 lg:py-3 lg:text-sm ${focus}`}
                        placeholder="#ffffff"
                      />
                    </div>
                    {isHex(userBackground) && (
                      <p className="text-xs text-white/70">Luminanța: {calculateLuminance(userBackground).toFixed(3)}</p>
                    )}
                  </div>

                  <p className="mb-3 text-sm font-semibold text-[#EE3D22] lg:text-base">Preset-uri rapide</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => { setUserForeground('#000000'); setUserBackground('#ffffff'); }}
                      className={`rounded-lg px-3 py-2 text-xs lg:text-sm ${focus}`}
                      style={{ backgroundColor: '#ffffff', color: '#000000' }}>
                      Negru / Alb
                    </button>
                    <button
                      onClick={() => { setUserForeground('#ffffff'); setUserBackground('#000000'); }}
                      className={`rounded-lg px-3 py-2 text-xs lg:text-sm ${focus}`}
                      style={{ backgroundColor: '#000000', color: '#ffffff' }}>
                      Alb / Negru
                    </button>
                    <button
                      onClick={() => { setUserForeground('#0066cc'); setUserBackground('#ffffff'); }}
                      className={`rounded-lg px-3 py-2 text-xs lg:text-sm ${focus}`}
                      style={{ backgroundColor: '#ffffff', color: '#0066cc' }}>
                      Albastru / Alb
                    </button>
                    <button
                      onClick={() => { setUserForeground('#767676'); setUserBackground('#ffffff'); }}
                      className={`rounded-lg px-3 py-2 text-xs lg:text-sm ${focus}`}
                      style={{ backgroundColor: '#ffffff', color: '#767676' }}>
                      Gri / Alb
                    </button>
                  </div>
                </div>

                <div className="px-2 py-6 md:px-8 md:py-4 lg:px-14">
                  <h3 className="mb-6 text-lg font-semibold text-[#22d3ee] md:text-xl lg:mb-8 lg:text-2xl">Rezultatele analizei</h3>

                  <div className="mb-6 rounded-lg p-4 lg:mb-8 lg:p-6" style={{ backgroundColor: previewBg, color: previewFg }}>
                    <h4 className="mb-3 text-lg font-bold md:text-xl lg:text-2xl">Textul tău de test</h4>
                    <p className="mb-2 text-sm md:text-base lg:text-lg">Acest text folosește culorile pe care le-ai ales.</p>
                    <p className="mb-2 text-xs md:text-sm lg:text-base">Se citește ușor? Observi vreo oboseală vizuală?</p>
                    <p className="text-xs lg:text-sm">Acest text mai mic simulează etichete sau informații secundare.</p>
                  </div>

                  {calculatedRatio === null ? (
                    <p className="text-sm text-white/80 md:text-base lg:text-lg">Introdu două coduri hex valide, de forma #RRGGBB.</p>
                  ) : (
                    (() => {
                      const wcag = getWCAGLevel(calculatedRatio);
                      const analysis = getDetailedAnalysis(calculatedRatio);
                      return (
                        <div className="space-y-5 lg:space-y-6">
                          <div className="flex items-center gap-3 lg:gap-4">
                            <span className="text-2xl font-bold text-[#EE3D22] md:text-3xl lg:text-4xl">{fmt(calculatedRatio)}:1</span>
                            <span className={`text-base font-bold md:text-lg lg:text-xl ${wcag.text}`}>{wcag.level}</span>
                          </div>
                          <p className="text-sm text-white/80 lg:text-base">{wcag.description}</p>

                          <div className="space-y-3 text-sm text-white/80 lg:text-base">
                            <p><span className="font-semibold text-[#22d3ee]">Calitatea generală: </span>{analysis.quality}</p>
                            <p><span className="font-semibold text-[#22d3ee]">Accesibilitate: </span>{analysis.accessibility}</p>
                            <p><span className="font-semibold text-[#22d3ee]">Recomandări: </span>{analysis.recommendations}</p>
                          </div>

                          <div className="grid grid-cols-3 gap-4 text-center">
                            <div>
                              <p className="text-xs text-white/70">Text normal</p>
                              <p className={`text-base font-bold md:text-lg lg:text-xl ${calculatedRatio >= 4.5 ? 'text-green-400' : 'text-red-400'}`}>
                                {calculatedRatio >= 4.5 ? '✓' : '✗'}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-white/70">Text mare</p>
                              <p className={`text-base font-bold md:text-lg lg:text-xl ${calculatedRatio >= 3 ? 'text-green-400' : 'text-red-400'}`}>
                                {calculatedRatio >= 3 ? '✓' : '✗'}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-white/70">Nivel AAA</p>
                              <p className={`text-base font-bold md:text-lg lg:text-xl ${calculatedRatio >= 7 ? 'text-green-400' : 'text-yellow-400'}`}>
                                {calculatedRatio >= 7 ? '✓' : '○'}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>
              </div>
            </Section>

            {/* Instrumente */}
            <div>
              <div className="mt-14 md:mt-20 lg:mt-28">
                {/* era <h1>; pagina trebuie să aibă un singur <h1>, deci aici e <h2> */}
                <h2 className="my-5 text-lg font-bold text-[#EE22D3] md:text-xl lg:text-2xl">Instrumente și metode de testare</h2>
                <div className="grid gap-x-6 gap-y-6 md:grid-cols-2 lg:gap-x-12 lg:gap-y-8">
                  <div>
                    <h3 className="mb-2 text-base font-bold text-[#22d3ee] md:text-lg lg:text-xl">Metoda „Squint Test"</h3>
                    <p className="text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                      Închide parțial ochii când te uiți la design. Elementele importante trebuie să rămână vizibile.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-base font-bold text-[#22d3ee] md:text-lg lg:text-xl">Testul „5 secunde"</h3>
                    <p className="text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                      Utilizatorii trebuie să poată identifica și citi informațiile principale în 5 secunde.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-base font-bold text-[#22d3ee] md:text-lg lg:text-xl">Simularea daltonismului</h3>
                    <p className="text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                      Folosește simulatoare online sau filtre ca să vezi cum percep designul persoanele cu daltonism.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-base font-bold text-[#22d3ee] md:text-lg lg:text-xl">Testarea pe dispozitive</h3>
                    <p className="text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">
                      Ecranele diferite redau culorile diferit. Testează pe mai multe dispozitive și setări.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pasul următor */}
            <section className="text-left my-[4%]">
              <Btn variant="solid" to="/teorie/accesibilitate">
                Următoarea lecție: Accesibilitate cromatică
              </Btn>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}