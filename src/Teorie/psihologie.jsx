import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | evidențieri = alb / auriu (#EE3D22) | fundal = #0f0a1f
// Responsive: telefon (implicit) < tabletă (md:) < desktop (lg:)

// ---------- Date ----------
const emotionalColors = [
  {
    name: 'Roșu',
    hex: '#E53935',
    emotions: ['Energie', 'Pasiune', 'Pericol'],
    description:
      'Roșul e culoarea sângelui și a focului, deci o asociem repede cu iubirea, dar și cu pericolul.',
    psychEffect:
      'Se observă foarte ușor, de aceea e folosit la semnele de avertizare și la butoanele de oprire.',
    culture: 'În China simbolizează norocul și sărbătoarea.',
  },
  {
    name: 'Portocaliu',
    hex: '#FB8C00',
    emotions: ['Căldură', 'Entuziasm', 'Joacă'],
    description:
      'Amintește de soare, de foc și de fructe coapte, așa că pare o culoare prietenoasă.',
    psychEffect:
      'Atrage atenția fără să pară atât de agresiv ca roșul, de aceea apare des în reclame și în veste de siguranță.',
    culture: 'În hinduism, șofranul (un portocaliu intens) este o culoare sacră.',
  },
  {
    name: 'Galben',
    hex: '#FDD835',
    emotions: ['Bucurie', 'Optimism', 'Atenție'],
    description:
      'E culoarea soarelui, de aceea o asociem cu zile senine și cu voia bună.',
    psychEffect:
      'E culoarea care se vede cel mai ușor de la distanță, motiv pentru care autobuzele școlare din SUA sunt galbene.',
    culture: 'În China imperială, galbenul era culoarea împăraților.',
  },
  {
    name: 'Verde',
    hex: '#43A047',
    emotions: ['Liniște', 'Natură', 'Prospețime'],
    description:
      'Verdele ne amintește de plante, păduri și iarbă, deci de natură.',
    psychEffect:
      'Timpul petrecut în natură reduce stresul, iar verdele ne amintește de ea. Efectul vine mai mult din natură decât din culoarea în sine.',
    culture: 'În islam, verdele are o semnificație religioasă importantă.',
  },
  {
    name: 'Albastru',
    hex: '#1E88E5',
    emotions: ['Calm', 'Încredere', 'Seninătate'],
    description:
      'Îl asociem cu cerul senin și cu apa curată. În sondaje, e des numit culoarea favorită.',
    psychEffect:
      'Mulți îl consideră relaxant, dar lumina albastră a ecranelor seara poate întârzia somnul.',
    culture: 'În Turcia și în Grecia, amuletele albastre sunt purtate împotriva „ochiului rău".',
  },
  {
    name: 'Violet',
    hex: '#8E24AA',
    emotions: ['Creativitate', 'Mister', 'Lux'],
    description:
      'Violetul apare rar în natură, așa că pare special și neobișnuit.',
    psychEffect:
      'Odinioară pigmentul violet era foarte scump, de aceea a ajuns să fie asociat cu regii și cu luxul.',
    culture: 'În unele țări, de exemplu în Thailanda, violetul e legat și de doliu',
  }
];
const funFacts = [
  {
    icon: '⚡',
    fact: 'Creierul poate recunoaște o imagine în aproximativ 13 milisecunde',
    detail: 'Un studiu MIT din 2014 a măsurat viteza de identificare a imaginilor, nu doar a culorilor.',
  },
 
   {
    icon: '🔵',
    fact: 'Albastrul a ieșit culoarea favorită în toate cele 10 țări dintr-un sondaj din 2015',
    detail: 'Sondajul YouGov a inclus peste 10.000 de oameni de pe patru continente. Cercetătorii explică preferința prin asocierea albastrului cu lucruri plăcute: cerul senin și apa curată (teoria „valenței ecologice").',
  },
   {
    icon: '🍽️',
    fact: 'Culoarea farfuriei poate schimba gustul mâncării',
    detail: 'Într-un experiment din 2013 (Piqueras-Fiszman și colegii), un desert cu cremă de căpșuni a fost considerat mai dulce și mai intens pe o farfurie albă decât pe una neagră. Un alt studiu (Harrar și colegii, 2011) a arătat că aceeași cafea pare mai intensă într-o cană albă decât într-una transparentă.',
  },

  {
    icon: '🌈',
    fact: 'Ochiul uman poate distinge milioane de culori',
    detail: 'Estimarea frecventă este de până la aproximativ 10 milioane de nuanțe. Nu există un număr exact.',
  },
 {
    icon: '🎨',
    fact: 'Amestecul luminii și amestecul vopselelor dau rezultate opuse',
    detail: 'Dacă amesteci lumină roșie, verde și albastră, obții alb (cum fac ecranele). Dacă amesteci multe vopsele, obții o culoare închisă, pentru că fiecare pigment absoarbe o parte din lumină.',
  },
  
  {
    icon: '🌈',
    fact: 'Curcubeul are o infinitate de culori, dar noi îi numim doar șapte',
    detail: 'Lumina albă se desparte continuu în nuanțe. Cele șapte culori (roșu, portocaliu, galben, verde, albastru, indigo, violet) sunt o convenție, atribuită lui Isaac Newton.',
  },
  {
    icon: '👗',
    fact: 'Aceeași poză, culori diferite: „rochia" care a împărțit internetul',
    detail: 'În 2015, mii de oameni s-au certat dacă o rochie e albastru cu negru sau alb cu auriu. Creierul „corectează" culorile în funcție de lumina pe care crede că o are poza, iar fiecare om o interpretează diferit.',
  },
   {
    icon: '👁️',
    fact: 'Daltonismul roșu-verde este mai frecvent la bărbați',
    detail: 'Aproximativ 8% dintre bărbații de origine europeană și 0,5% dintre femei, deoarece genele implicate sunt pe cromozomul X.',
  },
];

const personalityColors = [
  {
    color: 'Roșu',
    hex: '#FF0000',
    personality: 'Liderul Natural',
    traits: ['Confident', 'Dinamic', 'Competitiv', 'Pasional'],
    description: 'Ești o persoană de acțiune care nu se teme să preia controlul.',
    careers: ['CEO', 'Antreprenor', 'Avocat', 'Chirurg'],
  },
  {
    color: 'Albastru',
    hex: '#0066CC',
    personality: 'Diplomaticul',
    traits: ['Loial', 'Stabil', 'Înțelegător', 'Pacinic'],
    description: 'Preferi armonia și ești cel la care oamenii vin pentru sfaturi.',
    careers: ['Psiholog', 'Mediator', 'Contabil', 'Inginer'],
  },
  {
    color: 'Verde',
    hex: '#00AA00',
    personality: 'Pacificatorul',
    traits: ['Echilibrat', 'Înțelept', 'Calm', 'Empatic'],
    description: 'Ești centrul stabil al grupului și iubești natura.',
    careers: ['Terapeut', 'Medic', 'Profesor', 'Ecologist'],
  },
  {
    color: 'Galben',
    hex: '#FFD700',
    personality: 'Creativul',
    traits: ['Optimist', 'Spontan', 'Creativ', 'Comunicativ'],
    description: 'Aduci bucurie oriunde mergi și ai idei neobișnuite.',
    careers: ['Artist', 'Designer', 'Jurnalist', 'Comedian'],
  },
  {
    color: 'Violet',
    hex: '#8A2BE2',
    personality: 'Vizionarul',
    traits: ['Intuitiv', 'Spiritual', 'Independent', 'Misterios'],
    description: 'Ești deep thinker și îți place să explorezi misterele vieții.',
    careers: ['Filosof', 'Artist', 'Cercetător', 'Scriitor'],
  },
  {
    color: 'Portocaliu',
    hex: '#FF8C00',
    personality: 'Aventurierul',
    traits: ['Entuziast', 'Social', 'Aventuros', 'Prietenos'],
    description: 'Îți place să încerci lucruri noi și să îi faci pe alții să râdă.',
    careers: ['Ghid turistic', 'Event planner', 'Sales', 'Antrenor'],
  },
];

const synesthesiaExamples = [
  { type: 'Chromesthesia', description: 'Sunetele au culori', example: 'Do = roșu, Re = portocaliu, Mi = galben' },
  { type: 'Lexical-gustatory', description: 'Cuvintele au gusturi', example: '"John" gustă ca ciocolata, "Emily" ca căpșunile' },
  { type: 'Spatial sequence', description: 'Numerele au culori', example: '1 = alb, 2 = albastru, 3 = verde' },
];

const culturalMeanings = [
  {
    color: 'Roșu',
    hex: '#FF0000',
    meanings: {
      Asia: 'Noroc, prosperitate, fericire (China)',
      Occident: 'Pasiune, dragoste, pericol',
      India: 'Puritate, fertilitate (sari roșii)',
      Africa: 'Moarte, doliu (anumite triburi)',
    },
  },
  {
    color: 'Alb',
    hex: '#FFFFFF',
    meanings: {
      Occident: 'Inocență, puritate, căsătorie',
      Asia: 'Moarte, doliu (China, Japonia)',
      India: 'Pace, spiritualitate',
      'Orientul Mijlociu': 'Puritate, lux',
    },
  },
  {
    color: 'Negru',
    hex: '#000000',
    meanings: {
      Occident: 'Eleganță, formalitate, doliu',
      Africa: 'Masculinitate, maturitate',
      Asia: 'Carieră, cunoaștere (China)',
      General: 'Putere, autoritate, mister',
    },
  },
];

const colorMoods = {
  '#FF0000': { mood: 'Energic și Motivat', emoji: '⚡', desc: 'Ești gata să cucerești lumea!' },
  '#0066CC': { mood: 'Calm și Concentrat', emoji: '🧘', desc: 'Minte limpede și gândire clară' },
  '#00AA00': { mood: 'Echilibrat și Zen', emoji: '🌱', desc: 'În armonie cu tine și natura' },
  '#FFD700': { mood: 'Optimist și Creativ', emoji: '☀️', desc: 'Plin de idei și energie pozitivă' },
  '#8A2BE2': { mood: 'Introspectiv și Spiritual', emoji: '🔮', desc: 'Conectat cu latura profundă' },
  '#FF8C00': { mood: 'Prietenos și Aventuros', emoji: '🎈', desc: 'Gata de noi experiențe' },
};

const moodCalculator = (selectedColors) =>
  colorMoods[selectedColors[selectedColors.length - 1]] || colorMoods['#0066CC'];

const chunk = (arr, n) => {
  const rows = [];
  for (let i = 0; i < arr.length; i += n) rows.push(arr.slice(i, i + n));
  return rows;
};


const Tint = ({ hex, children }) => <span style={{ color: hex }}>{children}</span>;

const buyingItems = [
  {
    hex: '#E53935',
    color: 'Roșu',
    context: 'în magazine',
    text: 'Roșul se observă foarte repede, de aceea apare pe afișele de reduceri. Este asociat cu energia și cu urgența.',
    research: 'Cercetătorii (Labrecque & Milne, 2012) au arătat că mărcile roșii sunt percepute ca „pline de energie". Nu s-a dovedit însă că roșul te face să cumperi mai mult.',
  },
  {
    hex: '#1E88E5',
    color: 'Albastru',
    context: 'la bănci',
    text: 'Multe bănci folosesc albastru, pentru că oamenii îl asociază cu calmul și cu seriozitatea.',
    research: 'Mărcile albastre sunt percepute ca „competente" și de încredere. Parțial e și tradiție: băncile copiază unele de la altele.',
  },
  {
    hex: '#43A047',
    color: 'Verde',
    context: 'la produsele eco',
    text: 'Verdele ne trimite cu gândul la natură, așa că apare pe produsele care se declară ecologice.',
    research: 'Atenție: unele firme folosesc verdele ca să pară ecologice fără să fie. Se numește „greenwashing", citește mereu ce scrie pe etichetă, nu te uita doar la culoare.',
  },
];

const workItems = [
  {
    hex: '#E53935',
    color: 'Roșu',
    context: 'pentru atenția la detalii',
    text: 'Într-un experiment, oamenii care au lucrat pe fundal roșu au făcut mai bine sarcini precum corectarea unui text sau memorarea unor liste.',
    research: 'Mehta & Zhu (2009). Explicația propusă: roșul ne face mai atenți, ca la un semnal de avertizare.',
  },
  {
    hex: '#1E88E5',
    color: 'Albastru',
    context: 'pentru idei creative',
    text: 'În același experiment, fundalul albastru a ajutat mai mult la sarcinile creative, de exemplu să găsești idei noi sau să te gândești la utilizări neobișnuite pentru un obiect.',
    research: 'Autorii spun că albastrul ne face să ne simțim mai liberi și mai relaxați. Efectul e mic și a fost testat mai ales pe ecrane.',
  },
  {
    hex: '#43A047',
    color: 'Verde',
    context: 'pentru odihna ochilor',
    text: 'Plantele și spațiile verzi ne ajută să ne refacem atenția după multe ore de studiu.',
    research: 'Cercetările despre „refacerea atenției" (Kaplan, anii 1990) vorbesc despre natură în general. Cel mai bun efect îl are o pauză afară, nu doar un perete verde.',
  },
];

const ItemList = ({ items }) => (
  <div className="space-y-6">
    {items.map((item) => (
      <div key={item.color + item.context}>
        <Label>
          <span style={{ color: item.hex }}>
            {item.color} {item.context}
          </span>
        </Label>
        <p className="mb-2 text-sm text-white/80 md:text-base">{item.text}</p>
        <p className="text-xs leading-relaxed text-white/60 md:text-sm">
          <span className="font-semibold" style={{ color: item.hex }}>
            Ce spune cercetarea:{' '}
          </span>
          {item.research}
        </p>
      </div>
    ))}
  </div>
);
// ---------- Componente (aceleași ca la pagina de accesibilitate) ----------
const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

// grile cu coloane separate prin linii
const grid2 = 'grid divide-y divide-white/40 md:grid-cols-2 md:divide-x md:divide-y-0';
const grid3 = 'grid divide-y divide-white/40 md:grid-cols-3 md:divide-x md:divide-y-0';
const grid4 =
  'grid divide-y divide-white/40 md:grid-cols-2 md:gap-x-8 md:gap-y-10 md:divide-y-0 lg:grid-cols-4 lg:gap-0 lg:divide-x';
const nextRow = 'mt-10 border-t border-white/40 pt-10';

const Btn = ({ onClick, variant = 'outline', children, disabled = false }) => {
  const styles = {
    outline: 'rounded-lg border border-[#22d3ee]/60 px-3 py-1.5 text-[#22d3ee] md:px-4 md:py-2',
    selected: 'rounded-lg border border-[#22d3ee] bg-[#22d3ee] px-3 py-1.5 text-[#0f0a1f] md:px-4 md:py-2',
    solid: 'rounded-xl bg-[#EE3D22] px-4 py-2 text-white shadow-lg md:px-6 md:py-3',
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`text-sm font-semibold md:text-base ${styles[variant]} ${focus}`}>
      {children}
    </button>
  );
};

