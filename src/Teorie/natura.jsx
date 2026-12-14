import { useEffect } from 'react';
import { Link } from 'react-router-dom';

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | evidențieri = #EE3D22 | fundal = #0f0a1f

import primavara from '../Imagini/primavara.webp';
import vara from '../Imagini/vara.webp';
import toamna from '../Imagini/toamna.jpg';
import iarna from '../Imagini/iarna.png';
import ocean from '../Imagini/ocean.jfif';
import cameleon from '../Imagini/cameleon.jfif';
import paunul from '../Imagini/paunul.webp';
import fluturele from '../Imagini/fluturele.jpg';
import pestele from '../Imagini/pestele.jpg';

// ---------- Date ----------
const whyNature = [
  'Culorile din natură s-au format în milioane de ani, fiecare cu un rol precis',
  'Multe combinații sunt echilibrate și plăcute ochiului',
  'Peisajele se schimbă mereu, deci oferă inspirație nouă',
  'Natura are una dintre cele mai bogate palete de culori',
];

const naturalPrinciples = [
  'Camuflajul: animalele și plantele se potrivesc cu mediul lor',
  'Contrastul: atrage atenția, de exemplu o floare roșie printre frunze verzi',
  'Gradientele: trecerile line de la o culoare la alta, ca la apus',
  'Repetarea: aceleași culori revin și dau ritm și unitate',
];

const seasonalPalettes = [
  {
    season: 'Primăvara',
    link: primavara,
    imageAlt: 'Peisaj de primăvară cu flori de cireș și frunze verzi tinere',
    description: 'Renașterea și prospețimea',
    colors: [
      ['Verde tânăr → mugurii și frunzele tinere', '#90EE90'],
      ['Roz cireș → florile de cireș', '#FFB7C5'],
      ['Galben narcisă → primele flori de primăvară', '#FFFF99'],
      ['Violet liliac → florile de liliac', '#DDA0DD'],
    ],
    mood: 'Optimism, început nou, energie proaspătă',
  },
  {
    season: 'Vara',
    link: vara,
    imageAlt: 'Peisaj de vară cu câmp verde, cer albastru și maci roșii',
    description: 'Vitalitatea și abundența',
    colors: [
      ['Verde intens → frunzișul bogat', '#228B22'],
      ['Albastru cer → cerul senin de vară', '#87CEEB'],
      ['Galben solar → razele puternice de soare', '#FFD700'],
      ['Roșu mac → florile intense de mac', '#FF6347'],
    ],
    mood: 'Energie maximă, vitalitate, abundență',
  },
  {
    season: 'Toamna',
    link: toamna,
    imageAlt: 'Peisaj de toamnă cu frunze portocalii, roșii și aurii',
    description: 'Căldura și transformarea',
    colors: [
      ['Portocaliu ardent → frunzele de arțar', '#FF8C00'],
      ['Roșu vișiniu → frunzele viței-de-vie', '#800020'],
      ['Galben auriu → frunzele de mesteacăn', '#DAA520'],
      ['Maro bronz → scoarța copacilor', '#CD7F32'],
    ],
    mood: 'Nostalgie, căldură, maturitate',
  },
  {
    season: 'Iarna',
    link: iarna,
    imageAlt: 'Peisaj de iarnă cu zăpadă proaspătă și brazi verzi',
    description: 'Puritatea și liniștea',
    colors: [
      ['Alb pur → zăpada proaspătă', '#FFFAFA'],
      ['Albastru glacial → gheața și cerul de iarnă', '#B0E0E6'],
      ['Gri argintiu → ramurile înghețate', '#C0C0C0'],
      ['Verde brad → coniferii veșnic verzi', '#355E3B'],
    ],
    mood: 'Liniște, puritate, contemplare',
  },
];

// `link` = adresa web a pozei (URL direct către imagine); la fel la anotimpuri și la animale.
// Dacă `link` este gol sau poza nu se încarcă, se afișează automat un degrade din culorile paletei.
const ecosystems = [
  {
    name: 'Oceanul',
    description: 'Paletele infinite ale apelor',
    colors: [
      ['Albastru profund → adâncurile oceanului', '#003366'],
      ['Turcoaz tropical → apele limpezi de lângă mal', '#40E0D0'],
      ['Verde algă → algele și vegetația marină', '#50C878'],
      ['Alb spumă → spuma valurilor', '#F8F8FF'],
    ],
    characteristics: 'Gamă largă de albastre, de la cele închise ale adâncurilor la cele cristaline de lângă mal. Apa absoarbe mai repede roșul și portocaliul, iar albastrul ajunge cel mai adânc, de aceea marea pare albastră. Lângă țărm, apa puțin adâncă și nisipul deschis la culoare dau nuanțe de turcoaz, algele și planctonul pot adăuga tente de verde, iar spuma valurilor aduce pete de alb.',
    inspiration: 'Calmul adâncurilor și energia valurilor. Degradeul de la turcoaz la albastru închis este un model bun pentru fundaluri line și liniștitoare, iar albul spumei merge ca accent luminos pe albastrul profund. Paleta se potrivește pentru aplicații de relaxare, de călătorii sau de sănătate.',
    link: ocean,
    imageAlt: 'Ocean cu ape turcoaz și valuri albe lângă țărm',
  },
  {
    name: 'Pădurea',
    description: 'Simfonia verde și brună',
    colors: [
      ['Verde închis → coroanele dese ale copacilor', '#006400'],
      ['Verde frunză → frunzele luminate de soare', '#228B22'],
      ['Maro trunchi → trunchiurile copacilor', '#8B4513'],
      ['Bej pământ → solul și frunzele uscate', '#F5DEB3'],
    ],
    characteristics: 'Dominanța verdelui, cu accente calde de maro. Verdele are multe nuanțe: frunzele tinere sunt mai deschise, cele din coroanele dese mai închise, iar umbra adaugă tonuri aproape negre. Trunchiurile și solul aduc maro, iar lumina soarelui printre ramuri face pete aurii. Toamna, pădurea se umple de galben, portocaliu și roșu.',
    inspiration: 'Stabilitate, creștere și legătura cu pământul. Verdele împreună cu maroul dă o paletă caldă și sigură, potrivită pentru branduri eco, produse naturale și aplicații de wellness. Contrastul dintre verdele închis și bejul pământului ajută și la citirea textului.',
    link: 'https://populationconnection.org/wp-content/uploads/2026/03/paul-summers-ArtVJ-217Cw-unsplash-1620x1080.jpg',
    imageAlt: 'Pădure deasă cu frunziș verde și trunchiuri maronii',
  },
  {
    name: 'Deșertul',
    description: 'Paleta caldă a supraviețuirii',
    colors: [
      ['Nisip auriu → dunele de nisip', '#F4A460'],
      ['Portocaliu teracotă → argila și stâncile la apus', '#E2725B'],
      ['Roșu rocă → stâncile și canioanele', '#CD5C5C'],
      ['Verde cactus → cactușii și plantele rare', '#9CAF88'],
    ],
    characteristics: 'Tonuri calde și pământii, cu accente de verde. Nisipul, piatra și argila dau galben, portocaliu și roșu, iar soarele puternic de la prânz face culorile să pară spălate. La răsărit și la apus, dunele devin portocalii și roșiatice, cu umbre violete. Puținele plante, ca cactușii, aduc un verde cenușiu care iese în evidență pe fondul cald.',
    inspiration: 'Reziliență, adaptare și frumusețe în simplitate. Paleta caldă dă senzația de căldură și liniște, bună pentru branduri de călătorie, ceramică sau design de interior. Un accent mic de verde sau de albastru pe un fond de nisip atrage imediat privirea.',
    link: 'https://res.cloudinary.com/enchanting/q_70,f_auto,w_1024,h_683,c_fit/enchanting-web/2021/07/Namib-Wueste-Stillleben.jpg',
    imageAlt: 'Dune de nisip auriu într-un deșert',
  },
  {
    name: 'Tundra arctică',
    description: 'Paleta minimalistă a extremelor',
    colors: [
      ['Alb arctic → zăpada și gheața', '#F0F8FF'],
      ['Albastru glaciar → ghețarii și umbrele din zăpadă', '#4682B4'],
      ['Gri stâncă → rocile golașe', '#708090'],
      ['Verde lichen → lichenii și mușchii', '#ADDFAD'],
    ],
    characteristics: 'Paletă minimală, dominată de alb și albastru. Zăpada și gheața reflectă lumina, iar umbrele lor par albastre. Vara, solul se acoperă cu licheni și mușchi în verde, galben și ruginiu, iar rocile adaugă gri. La răsărit și la apus, cerul poate căpăta tonuri de roz și violet.',
    inspiration: 'Puritate, rezistență și frumusețe sobră. Puține culori și mult spațiu alb dau un design curat, potrivit pentru aplicații de tehnologie sau proiecte minimaliste. Un accent mic de verde lichen sau de albastru glaciar atrage ochiul fără să încarce pagina.',
    link: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKfHoq30WvBilHuQPz4foVopTojMj1S8200ttU8oej2_sBKyJSFOh0OJ0&s=10',
    imageAlt: 'Peisaj de tundră arctică acoperit de zăpadă și gheață',
  },
];