const Card = ({ children, className = '' }) => (
  <div className={`rounded-2xl border ${className}`}>{children}</div>
);

const Dot = ({ hex, size = 32, className = '' }) => (
  <span
    className={`inline-block shrink-0 rounded-full ${className}`}
    style={{ backgroundColor: hex, width: size, height: size }}
  />
);

// punct de listă, cu strălucire în culoarea lui
const Bullet = ({ color }) => (
  <span
    className="mt-1.5 h-2 w-2 shrink-0 rounded-full lg:mt-2.5"
    style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
  />
);

const Gold = ({ children }) => <strong className="font-semibold text-white">{children}</strong>;

// titlu de secțiune = magenta (intro este opțional)
const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mb-16 md:mb-24 lg:mb-32">
    <div className="mx-auto my-[4%]">
      <h2 className="mb-4 text-base font-bold text-[#EE22D3] md:text-xl lg:mb-6 lg:text-2xl">{title}</h2>
      {intro && <p className="text-sm leading-relaxed text-white md:text-base lg:text-xl">{intro}
        
        </p>}
    </div>
    {children}
  </section>
);

// casetă cu margine subțire
const Callout = ({ title, children }) => (
  <Card className="mx-auto mt-12 rounded-none border-white/40 p-6 md:mt-16 md:p-10 lg:mt-20 lg:p-12">
    <h3 className="mb-4 text-lg font-semibold text-[#22d3ee] md:text-xl lg:mb-6 lg:text-2xl">{title}</h3>
    {children}
  </Card>
);