const adaptationExamples = [
  {
    animal: 'Cameleonul',
    link: cameleon,
    imageAlt: 'Cameleon verde cățărat pe o creangă',
    adaptation: 'Schimbarea culorii',
    description: 'Își schimbă culoarea mai ales ca să comunice cu alți cameleoni și ca să își regleze temperatura. Uneori schimbarea ajută și la camuflaj.',
    colors: [['Verde → frunză', '#4C9A2A'], ['Maro → scoarță', '#8B5A2B'], ['Galben → floare', '#F4D03F']],
    purpose: 'Cameleonii își schimbă culoarea mai ales ca să „vorbească” între ei: un mascul poate deveni mai strălucitor ca să impresioneze o femelă sau ca să arate altui mascul că nu vrea o ceartă. La unele specii, culoarea ajută și la reglarea temperaturii, pentru că nuanțele închise absorb mai multă căldură, iar cele deschise o reflectă. Uneori schimbarea îl ajută și să se camufleze, dar acesta nu este rolul ei principal.',
  },
  {
    animal: 'Păunul',
    link: paunul,
    imageAlt: 'Păun cu coada desfăcută în evantai',
    adaptation: 'Culoare prin structură (iridescență)',
    description: 'Culorile penelor se schimbă după unghiul din care le privești, pentru că lumina se împrăștie pe structuri foarte fine din pene. Masculul își desface coada ca să impresioneze femelele.',
    colors: [['Albastru metalic → gâtul și pieptul', '#1F6FB5'], ['Verde smarald → penele coadei', '#1B9E77'], ['Auriu → conturul petelor de pe pene', '#D4A017']],
    purpose: 'Penele din coada masculului îl ajută să fie ales de o femelă. Masculul își desface coada ca un evantai și o scutură, ca să sclipească în soare. Unele studii arată că femelele preferă cozile mai mari și mai strălucitoare, care pot fi un semn că masculul este sănătos. Pentru păun, culorile frumoase înseamnă șanse mai mari de a găsi o parteneră.',
  },
  {
    animal: 'Fluturele Morpho',
    link: fluturele,
    imageAlt: 'Fluture Morpho cu aripile albastre metalice',
    adaptation: 'Culoare prin structură (iridescență)',
    description: 'Aripile par de un albastru strălucitor nu din cauza unui pigment, ci pentru că solzii minusculi reflectă lumina albastră. Culoarea sclipește când fluturele zboară.',
    colors: [['Albastru electric → partea de sus a aripilor', '#2E6BFF'], ['Violet metalic → reflexiile de pe aripi', '#7A3CD1'], ['Negru → marginile aripilor', '#3A3A3A']],
    purpose: 'Albastrul aripilor se vede de departe, așa că fluturii Morpho se pot găsi și recunoaște între ei în pădurea deasă. Se crede că sclipirea ajută și la derutarea prădătorilor: când zboară, aripile clipesc albastru, iar când le strânge, partea de jos, maronie, îl face greu de observat, așa că prădătorul poate pierde urma fluturelui.',
  },
  {
    animal: 'Peștele mandarin',
    link: pestele,
    imageAlt: 'Pește mandarin cu corp albastru, dungi portocalii ondulate și fața verde-albăstruie',
    adaptation: 'Culori de avertizare',
    description: 'Culorile lui vii pot avertiza prădătorii. Pielea lui produce un mucus cu gust amar și miros neplăcut, așa că puțini prădători îl mănâncă.',
    colors: [
      ['Albastru → fundalul corpului', '#1E90FF'],
      ['Portocaliu → dungile ondulate', '#FF7A00'],
      ['Verde albăstrui → fața, cu dungi albastre', '#2BB5A0'],
      ['Roșu → ochii', '#D7263D'],
    ],
    purpose: 'Culorile vii pot fi un semnal de avertizare, ca și cum peștele ar spune: „nu mă mânca, am gust urât”. Mucusul de pe pielea lui miroase și are gust neplăcut, iar prădătorii pot învăța să îl evite. Oamenii de știință nu știu încă sigur la ce servesc culorile, dar îl fac foarte vizibil când se hrănește și când se împerechează. Se crede că masculii își arată culorile și în dansul de împerechere, la căderea serii, când dansează în fața femelelor.',
  },
];