// subtitlu = cyan
const SubHeading = ({ children, color = '#22d3ee' }) => (
  <h2 className="mb-6 text-left text-lg font-semibold md:mb-8 md:text-xl lg:mb-12 lg:text-2xl" style={{ color }}>
    {children}
  </h2>
);

// text de paragraf
const Txt = ({ children, className = '' }) => (
  <p className={`text-sm leading-relaxed text-white/90 md:text-base lg:text-lg ${className}`}>{children}</p>
);

// etichetă mică
const Label = ({ children }) => <p className="mb-1 text-sm font-semibold text-[#EE3D22]">{children}</p>;

// "pastilă" cu margine, fără fundal
const Chip = ({ children }) => (
  <span className="rounded-full border border-white/40 px-3 py-1 text-xs text-white/80 md:text-sm">{children}</span>
);

// coloană (narrow = pentru grilele cu 3-4 coloane)
const Col = ({ children, narrow = false }) => (
  <div className={narrow ? 'px-2 py-6 md:px-6 lg:px-8 lg:py-4' : 'px-2 py-6 md:px-8 md:py-4 lg:px-14'}>{children}</div>
);

const ColTitle = ({ children }) => (
  <h3 className="mb-4 text-lg font-bold text-[#22d3ee] md:text-xl lg:text-2xl">{children}</h3>
);