const designInspiration = [
  {
    concept: 'Aurora boreală',
    colors: [['Verde fosfor → benzile verzi de lumină din cer', '#4ADE80'], ['Violet cosmic → marginile violete ale aurorei', '#A855F7'], ['Albastru intens → cerul nopții', '#2563EB']],
    application: 'Designuri futuriste, aplicații de tehnologie, branduri inovatoare. Verdele luminos pe un fond albastru închis dă impresia de energie și de viitor, de aceea merge bine la aplicații de tehnologie, la jocuri și la prezentări despre știință. Degradeul de la verde la violet se poate folosi la fundaluri, la butoane sau la logo-uri care trebuie să pară moderne și să se vadă bine pe ecran, mai ales într-un mod întunecat.',
  },
  {
    concept: 'Apus de soare',
    colors: [['Portocaliu ardent → soarele aproape de orizont', '#F97316'], ['Roz fucsia → norii luminați de apus', '#EC4899'], ['Violet profund → cerul care se întunecă', '#6D28D9']],
    application: 'Branduri romantice, aplicații lifestyle, design emoțional. Trecerea de la portocaliu la roz și la violet dă o atmosferă caldă și visătoare, potrivită pentru invitații, aplicații de meditație sau de jurnal și branduri de parfumuri sau de evenimente. Degradeul funcționează bine ca fundal, iar textul se citește mai ușor dacă este alb sau foarte deschis, mai ales pe partea violet.',
  },
  {
    concept: 'Recif de corali',
    colors: [['Turcoaz cristal → apa limpede din jurul recifului', '#22D3EE'], ['Coral vibrant → coralii', '#FB923C'], ['Galben tropical → peștii tropicali', '#FACC15']],
    application: 'Designuri tropicale, aplicații de călătorie, branduri de vară. Turcoazul rece împreună cu coralul și galbenul cald dă o paletă veselă și plină de viață, potrivită pentru afișe de vacanță, site-uri de agenții de turism, aplicații de înot sau de scufundări și produse de plajă. Turcoazul poate fi culoarea principală, iar coralul și galbenul se folosesc ca accente, la butoane sau la detalii care trebuie observate.',
  },
  {
    concept: 'Pădure în ceață',
    colors: [['Verde smarald → copacii din depărtare', '#059669'], ['Gri argintiu → ceața dintre copaci', '#9CA3AF'], ['Alb perlat → lumina blândă a dimineții', '#FFFFFF']],
    application: 'Designuri minimale, aplicații de wellness, branduri eco. Verdele estompat, griul și albul dau o paletă liniștită, cu puțin contrast, potrivită pentru aplicații de relaxare, de yoga sau de somn, pentru site-uri de produse naturale și pentru ambalaje ecologice. Se lasă mult spațiu liber, iar verdele smarald se folosește doar la titluri sau la butoane, ca să iasă în evidență.',
  },
];

// ---------- Componente ----------
// SEO: titlu, meta, canonical, Open Graph și date structurate
const SITE_LANG = 'ro';

// Creează sau actualizează un tag din <head> și întoarce funcția care îl readuce la starea inițială
const upsert = (tag, key, keyValue, attr, value) => {
  let el = document.head.querySelector(`${tag}[${key}="${keyValue}"]`);
  const created = !el;
  if (created) {
    el = document.createElement(tag);
    el.setAttribute(key, keyValue);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute(attr);
  el.setAttribute(attr, value);

  return () => {
    if (created) el.remove();
    else if (previous !== null) el.setAttribute(attr, previous);
  };
};

const Seo = ({ title, description, image, imageAlt = '' }) => {
  useEffect(() => {
    const { origin, pathname } = window.location;
    const url = origin + pathname;
    const imageUrl = image ? new URL(image, origin).href : null;

    const previousTitle = document.title;
    const previousLang = document.documentElement.lang;
    document.title = title;
    document.documentElement.lang = SITE_LANG;

    const meta = (key, name, content) => upsert('meta', key, name, 'content', content);

    const undo = [
      meta('name', 'description', description),
      upsert('link', 'rel', 'canonical', 'href', url),
      meta('property', 'og:type', 'article'),
      meta('property', 'og:locale', 'ro_RO'),
      meta('property', 'og:title', title),
      meta('property', 'og:description', description),
      meta('property', 'og:url', url),
      meta('name', 'twitter:card', imageUrl ? 'summary_large_image' : 'summary'),
      meta('name', 'twitter:title', title),
      meta('name', 'twitter:description', description),
    ];

    if (imageUrl) {
      undo.push(
        meta('property', 'og:image', imageUrl),
        meta('property', 'og:image:alt', imageAlt),
        meta('name', 'twitter:image', imageUrl),
      );
    }

    // Date structurate (schema.org), ca motoarele de căutare să înțeleagă că e o lecție
    const jsonLd = document.createElement('script');
    jsonLd.type = 'application/ld+json';
    jsonLd.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: title,
      description,
      url,
      inLanguage: SITE_LANG,
      learningResourceType: 'Lecție',
      isAccessibleForFree: true,
      ...(imageUrl && { image: imageUrl }),
    });
    document.head.appendChild(jsonLd);

    return () => {
      undo.forEach((restore) => restore());
      jsonLd.remove();
      document.title = previousTitle;
      document.documentElement.lang = previousLang;
    };
  }, [title, description, image, imageAlt]);

  return null;
};

const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

const toTop = () => window.scrollTo(0, 0);

const Dot = ({ hex, size = 32, className = '' }) => (
  <span
    aria-hidden="true"
    className={`inline-block shrink-0 rounded-full ${className}`}
    style={{ backgroundColor: hex, width: size, height: size }}
  />
);

const Bullet = ({ color }) => (
  <span
    aria-hidden="true"
    className="mt-2.5 h-2 w-2 shrink-0 rounded-full"
    style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
  />
);

const Gold = ({ children }) => <strong className="font-semibold text-white">{children}</strong>;

const Section = ({ id, title, intro, children }) => (
  <section id={id} aria-labelledby={`${id}-titlu`} className="mb-32">
    <div className="mx-auto mb-16">
      <h2 id={`${id}-titlu`} className="mb-6 text-xl font-bold text-[#EE22D3] md:text-3xl">{title}</h2>
      <p className="text-lg leading-relaxed text-white md:text-xl">{intro}</p>
    </div>
    {children}
  </section>
);

const Callout = ({ title, children }) => (
  <div className="mx-auto mt-20 border border-white/40 p-10 md:p-12">
    <h3 className="mb-6 text-2xl font-semibold text-[#22d3ee]">{title}</h3>
    {children}
  </div>
);

const P = ({ children, className = '' }) => (
  <p className={`text-lg leading-relaxed text-white ${className}`}>{children}</p>
);

const grid2 = 'grid grid-cols-1 gap-x-0 gap-y-16 sm:grid-cols-2';
const colLines2 = 'border-t sm:border-t-0 sm:border-r sm:[&:nth-child(2n)]:border-r-0 last:!border-r-0';

const Col = ({ children }) => (
  <div className={`border-white/40 px-6 py-10 md:px-10 md:py-4 ${colLines2}`}>{children}</div>
);

const ColTitle = ({ children }) => (
  <h3 className="mb-2 text-2xl font-bold text-[#22d3ee]">{children}</h3>
);

const Label = ({ children }) => (
  <p className="mb-1 mt-6 text-lg font-semibold text-[#EE3D22]">{children}</p>
);

const ColorRow = ({ hex, name, note }) => (
  <li className="flex items-start gap-4">
    <Dot hex={hex} size={28} className="mt-0.5" />
    <span className="text-lg text-white">
      <span className="font-semibold text-white">
        {name.split(' → ').map((part, i) => (
          <span key={part}>
            {i > 0 && <span className="mx-2 text-[#22d3ee]" aria-hidden="true">→</span>}
            {part}
          </span>
        ))}
      </span>
      {note && <span className="block text-base text-white">{note}</span>}
    </span>
  </li>
);

const ColorList = ({ colors }) => (
  <ul className="space-y-4">
    {colors.map(([name, hex, note]) => (
      <ColorRow key={name} hex={hex} name={name} note={note} />
    ))}
  </ul>
);