const BulletList = ({ items }) => (
  <ul className="space-y-3 text-sm text-white/80 md:text-base lg:text-lg">
    {items.map((item, i) => (
      <li key={i} className="flex items-start gap-3 lg:gap-4">
        <Bullet color={['#EE3D22', '#22d3ee', '#EE22D3'][i % 3]} />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);


// ---------- SEO ----------
const SEO_TITLE = 'Psihologia culorilor: emoții, comportament și marketing';
const SEO_DESCRIPTION = 'Descoperă cum ne influențează culorile emoțiile și alegerile, ce înseamnă în diferite culturi și cum sunt folosite în marketing.';

function useSeo() {
  useEffect(() => {
    const url = window.location.origin + window.location.pathname;
    const previousTitle = document.title;
    const previousLang = document.documentElement.lang;
    document.title = SEO_TITLE;
    document.documentElement.lang = 'ro';

    const undo = [];
    const add = (selector, tag, attrs, text = '') => {
      const old = document.head.querySelector(selector);
      const el = document.createElement(tag);
      Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
      el.textContent = text;
      if (old) old.replaceWith(el);
      else document.head.appendChild(el);
      undo.push(() => (old ? el.replaceWith(old) : el.remove()));
    };
    const meta = (key, name, content) =>
      add(`meta[${key}="${name}"]`, 'meta', { [key]: name, content });

    meta('name', 'description', SEO_DESCRIPTION);
    add('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
    meta('property', 'og:type', 'article');
    meta('property', 'og:locale', 'ro_RO');
    meta('property', 'og:title', SEO_TITLE);
    meta('property', 'og:description', SEO_DESCRIPTION);
    meta('property', 'og:url', url);
    meta('name', 'twitter:card', 'summary');
    add('#seo-jsonld', 'script', { id: 'seo-jsonld', type: 'application/ld+json' }, JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: SEO_TITLE,
      description: SEO_DESCRIPTION,
      url,
      inLanguage: 'ro',
    }));

    return () => {
      undo.forEach((restore) => restore());
      document.title = previousTitle;
      document.documentElement.lang = previousLang;
    };
  }, []);
}


// ---------- Pagina ----------
export default function PsychologyPage() {
    useSeo();
  const navigate = useNavigate();
  const goTo = (path) => {
  window.scrollTo(0, 0);
  navigate(path);
};
  const [personalityResult, setPersonalityResult] = useState(null);
  const [moodColors, setMoodColors] = useState([]);
  const [currentMood, setCurrentMood] = useState('');

  const handleColorSelect = (hex) => {
    const newMoodColors = [...moodColors, hex];
    setMoodColors(newMoodColors);
    setCurrentMood(moodCalculator(newMoodColors));
  };

  const handlePersonalityTest = (colorHex) => {
    setPersonalityResult(personalityColors.find((p) => p.hex === colorHex));
  };

  return (
    <div className="relative mx-auto min-h-screen w-[95%] overflow-hidden bg-[#0f0a1f]">
      <div className="relative z-10 px-2 md:px-4">
        {/* Antet */}
        <header className="mx-auto w-full px-2 pb-12 pt-12 text-center md:px-4 md:pb-16 md:pt-16 lg:pb-24 lg:pt-24">
          <div className="mb-8 text-left md:mb-12">
            <Btn onClick={() => goTo('/teorie')}>Înapoi la Teorie</Btn>
          </div>
          <h1 className="mb-6 text-2xl font-bold text-[#EE22D3] md:mb-8 md:text-3xl lg:text-4xl">Psihologia Culorilor</h1>
          <p className="ml-0 text-left text-sm leading-relaxed text-albastru-deschis md:ml-[5%] md:text-base lg:ml-[10%] lg:text-xl">
            Descoperă fascinanta știință din spatele impactului culorilor asupra minții umane, emoțiilor și
            comportamentului nostru zilnic.
          </p>
        </header>

        <main className="mx-auto pb-12 md:pb-16 lg:pb-24">
          {/* Ce vei descoperi */}
          
            

           
              <SubHeading>Fapte științifice</SubHeading>
              <div className={grid3}>
                <Col narrow>
                  <p className="mb-2 text-2xl font-bold text-[#EE3D22] md:text-3xl">85%</p>
                  <p className="text-sm text-white/80 md:text-base">din motivele de cumpărare sunt influențate de culoare</p>
                </Col>
                <Col narrow>
                  <p className="mb-2 text-2xl font-bold text-[#EE3D22] md:text-3xl">90s</p>
                  <p className="text-sm text-white/80 md:text-base">timpul necesar pentru a forma o primă impresie</p>
                </Col>
                <Col narrow>
                  <p className="mb-2 text-2xl font-bold text-[#EE3D22] md:text-3xl">62-90%</p>
                  <p className="text-sm text-white/80 md:text-base">din evaluarea unui produs se bazează pe culoare</p>
                </Col>
          
            </div>
   

          {/* Fun facts */}
          <div
          className="my-[3%]"
          >
          <Section
            id="funfacts"
            title="Fun Facts despre Culori"
            
            intro={<>Pregătește-te să fii uimit! Acestea sunt cele mai incredibile curiozități despre culori pe care probabil nu le știai.</>}>
           
            {chunk(funFacts, 4).map((row, ri) => (
              <div key={ri} className={`${grid4} ${ri > 0 ? nextRow : ''}`}>
                {row.map((fact) => (
                  <Col key={fact.fact} narrow>
                    <div className="mb-3 text-3xl md:text-4xl">{fact.icon}</div>
                    <h3 className="mb-3 text-base font-bold leading-tight text-[#22d3ee] md:text-lg">{fact.fact}</h3>
                    <p className="text-sm text-white/80 md:text-base">{fact.detail}</p>
                  </Col>
                ))}
              </div>
            ))}

           
          </Section>
                    </div>


          {/* Impactul emoțional */}
          <Section
  id="emotions"
  title="Ce simțim când vedem o culoare?"
 
  intro={
    <>
      Culorile ne pot influența starea de spirit, dar efectul este de obicei mic și depinde de context. O parte din reacții
      vine din natură (de exemplu, asociem verdele cu plantele), iar o parte o învățăm din cultura în care trăim. 
      Aceeași culoare poate însemna lucruri opuse în locuri diferite, spre exemplu albul este culoarea nunții în Europa, 
        dar în unele țări din Asia este culoarea doliului.
    </>
  }>
  {chunk(emotionalColors, 3).map((row, ri) => (
    <div key={ri} className={`${grid3} ${ri > 0 ? nextRow : ''}`}>
      {row.map((color) => (
        <Col key={color.name} narrow>
          <div className="mb-4 flex items-center gap-4">
            <Dot hex={color.hex} size={56} className="border-2 border-white/30" />
            <h3 className="text-xl font-bold text-[#22d3ee] md:text-2xl">{color.name}</h3>
          </div>

          <Label>Ce ne amintește</Label>
          <div className="mb-4 flex flex-wrap gap-2">
            {color.emotions.map((emotion) => (
              <Chip key={emotion}>{emotion}</Chip>
            ))}
          </div>

          <p className="mb-4 text-sm leading-relaxed text-white/80 md:text-base">{color.description}</p>

          <Label>Cum este folosită</Label>
          <p className="mb-4 text-sm text-white/80 md:text-base">{color.psychEffect}</p>

          <Label>În cultură</Label>
          <p className="text-sm text-white/80 md:text-base">{color.culture}</p>
        </Col>
      ))}
    </div>
  ))}

 
</Section>

         

          

          {/* Comportament */}
<Section
  id="behavior"
  title="Cum ne influențează culorile alegerile"
  intro={
    <>
      Culorile pot influența ce observăm, ce alegem și cum lucrăm, dar efectul este de obicei mic și depinde de situație,
      de cultură și de lumină. Aici vezi exemple din magazine și de la școală sau birou, cu ce spun cercetările și unde
      sunt limitele lor.
    </>
  }>
  <div className={grid2}>
    <Col>
      <ColTitle>Ce cumpărăm</ColTitle>
      <ItemList items={buyingItems} />
    </Col>
    <Col>
      <ColTitle>Cum învățăm și lucrăm</ColTitle>
      <ItemList items={workItems} />
    </Col>
  </div>

  <Callout title="Culorile în locuri din viața reală">
    <div className={grid2}>
      <Col>
        <h4 className="mb-3 text-base font-semibold text-[#EE3D22] md:text-lg">Restaurante</h4>
        <BulletList
          items={[
            <><Tint hex="#E53935">Roșu</Tint> și <Tint hex="#FDD835">galben</Tint>: apar la multe lanțuri fast-food. Se crede că atrag atenția și grăbesc masa, dar nu există dovezi clare.</>,
            <><Tint hex="#43A047">Verde</Tint> și <Tint hex="#1E88E5">albastru</Tint>: sunt asociate cu produse proaspete și sănătoase, cel mai des din cauza naturii și a apei.</>,
            <><Tint hex="#FB8C00">Portocaliu</Tint> și culori calde: sunt folosite în spații unde oamenii stau la povești, dar rolul lor depinde mult și de lumină și de muzică.</>,
          ]}
        />
      </Col>
      <Col>
        <h4 className="mb-3 text-base font-semibold text-[#EE3D22] md:text-lg">Spitale și clinici</h4>
        <BulletList
          items={[
            <><Tint hex="#43A047">Verde deschis</Tint> și <Tint hex="#1E88E5">albastru pal</Tint>: sunt alese des pentru că par calme și curate.</>,
            <><Gold>Natura contează mai mult:</Gold> într-un studiu clasic (Ulrich, 1984), pacienții cu vedere spre copaci s-au externat mai repede decât cei cu vedere spre un zid.</>,
            <><Gold>Lumina naturală</Gold> și un spațiu ordonat influențează starea pacienților cel puțin la fel de mult ca vopseaua pereților.</>,
          ]}
        />
      </Col>
    </div>
  </Callout>
</Section>

          

          {/* Marketing */}
<Section
  id="marketing"
  title="Culorile în marketing"
  intro={
    <>
      Firmele aleg cu grijă culorile logourilor și ale butoanelor, pentru că o culoare poate ajuta oamenii să recunoască o marcă
      și să-și facă o primă impresie despre ea. Aici vezi ce culori folosesc brandurile cunoscute și ce se știe, de fapt, despre
      efectul lor. Important: nu există o culoare „magică" care vinde mai bine în orice situație.
    </>
  }>
  <div className={grid2}>
    <Col>
      <ColTitle>Culorile brandurilor</ColTitle>
      <Label>Ce culori aleg firmele din fiecare domeniu</Label>
      <div className="mt-3 space-y-5 text-sm text-white/80 md:text-base">
        <div className="flex items-start gap-3">
          <Dot hex="#ef4444" size={16} className="mt-1.5" />
          <div>
            <span style={{ color: '#ef4444' }} className="font-semibold">Fast food: roșu și galben</span>
            <p>McDonald's, KFC. Sunt culori care se văd de departe, ușor de observat pe un drum sau pe o stradă aglomerată.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Dot hex="#2563eb" size={16} className="mt-1.5" />
          <div>
            <span style={{ color: '#2563eb' }} className="font-semibold">Tehnologie: albastru</span>
            <p>Facebook, IBM, HP. Albastrul e asociat cu seriozitatea și încrederea. Se spune că fondatorul Facebook l-a ales și pentru că are daltonism roșu-verde, iar albastrul e culoarea pe care o vede cel mai bine.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Dot hex="#16a34a" size={16} className="mt-1.5" />
          <div>
            <span style={{ color: '#16a34a' }} className="font-semibold">Natură și produse sănătoase: verde</span>
            <p>Whole Foods, Starbucks. Verdele ne amintește de plante și de produse proaspete.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Dot hex="#9333ea" size={16} className="mt-1.5" />
          <div>
            <span style={{ color: '#9333ea' }} className="font-semibold">Violet: o culoare ca semnătură</span>
            <p>Cadbury folosește violetul atât de constant încât mulți oameni recunosc ciocolata doar după culoare.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Dot hex="#111111" size={16} className="mt-1.5 border border-white/30" />
          <div>
            <span style={{ color: '#e5e5e5' }} className="font-semibold">Lux: negru</span>
            <p>Chanel folosește negru și alb. Negrul transmite eleganță și seriozitate, dar și multe branduri non-lux îl folosesc.</p>
          </div>
        </div>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-white/60 md:text-sm">
        Ce spune cercetarea: într-un studiu (Labrecque & Milne, 2012), oamenii au asociat culorile logourilor cu anumite trăsături
        ale mărcii, de exemplu roșu cu „energie" și albastru cu „competență". Studiul arată impresia pe care o lasă o culoare,
        nu cât cumpără oamenii.
      </p>
    </Col>

    <Col>
      <ColTitle>Butoanele de acțiune (CTA)</ColTitle>
      <Label>CTA înseamnă „call to action": butonul pe care vrei să apese vizitatorul, de exemplu „Cumpără" sau „Înscrie-te"</Label>
      <div className="mt-3 space-y-6">
        <div>
          <p className="mb-1 font-semibold" style={{ color: '#FB8C00' }}>Portocaliu: prietenos și vizibil</p>
          <p className="text-sm text-white/80 md:text-base">
            E des folosit pentru butoane, pentru că iese în evidență pe multe fundaluri și pare mai puțin agresiv decât roșul.
            Nu există însă un studiu solid care să arate că portocaliul vinde cel mai bine.
          </p>
        </div>
        <div>
          <p className="mb-1 font-semibold" style={{ color: '#E53935' }}>Roșu: urgență</p>
          <p className="text-sm text-white/80 md:text-base">
            Apare la „Reduceri", „Ultimele bucăți" sau „Ofertă limitată". Se asociază cu atenția și cu graba, dar poate părea și
            un avertisment, așa că funcționează diferit de la caz la caz.
          </p>
        </div>
        <div>
          <p className="mb-1 font-semibold" style={{ color: '#43A047' }}>Verde: „continuă", „e în regulă"</p>
          <p className="text-sm text-white/80 md:text-base">
            Îl asociem cu „mergi mai departe", ca la semafor, și cu siguranța. De aceea apare des la confirmări și la plăți.
          </p>
        </div>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-white/60 md:text-sm">
        Ce spune cercetarea: mai important decât culoarea în sine este <span className="text-white/80">contrastul</span>. Un
        buton care se deosebește clar de restul paginii se observă mai ușor, indiferent de culoare (efectul Von Restorff).
      </p>
    </Col>
  </div>

  <Callout title="Testarea A/B: cum află firmele ce funcționează">
    <Txt className="mb-6">
      Firmele nu ghicesc. Fac un test A/B: jumătate dintre vizitatori văd o versiune a paginii, cealaltă jumătate văd altă
      versiune (de exemplu un buton de altă culoare), apoi compară câți au dat click. Rezultatele sunt uneori diferite, dar
      depind mult de pagină și de public.
    </Txt>
    <div className={grid3}>
      <Col narrow>
        <p className="mb-1 text-lg font-bold text-[#EE3D22] md:text-xl">Un caz celebru</p>
        <p className="text-sm text-white/80 md:text-base">
          Firma HubSpot a testat un buton roșu contra unuia verde și a obținut cu 21% mai multe click-uri la cel roșu. A fost
          un singur test, pe o singură pagină.
        </p>
      </Col>
      <Col narrow>
        <p className="mb-1 text-lg font-bold text-[#EE3D22] md:text-xl">Nu e o regulă</p>
        <p className="text-sm text-white/80 md:text-base">
          Pe alt site, același roșu ar putea pierde. Testele pe alte pagini au dat rezultate diferite, de aceea nu există o
          „cea mai bună culoare" pentru toți.
        </p>
      </Col>
      <Col narrow>
        <p className="mb-1 text-lg font-bold text-[#EE3D22] md:text-xl">Contrastul contează</p>
        <p className="text-sm text-white/80 md:text-base">
          Roșul a câștigat probabil și pentru că pagina era în mare parte verde, deci butonul roșu se vedea mai bine.
        </p>
      </Col>
    </div>
  </Callout>
</Section>

        

       
          
          {/* Recapitulare */}
          <section className="my-[4%] text-left">
            <h2 className="mb-4 text-base font-bold text-[#EE22D3] md:text-xl lg:mb-6 lg:text-2xl">Recapitulare</h2>
            <div className="mb-10">
              <p className="text-sm leading-relaxed text-white md:text-base lg:text-xl">
                Psihologia culorilor este o știință fascinantă care demonstrează puterea culorilor de a influența gândurile, emoțiile și
                acțiunile noastre. De la marketing și design până la terapie și well-being, înțelegerea acestor principii îți poate
                transforma modul în care interacționezi cu lumea colorată din jurul tău.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Btn variant="solid" onClick={() => goTo('/teorie/armonie')}>
                Următorul: Armonia Cromatică
              </Btn>
              <Btn onClick={() => goTo('/quiz')}>Testează: Quiz Psihologie</Btn>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}