const BulletList = ({ title, items }) => (
  <div className="px-6 py-10 md:px-14 md:py-4">
    <h3 className="mb-8 text-2xl font-semibold text-[#22d3ee]">{title}</h3>
    <ul className="space-y-5 text-lg leading-relaxed text-white">
      {items.map((item, i) => (
        <li key={item} className="flex items-start gap-4">
          <Bullet color={['#EE3D22', '#22d3ee', '#EE22D3'][i % 3]} />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const EcoRow = ({ children, link, imageAlt, colors }) => (
  <article className="grid grid-cols-1 items-center gap-10 border-t border-white/40 px-6 py-12 first:border-t-0 md:grid-cols-2 md:gap-16 md:px-10">
    <div>{children}</div>
    <div
      className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/40"
      style={{ background: `linear-gradient(to right, ${colors.map((c) => c[1]).join(', ')})` }}>
      {link && (
        <img
          src={link}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
        />
      )}
    </div>
  </article>
);

// ---------- Pagina ----------
const ColorsInNaturePage = () => (
  <div className="relative mx-auto min-h-screen w-[95%] overflow-hidden bg-[#0f0a1f]">
    <Seo
      title="Culorile în natură: palete și inspirație pentru design"
      description="Descoperă paletele anotimpurilor și ecosistemelor, cum folosesc animalele culoarea și cum le aplici în design."
      image={primavara}
      imageAlt="Peisaj de primăvară cu flori de cireș"
    />
    <div className="relative z-10 px-4">
      <header className="mx-auto w-full px-4 pb-24 pt-24 text-center">
        <div className="mb-12 text-left">
          <Link
            to="/teorie"
            onClick={toTop}
            className={`inline-block rounded-lg border border-[#22d3ee]/60 px-4 py-2 text-[#22d3ee] ${focus}`}>
            Înapoi la Teorie
          </Link>
        </div>
        <h1 className="mb-8 text-3xl font-bold text-[#EE22D3] md:text-5xl">Culorile în natură</h1>
        <p className="ml-[10%] text-left text-xl leading-relaxed text-albastru-deschis md:text-2xl">
          Explorează paleta naturii și învață de la cele mai frumoase combinații de culori,
          create de-a lungul <Gold>milioanelor de ani</Gold>.
        </p>
      </header>

      <main className="mx-auto">
        <Section
          id="intro"
          title="Natura: maestrul designului"
          intro="Natura folosește culorile cu un scop: unele ajută florile să atragă insectele, altele ajută animalele să se ascundă sau să avertizeze. Designerii și artiștii se inspiră de mult din ea, pentru că multe combinații din natură sunt echilibrate și plăcute ochiului.">
          <div className="grid divide-y divide-white/40 md:grid-cols-2 md:divide-x md:divide-y-0">
            <BulletList title="De ce să învățăm de la natură?" items={whyNature} />
            <BulletList title="Principii naturale" items={naturalPrinciples} />
          </div>

          <Callout title="De unde vin culorile din natură">
            <P className="mb-6">
              Culorile apar în natură în două feluri. Prima sunt <Gold>pigmenții</Gold>, adică substanțe colorate: de exemplu, clorofila face frunzele verzi.
            </P>
            <P>
              A doua sunt <Gold>culorile prin structură</Gold>: suprafețe foarte fine, mult mai mici decât un fir de păr, care împrăștie lumina și o fac să pară colorată. Așa se explică albastrul strălucitor al aripilor fluturelui Morpho sau culorile schimbătoare ale penelor de păun.
            </P>
          </Callout>
        </Section>

        <Section
          id="seasons"
          title="Paletele anotimpurilor"
          intro="Natura își schimbă culorile de patru ori pe an, iar fiecare anotimp are propria paletă, ca un tablou diferit. Primăvara vedem verde fraged și flori delicate, vara culori puternice și strălucitoare, toamna frunze aurii și roșiatice, iar iarna alb și albastru deschis. Aceste combinații ne influențează și starea de spirit: de exemplu, culorile calde ale toamnei ne pot da senzația de căldură și liniște, iar albul zăpezii ne face să ne gândim la calm și curățenie.">
          <div>
            {seasonalPalettes.map((s) => (
              <EcoRow key={s.season} link={s.link} imageAlt={s.imageAlt} colors={s.colors}>
                <ColTitle>{s.season}</ColTitle>
                <p className="mb-6 text-lg text-white">{s.description}</p>
                <ColorList colors={s.colors} />
                <Label>Atmosfera</Label>
                <p className="text-lg text-white">{s.mood}</p>
              </EcoRow>
            ))}
          </div>
        </Section>

        <Section
          id="ecosystems"
          title="Ecosisteme și paletele lor"
          intro="Un ecosistem este un loc din natură în care plantele, animalele și mediul (apa, pământul, clima) trăiesc împreună, de exemplu oceanul, pădurea sau deșertul. Fiecare ecosistem are propria paletă de culori, iar culorile se potrivesc între ele și cu viețuitoarele de acolo: peștii din ocean au adesea nuanțe de albastru și argintiu, ca să se piardă în apă, iar animalele din deșert au adesea culori de nisip, ca să se ascundă mai ușor de prădători.">
          <div>
            {ecosystems.map((e) => (
              <EcoRow key={e.name} link={e.link} imageAlt={e.imageAlt} colors={e.colors}>
                <ColTitle>{e.name}</ColTitle>
                <p className="mb-6 text-lg text-white">{e.description}</p>
                <ColorList colors={e.colors} />
                <Label>Caracteristici</Label>
                <p className="text-lg text-white">{e.characteristics}</p>
                <Label>Inspirație</Label>
                <p className="text-lg text-white">{e.inspiration}</p>
              </EcoRow>
            ))}
          </div>
        </Section>

        <Section
          id="adaptation"
          title="Adaptarea cromatică"
          intro="Animalele folosesc culoarea ca pe un limbaj și ca pe o armă de apărare: unele își schimbă culoarea ca să comunice sau ca să nu li se facă prea cald, altele au culori vii ca să avertizeze că sunt periculoase sau neplăcute la gust, iar altele au culori strălucitoare ca să atragă un partener. Culorile pot veni din substanțe colorate (pigmenți) sau din structuri foarte fine care împrăștie lumina. Iată patru exemple celebre.">
          <div>
            {adaptationExamples.map((a) => (
              <EcoRow key={a.animal} link={a.link} imageAlt={a.imageAlt} colors={a.colors}>
                <ColTitle>{a.animal}</ColTitle>
                <p className="mb-4 text-lg font-semibold text-[#EE3D22]">{a.adaptation}</p>
                <p className="mb-6 text-lg leading-relaxed text-white">{a.description}</p>
                <ColorList colors={a.colors} />
                <Label>Scop</Label>
                <p className="text-lg text-white">{a.purpose}</p>
              </EcoRow>
            ))}
          </div>
        </Section>

        <Section
          id="inspiration"
          title="Inspirație pentru design"
          intro="Fenomenele naturale pot deveni palete pentru proiecte: se alege un peisaj care place, de exemplu un apus de soare sau o pădure în ceață, se notează culorile lui principale (de obicei trei sau patru), iar apoi aceste culori se folosesc împreună într-un desen, într-un afiș sau pe un site. Fiindcă aceste culori apar împreună în natură, combinația lor arată de obicei echilibrată și plăcută ochiului.">
          <div className={grid2}>
            {designInspiration.map((d) => (
              <Col key={d.concept}>
                <ColTitle>{d.concept}</ColTitle>
                <div
                  className="mb-6 mt-4 h-12 w-full"
                  style={{ background: `linear-gradient(to right, ${d.colors.map((c) => c[1]).join(', ')})` }}
                  role="img"
                  aria-label={`Degrade între ${d.colors.map((c) => c[0].split(' → ')[0]).join(', ')}`}
                />
                <ColorList colors={d.colors} />
                <Label>Aplicații</Label>
                <p className="text-lg text-white">{d.application}</p>
              </Col>
            ))}
          </div>
        </Section>

        <section aria-labelledby="recapitulare-titlu" className="mb-[5%] text-left">
          <h2 id="recapitulare-titlu" className="mb-6 text-3xl font-bold text-[#EE22D3]">Recapitulare</h2>
          <p className="mb-12 text-lg leading-loose text-white">
            Natura rămâne cel mai bun profesor de culori. Observându-i paletele, putem crea desene și designuri care arată bine
            și se potrivesc cu felul în care vedem noi culorile.
          </p>
          <div className="flex flex-col gap-6 sm:flex-row">
            <Link
              to="/quiz"
              onClick={toTop}
              className={`rounded-xl bg-[#EE3D22] px-6 py-3 text-center font-semibold text-white shadow-lg ${focus}`}>
              Felicitări! Să trecem la Quizz-uri
            </Link>
          </div>
        </section>
      </main>
    </div>
  </div>
);

export default ColorsInNaturePage;