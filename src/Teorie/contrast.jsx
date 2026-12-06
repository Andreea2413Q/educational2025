import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | evidențieri = alb / auriu (#EE3D22) | fundal = #0f0a1f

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
    description: 'Fără probleme de vedere.',
    requirements: 'Standardul WCAG AA (4.5:1) este suficient.',
  },
  {
    name: 'Prezbiopia',
    description: 'Dificultăți la vederea de aproape, apărute odată cu vârsta.',
    requirements: 'Text mai mare și contrast ridicat, de preferat nivelul AAA (7:1).',
  },
  {
    name: 'Cataractă',
    description: 'Vedere încețoșată și sensibilitate la lumină.',
    requirements: 'Contrast ridicat. Evitați albul foarte strălucitor, mai ales pe fundal negru.',
  },
  {
    name: 'Glaucom',
    description: 'Câmp vizual redus și vedere periferică afectată.',
    requirements: 'Contrast ridicat, elemente clare și bine delimitate. Evitați gradientele și detaliile foarte fine.',
  },
  {
    name: 'Daltonism',
    description: 'Dificultăți în perceperea unor culori.',
    requirements: 'Nu vă bazați doar pe culoare. Folosiți diferențe de luminanță, text sau forme.',
  },
];

// ---------- Componente ----------
const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

// Buton: outline (implicit), selected (ales într-un selector) sau solid (acțiune principală)
const Btn = ({ onClick, variant = 'outline', children }) => {
  const styles = {
    outline: 'rounded-lg border border-[#22d3ee]/60 px-4 py-2 text-[#22d3ee]',
    selected: 'rounded-lg border border-[#22d3ee] bg-[#22d3ee] px-4 py-2 text-[#0f0a1f]',
    solid: 'rounded-xl bg-[#EE3D22] px-6 py-3 text-white shadow-lg',
  };
  return (
    <button onClick={onClick} className={`font-semibold ${styles[variant]} ${focus}`}>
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
    className="mt-2.5 h-2 w-2 shrink-0 rounded-full"
    style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
  />
);

const Gold = ({ children }) => <strong className="font-semibold text-white">{children}</strong>;

const Hex = ({ children }) => (
  <code className="inline-block rounded-lg bg-white/5 px-4 py-2 text-center font-mono text-[#EE3D22]">{children}</code>
);

// titlu de secțiune = magenta
const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mb-32">
    <div className="mx-auto mb-16  ">
      <h2 className="mb-6 text-lg font-bold text-[#EE22D3] md:text-2xl">{title}</h2>
      <p className="text-lg leading-relaxed text-white md:text-xl">{intro}</p>
    </div>
    {children}
  </section>
);

// subtitlu = cyan
const Callout = ({ title, border, children }) => (
  <Card className={`mx-auto mt-20  p-10 md:p-12  rounded-none border-1 border`}>
    <h3 className="mb-6 text-2xl font-semibold text-[#22d3ee]">{title}</h3>
    {children}
  </Card>
);

const P = ({ children, className = '' }) => (
  <p className={`text-lg text-white my-[-1%] ${className}`}>{children}</p>
);

const SubHeading = ({ children }) => (
  <h3 className="mb-12 text-center text-2xl font-semibold text-[#22d3ee]">{children}</h3>
);

// ---------- Pagina ----------
export default function ContrastRatioExplanation() {
  const navigate = useNavigate();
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
    <div className="relative mx-auto min-h-screen w-[95%] overflow-hidden bg-[#0f0a1f]">
      <div className="relative z-10 px-4">
        {/* Antet */}
        <header className="mx-auto w-full px-4 pb-24 pt-24 text-center">
          <div className="mb-12 text-left">
            <Btn onClick={() => navigate('/teorie')}>Înapoi la Teorie</Btn>
          </div>
          <h1 className="mb-8 text-3xl font-bold text-[#EE22D3] md:text-4xl">Contrastul și lizibilitatea</h1>
          <p className="ml-[10%] text-left text-xl leading-relaxed text-albastru-deschis md:text-xl">
            Contrastul reprezintă diferența dintre două culori sau dintre două elemente, care ne ajută să le observăm și să le deosebim mai ușor.
             Acesta apare atunci când folosim culori diferite, de exemplu, un text de culoare neagră pe un fundal alb sau un text galben pe un
              fundal albastru închis. Cu cât diferența dintre culori este mai mare, cu atât elementele sunt mai ușor de observat. 
            
          </p>
          <p className="ml-[10%] mt-6 text-left text-xl leading-relaxed text-albastru-deschis md:text-xl">
            Lizibilitatea reprezintă cât de ușor și de repede putem citi și înțelege un text. Aceasta depinde de mai multe lucruri, cum ar fi mărimea literelor,
             forma acestora, distanța dintre litere și rânduri, dar și culorile folosite pentru text și fundal. De exemplu, un text negru pe un fundal alb este 
             foarte ușor de citit, deoarece culorile sunt diferite și se pot observa clar. În schimb, un text galben pe un fundal alb poate fi greu de citit, 
             deoarece culorile sunt prea apropiate ca luminozitate.
          </p>
        </header>

        <main className="mx-auto pb-24">
          {/* Știința contrastului */}
          <Section
            id="science"
            title="Știința din spatele contrastului"
            intro={<>
            Luminanța reprezintă cantitatea de lumină pe care o emite sau o reflectă o suprafață și ne ajută să înțelegem cât de luminoasă pare o culoare atunci 
            când o privim. Ochii noștri nu percep toate culorile la fel, chiar dacă acestea par la fel de deschise sau de închise, 
             de exemplu galbenul pare mult mai luminos decât albastrul închis, chiar dacă ambele culori au aceeași valoare a luminozității într-un anumit sistem 
             de culori.
             <p className="mt-[1%]">Luminanța nu trebuie confundată cu luminozitatea culorii.
              Luminozitatea ne arată cât de deschisă sau întunecată este o culoare, în timp ce luminanța ne arată câtă lumină ajunge la ochii noștri de la 
              acea culoare. Luminanța este foarte importantă în realizarea paginilor web, deoarece ne ajută să alegem culori potrivite pentru text și fundal, 
              astfel încât informațiile să fie ușor de citit și de observat.</p>
              </>}>
            <div className="grid divide-y divide-white/40 md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="px-6 py-10 md:px-14 md:py-4">
                <h3 className="mb-6 text-2xl font-semibold text-[#22d3ee]">Formula luminanței</h3>
                <Hex>L = 0.2126×R + 0.7152×G + 0.0722×B</Hex>
                <p className="mt-6 text-lg leading-relaxed text-white/80">
                  Formula luminanței ne ajută să calculăm cât de multă lumină are o culoare, folosind cele trei culori principale ale luminii:
                   roșu (R), verde (G) și albastru (B), fiecare având o valoare diferită și sunt adăugate într-o formulă .
                </p>
              </div>
              <div className="px-6 py-10 md:px-14 md:py-4">
                <h3 className="mb-6 text-2xl font-semibold text-[#22d3ee]">Aceeași luminozitate, luminanțe diferite</h3>
                <div className="mb-4 flex items-center gap-4 text-lg text-white/80">
                  <Dot hex="#FFFF00" size={40} className="border-2 border-white/30" />
                  <span>Galben <span className="font-mono text-[#EE3D22]">#FFFF00</span>: luminanță 0.93</span>
                </div>
                <div className="mb-6 flex items-center gap-4 text-lg text-white/80">
                  <Dot hex="#0000FF" size={40} className="border-2 border-white/30" />
                  <span>Albastru <span className="font-mono text-[#EE3D22]">#0000FF</span>: luminanță 0.07</span>
                </div>
                <p className="text-lg leading-relaxed text-white/80">
                  Cele două culori au aceeași luminozitate HSL (50%), dar contrastul dintre ele este de
                  aproximativ <Gold>8:1</Gold>. Contrastul depinde de luminanță, nu de nuanță.
                </p>
              </div>
            </div>

            <div className="mt-28">
              <SubHeading>De ce este important contrastul</SubHeading>
              <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
                <div>
                  <h3 className="mb-2 text-2xl font-bold text-[#22d3ee]">Procesarea cerebrală</h3>
                  <p className="text-lg leading-relaxed text-white/80">
                   Creierul nostru primește informații de la ochi și le folosește pentru a recunoaște obiectele, formele și imaginile din jurul nostru,
                    acesta observă diferențele dintre zonele deschise și cele întunecate. 
                   De exemplu, putem observa mai ușor o literă neagră pe o foaie albă decât o literă galbenă pe o foaie albă.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-2xl font-bold text-[#22d3ee]">Funcționarea ochiului</h3>
                  <p className="text-lg leading-relaxed text-white/80">
                    În ochii noștri există celule speciale care ne ajută să vedem, unele dintre ele se numesc bastonașe și ne ajută să observăm obiectele 
                    atunci când este întuneric sau lumină slabă.
                     Aceste celule nu recunosc culorile, ci ne ajută să vedem cât de deschise sau întunecate sunt lucrurile din jurul nostru.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-2xl font-bold text-[#22d3ee]">Oboseala vizuală</h3>
                  <p className="text-lg leading-relaxed text-white/80">
                    Atunci când citim un text cu un contrast foarte slab, ochii noștri trebuie să depună mai mult efort pentru a deosebi literele de fundal. 
                    Acest lucru poate face cititul mai dificil și poate provoca oboseală după o perioadă mai lungă de timp. De exemplu, un text gri deschis pe 
                    un fundal alb este mai greu de citit decât un text negru pe același fundal.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-2xl font-bold text-[#22d3ee]">Vârsta și vederea</h3>
                  <p className="text-lg leading-relaxed text-white/80">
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
            intro={<>WCAG este un set de reguli internaționale de accesibilitate pentru web. Nivelul AA cere un
              contrast minim de <Gold>4.5:1</Gold> între text și fundal, pentru text normal. Scopul este ca informațiile
              să poată fi citite ușor de toți utilizatorii, inclusiv de cei cu probleme de vedere.</>}>
            <div className="grid divide-y divide-white/40 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              <div className="px-6 py-10 lg:px-8 lg:py-4">
                <p className="text-3xl font-bold text-green-400">AAA</p>
                <p className="mb-4 mt-1 font-semibold text-[#EE3D22]">7:1 sau mai mult</p>
                <p className="mb-3 text-lg leading-relaxed text-white/80">
                  <Gold>Potrivit pentru:</Gold> aplicații medicale, educaționale, pentru vârstnici.
                </p>
                <p className="text-sm text-white/70">Se citește bine și de persoanele cu probleme severe de vedere.</p>
              </div>
              <div className="px-6 py-10 lg:px-8 lg:py-4">
                <p className="text-3xl font-bold text-yellow-400">AA</p>
                <p className="mb-4 mt-1 font-semibold text-[#EE3D22]">4.5:1 sau mai mult</p>
                <p className="mb-3 text-lg leading-relaxed text-white/80">
                  <Gold>Standard pentru:</Gold> site-uri web, aplicații business, interfețe publice.
                </p>
                <p className="text-sm text-white/70">Nivelul cerut de obicei în legislația de accesibilitate.</p>
              </div>
              <div className="px-6 py-10 lg:px-8 lg:py-4">
                <p className="text-3xl font-bold text-orange-400">AA Large</p>
                <p className="mb-4 mt-1 font-semibold text-[#EE3D22]">3:1 sau mai mult</p>
                <p className="mb-3 text-lg leading-relaxed text-white/80">
                  <Gold>Doar pentru:</Gold> text mare (18pt+ sau 14pt+ bold), grafice, butoane mari.
                </p>
                <p className="text-sm text-white/70">Acceptabil pentru text decorativ sau secțiuni neprioritare.</p>
              </div>
              <div className="px-6 py-10 lg:px-8 lg:py-4">
                <p className="text-3xl font-bold text-red-400">FAIL</p>
                <p className="mb-4 mt-1 font-semibold text-[#EE3D22]">Sub 3:1</p>
                <p className="mb-3 text-lg leading-relaxed text-white/80">
                  <Gold>Nu folosiți pentru:</Gold> text, etichete sau informații importante.
                </p>
                <p className="text-sm text-white/70">Poate încălca cerințele legale de accesibilitate.</p>
              </div>
            </div>

            <Callout title="De reținut">
              <P>
                Pentru text normal, contrastul minim este 4.5:1. Pentru text mare, minimul este 3:1.
                Sub aceste valori, textul nu respectă standardul.
              </P>
            </Callout>

            <div className="mt-28">
              <SubHeading>Reguli practice pentru designeri</SubHeading>
              <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
                <div>
                  <h4 className="mb-4 text-2xl font-bold text-[#22d3ee]">Butoane și CTA-uri</h4>
                  <ul className="space-y-3 text-lg leading-relaxed text-white/80">
                    <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Minimum 4.5:1, preferabil 7:1 sau mai mult</li>
                    <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Testați în condiții de lumină slabă</li>
                    <li className="flex items-start gap-4"><Bullet color="#EE22D3" />Marginea butonului trebuie să aibă minimum 3:1 față de fundal</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4 text-2xl font-bold text-[#22d3ee]">Text de conținut</h4>
                  <ul className="space-y-3 text-lg leading-relaxed text-white/80">
                    <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Minimum absolut 4.5:1</li>
                    <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Pentru citire îndelungată: 7:1 sau mai mult</li>
                    <li className="flex items-start gap-4"><Bullet color="#EE22D3" />Text mic (sub 16px): se recomandă 7:1 sau mai mult</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4 text-2xl font-bold text-[#22d3ee]">Elemente decorative</h4>
                  <ul className="space-y-3 text-lg leading-relaxed text-white/80">
                    <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Pot avea contrast mai mic</li>
                    <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Nu trebuie să conțină informații importante</li>
                    <li className="flex items-start gap-4"><Bullet color="#EE22D3" />Evitați să arate ca butoane</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4 text-2xl font-bold text-[#22d3ee]">Excepții și cazuri speciale</h4>
                  <ul className="space-y-3 text-lg leading-relaxed text-white/80">
                    <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Logo-urile nu au cerințe de contrast</li>
                    <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Textul din imagini trebuie să respecte standardele</li>
                    <li className="flex items-start gap-4"><Bullet color="#EE22D3" />Placeholder-ele ar trebui să respecte nivelul AA</li>
                  </ul>
                </div>
              </div>
            </div>
          </Section>

          {/* Probleme de vedere */}
          <Section
            id="vision"
            title="Cum afectează problemele de vedere contrastul"
            intro={<>Nu toți utilizatorii văd la fel. Alege o categorie ca să vezi ce cerințe de contrast apar.</>}>
            <div className="mb-14 flex flex-wrap gap-4">
              {visionTypes.map((type, i) => (
                <Btn key={type.name} variant={selectedVision === i ? 'selected' : 'outline'} onClick={() => setSelectedVision(i)}>
                  {type.name}
                </Btn>
              ))}
            </div>

            <div className="grid divide-y divide-white/40 md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="px-6 py-10 md:px-14 md:py-4">
                <h3 className="mb-4 text-2xl font-bold text-[#22d3ee]">{vision.name}</h3>
                <p className="mb-8 text-lg leading-relaxed text-white/80">{vision.description}</p>
                <p className="mb-2 font-semibold text-[#EE3D22]">Cerințe speciale</p>
                <p className="text-lg leading-relaxed text-white/80">{vision.requirements}</p>
              </div>
              <div className="px-6 py-10 md:px-14 md:py-4">
                <h3 className="mb-6 text-2xl font-semibold text-[#22d3ee]">Cât de frecvente sunt</h3>
                <ul className="space-y-4 text-lg text-white/80">
                  <li className="flex justify-between gap-6"><span>Prezbiopia</span><span className="font-bold text-[#EE3D22]">după 45 de ani</span></li>
                  <li className="flex justify-between gap-6"><span>Cataracta</span><span className="font-bold text-[#EE3D22]">frecventă după 60 de ani</span></li>
                  <li className="flex justify-between gap-6"><span>Daltonismul (bărbați)</span><span className="font-bold text-[#EE3D22]">aproximativ 8%</span></li>
                  <li className="flex justify-between gap-6"><span>Glaucomul (40–80 de ani)</span><span className="font-bold text-[#EE3D22]">aproximativ 3.5%</span></li>
                </ul>
                <p className="mt-8 text-lg leading-relaxed text-white">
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
            <div className="grid divide-y divide-white/40 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              <div className="px-6 py-10 lg:px-8 lg:py-4">
                <h3 className="mb-3 text-2xl font-bold text-[#22d3ee]">Mărimea fontului</h3>
                <p className="mb-5 text-lg leading-relaxed text-white/80">Textul mai mic are nevoie de contrast mai mare.</p>
                <ul className="space-y-3 text-white/80">
                  <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Text normal: minimum 4.5:1</li>
                  <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Text mare (18pt+ sau 14pt+ bold): minimum 3:1</li>
                  <li className="flex items-start gap-4"><Bullet color="#EE22D3" />Text sub 16px: se recomandă 7:1 sau mai mult</li>
                </ul>
              </div>
              <div className="px-6 py-10 lg:px-8 lg:py-4">
                <h3 className="mb-3 text-2xl font-bold text-[#22d3ee]">Grosimea fontului</h3>
                <p className="mb-5 text-lg leading-relaxed text-white/80">Fonturile subțiri sunt mai greu de citit.</p>
                <ul className="space-y-3 text-white/80">
                  <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Light / Thin: pierd din lizibilitate, cer mai mult contrast</li>
                  <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Regular: standard</li>
                  <li className="flex items-start gap-4"><Bullet color="#EE22D3" />Bold: se citește mai bine la același contrast</li>
                </ul>
              </div>
              <div className="px-6 py-10 lg:px-8 lg:py-4">
                <h3 className="mb-3 text-2xl font-bold text-[#22d3ee]">Lumina ambientală</h3>
                <p className="mb-5 text-lg leading-relaxed text-white/80">Condițiile de iluminare afectează percepția.</p>
                <ul className="space-y-3 text-white/80">
                  <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Ecran în soare: este nevoie de contrast mai mare</li>
                  <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Cameră întunecată: standardul este suficient</li>
                  <li className="flex items-start gap-4"><Bullet color="#EE22D3" />Lumină puternică: reflexiile scad contrastul perceput</li>
                </ul>
              </div>
              <div className="px-6 py-10 lg:px-8 lg:py-4">
                <h3 className="mb-3 text-2xl font-bold text-[#22d3ee]">Tipul de ecran</h3>
                <p className="mb-5 text-lg leading-relaxed text-white/80">Tehnologia afișajului influențează contrastul.</p>
                <ul className="space-y-3 text-white/80">
                  <li className="flex items-start gap-4"><Bullet color="#EE3D22" />OLED: negru profund, contrast ridicat</li>
                  <li className="flex items-start gap-4"><Bullet color="#22d3ee" />LCD: negrul poate părea gri</li>
                  <li className="flex items-start gap-4"><Bullet color="#EE22D3" />E-ink: contrast bun în lumină, redus în lumină slabă</li>
                </ul>
              </div>
            </div>
          </Section>

          {/* Calcul */}
          <Section
            id="calculation"
            title="Cum se calculează raportul de contrast"
            intro={<>Raportul de contrast compară luminanța celor două culori. Rezultatul este un număr între
              1:1 (aceeași culoare) și 21:1 (negru pe alb).</>}>
            <div className="grid divide-y divide-white/40 md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="px-6 py-10 md:px-14 md:py-4">
                <h3 className="mb-6 text-2xl font-semibold text-[#22d3ee]">Formula</h3>
                <Hex>(L1 + 0.05) ÷ (L2 + 0.05)</Hex>
                <p className="mb-8 mt-4 text-lg leading-relaxed text-white/80">
                  L1 este luminanța mai mare, iar L2 este luminanța mai mică.
                </p>

                <Btn onClick={() => setShowCalculation(!showCalculation)}>
                  {showCalculation ? 'Ascunde' : 'Arată'} calculul pas cu pas (click)
                </Btn>

                {showCalculation && (
                  <div className="mt-8 space-y-3 text-white/80">
                    <p className="font-semibold text-[#EE3D22]">Exemplu: negru (#000000) pe alb (#ffffff)</p>
                    <p><Gold>Pas 1:</Gold> calculăm luminanța albului (L = luminanța)</p>
                    <p className="ml-4 font-mono text-sm">L_alb = 0.2126×1 + 0.7152×1 + 0.0722×1 = 1.0</p>
                    <p><Gold>Pas 2:</Gold> calculăm luminanța negrului</p>
                    <p className="ml-4 font-mono text-sm">L_negru = 0.2126×0 + 0.7152×0 + 0.0722×0 = 0.0</p>
                    <p><Gold>Pas 3:</Gold> aplicăm formula raportului</p>
                    <p className="ml-4 font-mono text-sm">Raport = (1.0 + 0.05) ÷ (0.0 + 0.05) = 1.05 ÷ 0.05 = 21</p>
                    <p className="rounded-lg bg-white/5 p-4"><Gold>Rezultat: 21:1</Gold>, contrastul maxim posibil.</p>
                  </div>
                )}
              </div>

              <div className="px-6 py-10 md:px-14 md:py-4">
                <h3 className="mb-6 text-2xl font-semibold text-[#22d3ee]">Analogia cu volumul muzicii</h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-lg font-semibold text-[#EE3D22]">21:1 = liniște vs concert rock</p>
                    <p className="text-white/80">Diferența maximă, pe care o simte oricine instantaneu.</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-[#EE3D22]">7:1 = cameră liniștită vs conversație</p>
                    <p className="text-white/80">Diferență clară, confortabilă pentru toată lumea.</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-[#EE3D22]">4.5:1 = șoaptă vs voce normală</p>
                    <p className="text-white/80">Diferență perceptibilă, dar care cere atenție.</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-[#EE3D22]">3:1 = două șoapte diferite</p>
                    <p className="text-white/80">Diferență subtilă, greu de distins.</p>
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
            <div className="mb-14 flex flex-wrap gap-4">
              {contrastExamples.map((example, i) => (
                <Btn key={example.name} variant={selectedExample === i ? 'selected' : 'outline'} onClick={() => setSelectedExample(i)}>
                  {example.name}
                </Btn>
              ))}
            </div>

            <div className="grid gap-16 lg:grid-cols-3">
              <div
                className="rounded-lg p-10 lg:col-span-2"
                style={{ backgroundColor: ex.background, color: ex.foreground }}>
                <h3 className="mb-4 text-3xl font-bold">Test de lizibilitate</h3>
                <p className="mb-4 text-lg">
                  Acesta este un exemplu de text cu raportul de contrast {fmt(exRatio)}:1.
                </p>
                <p className="mb-4 text-base">
                  Poți citi acest paragraf confortabil? Observi cât de greu sau ușor procesezi informația?
                </p>
                <p className="mb-6 text-sm">
                  Acest text mai mic testează lizibilitatea pentru fonturi de dimensiuni reduse. Persoanele cu
                  probleme de vedere pot avea aici dificultăți mai mari.
                </p>
                <div className="border-t border-current pt-6">
                  <h4 className="text-lg font-bold">Test de viteză de citire</h4>
                  <p className="text-sm">
                    Încearcă să citești acest text cât mai repede. Observi dacă un contrast slab te încetinește?
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold text-[#EE3D22]">{fmt(exRatio)}:1</span>
                  <span className={`rounded px-3 py-1 text-sm font-bold text-[#0f0a1f] ${exWcag.badge}`}>{exWcag.level}</span>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-[#22d3ee]">Descriere</h4>
                  <p className="text-white/80">{ex.description}</p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-[#22d3ee]">Lizibilitate</h4>
                  <p className="text-white/80">{ex.readability}</p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-[#22d3ee]">Analogie</h4>
                  <p className="italic text-white/80">{ex.analogy}</p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-[#22d3ee]">Cazuri de folosire</h4>
                  <p className="text-white/80">{ex.useCases}</p>
                </div>
                <div>
                  <h4 className="mb-3 font-semibold text-[#22d3ee]">Culorile folosite</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Dot hex={ex.background} size={32} className="border-2 border-white/30" />
                      <div>
                        <p className="text-sm text-white/80">Fundal</p>
                        <p className="font-mono text-xs text-[#EE3D22]">{ex.background}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Dot hex={ex.foreground} size={32} className="border-2 border-white/30" />
                      <div>
                        <p className="text-sm text-white/80">Text</p>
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
              <div className="px-6 py-10 md:px-14 md:py-4">
                <h3 className="mb-8 text-2xl font-semibold text-[#22d3ee]">Culorile tale</h3>

                <div className="mb-8">
                  <p className="mb-3 text-white/80">Culoarea textului</p>
                  <div className="mb-2 flex items-center gap-3">
                    <input
                      type="color"
                      value={isHex(userForeground) ? userForeground : '#000000'}
                      onChange={(e) => setUserForeground(e.target.value)}
                      className={`h-16 w-16 cursor-pointer rounded-lg bg-transparent ${focus}`}
                    />
                    <input
                      type="text"
                      value={userForeground}
                      onChange={(e) => setUserForeground(e.target.value)}
                      className={`flex-1 rounded-lg bg-white/5 px-4 py-3 font-mono text-sm text-white ${focus}`}
                      placeholder="#000000"
                    />
                  </div>
                  {isHex(userForeground) && (
                    <p className="text-xs text-white/70">Luminanța: {calculateLuminance(userForeground).toFixed(3)}</p>
                  )}
                </div>

                <div className="mb-8">
                  <p className="mb-3 text-white/80">Culoarea fundalului</p>
                  <div className="mb-2 flex items-center gap-3">
                    <input
                      type="color"
                      value={isHex(userBackground) ? userBackground : '#ffffff'}
                      onChange={(e) => setUserBackground(e.target.value)}
                      className={`h-16 w-16 cursor-pointer rounded-lg bg-transparent ${focus}`}
                    />
                    <input
                      type="text"
                      value={userBackground}
                      onChange={(e) => setUserBackground(e.target.value)}
                      className={`flex-1 rounded-lg bg-white/5 px-4 py-3 font-mono text-sm text-white ${focus}`}
                      placeholder="#ffffff"
                    />
                  </div>
                  {isHex(userBackground) && (
                    <p className="text-xs text-white/70">Luminanța: {calculateLuminance(userBackground).toFixed(3)}</p>
                  )}
                </div>

                <p className="mb-3 font-semibold text-[#EE3D22]">Preset-uri rapide</p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => { setUserForeground('#000000'); setUserBackground('#ffffff'); }}
                    className={`rounded-lg px-3 py-2 text-sm ${focus}`}
                    style={{ backgroundColor: '#ffffff', color: '#000000' }}>
                    Negru / Alb
                  </button>
                  <button
                    onClick={() => { setUserForeground('#ffffff'); setUserBackground('#000000'); }}
                    className={`rounded-lg px-3 py-2 text-sm ${focus}`}
                    style={{ backgroundColor: '#000000', color: '#ffffff' }}>
                    Alb / Negru
                  </button>
                  <button
                    onClick={() => { setUserForeground('#0066cc'); setUserBackground('#ffffff'); }}
                    className={`rounded-lg px-3 py-2 text-sm ${focus}`}
                    style={{ backgroundColor: '#ffffff', color: '#0066cc' }}>
                    Albastru / Alb
                  </button>
                  <button
                    onClick={() => { setUserForeground('#767676'); setUserBackground('#ffffff'); }}
                    className={`rounded-lg px-3 py-2 text-sm ${focus}`}
                    style={{ backgroundColor: '#ffffff', color: '#767676' }}>
                    Gri / Alb
                  </button>
                </div>
              </div>

              <div className="px-6 py-10 md:px-14 md:py-4">
                <h3 className="mb-8 text-2xl font-semibold text-[#22d3ee]">Rezultatele analizei</h3>

                <div className="mb-8 rounded-lg p-6" style={{ backgroundColor: previewBg, color: previewFg }}>
                  <h4 className="mb-3 text-2xl font-bold">Textul tău de test</h4>
                  <p className="mb-2 text-lg">Acest text folosește culorile pe care le-ai ales.</p>
                  <p className="mb-2 text-base">Se citește ușor? Observi vreo oboseală vizuală?</p>
                  <p className="text-sm">Acest text mai mic simulează etichete sau informații secundare.</p>
                </div>

                {calculatedRatio === null ? (
                  <p className="text-lg text-white/80">Introdu două coduri hex valide, de forma #RRGGBB.</p>
                ) : (
                  (() => {
                    const wcag = getWCAGLevel(calculatedRatio);
                    const analysis = getDetailedAnalysis(calculatedRatio);
                    return (
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                          <span className="text-4xl font-bold text-[#EE3D22]">{fmt(calculatedRatio)}:1</span>
                          <span className={`text-xl font-bold ${wcag.text}`}>{wcag.level}</span>
                        </div>
                        <p className="text-white/80">{wcag.description}</p>

                        <div className="space-y-3 text-white/80">
                          <p><span className="font-semibold text-[#22d3ee]">Calitatea generală: </span>{analysis.quality}</p>
                          <p><span className="font-semibold text-[#22d3ee]">Accesibilitate: </span>{analysis.accessibility}</p>
                          <p><span className="font-semibold text-[#22d3ee]">Recomandări: </span>{analysis.recommendations}</p>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="text-xs text-white/70">Text normal</p>
                            <p className={`text-xl font-bold ${calculatedRatio >= 4.5 ? 'text-green-400' : 'text-red-400'}`}>
                              {calculatedRatio >= 4.5 ? '✓' : '✗'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-white/70">Text mare</p>
                            <p className={`text-xl font-bold ${calculatedRatio >= 3 ? 'text-green-400' : 'text-red-400'}`}>
                              {calculatedRatio >= 3 ? '✓' : '✗'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-white/70">Nivel AAA</p>
                            <p className={`text-xl font-bold ${calculatedRatio >= 7 ? 'text-green-400' : 'text-yellow-400'}`}>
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
          <Section
            id="tools"
            title="Instrumente și metode de testare"
            intro={<>Verifică contrastul atât cu instrumente automate, cât și prin teste făcute manual.</>}>
            <div className="grid divide-y divide-white/40 md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="px-6 py-10 md:px-10 md:py-4">
                <h3 className="mb-6 text-2xl font-bold text-[#22d3ee]">Instrumente online</h3>
                <ul className="space-y-3 text-lg text-white/80">
                  <li className="flex items-start gap-4"><Bullet color="#EE3D22" />WebAIM Contrast Checker</li>
                  <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Colour Contrast Analyser</li>
                  <li className="flex items-start gap-4"><Bullet color="#EE22D3" />Stark (plugin Figma / Sketch)</li>
                  <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Coolors.co contrast checker</li>
                  <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Adobe Color, instrumente de accesibilitate</li>
                </ul>
              </div>
              <div className="px-6 py-10 md:px-10 md:py-4">
                <h3 className="mb-6 text-2xl font-bold text-[#22d3ee]">Instrumente pentru dezvoltatori</h3>
                <ul className="space-y-3 text-lg text-white/80">
                  <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Chrome DevTools Lighthouse</li>
                  <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Firefox Accessibility Inspector</li>
                  <li className="flex items-start gap-4"><Bullet color="#EE22D3" />Extensia axe DevTools</li>
                  <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Instrumentul WAVE</li>
                  <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Pa11y (linie de comandă)</li>
                </ul>
              </div>
              <div className="px-6 py-10 md:px-10 md:py-4">
                <h3 className="mb-6 text-2xl font-bold text-[#22d3ee]">Testare manuală</h3>
                <ul className="space-y-3 text-lg text-white/80">
                  <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Testați în lumină puternică</li>
                  <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Reduceți luminozitatea ecranului</li>
                  <li className="flex items-start gap-4"><Bullet color="#EE22D3" />Folosiți filtrul de lumină albastră</li>
                  <li className="flex items-start gap-4"><Bullet color="#EE3D22" />Testați cu ochelari de soare</li>
                  <li className="flex items-start gap-4"><Bullet color="#22d3ee" />Simulați probleme de vedere</li>
                </ul>
              </div>
            </div>

            <div className="mt-28">
              <SubHeading>Sfaturi pentru testare</SubHeading>
              <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
                <div>
                  <h4 className="mb-2 text-2xl font-bold text-[#22d3ee]">Metoda „Squint Test”</h4>
                  <p className="text-lg leading-relaxed text-white/80">
                    Închide parțial ochii când te uiți la design. Elementele importante trebuie să rămână vizibile.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 text-2xl font-bold text-[#22d3ee]">Testul „5 secunde”</h4>
                  <p className="text-lg leading-relaxed text-white/80">
                    Utilizatorii trebuie să poată identifica și citi informațiile principale în 5 secunde.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 text-2xl font-bold text-[#22d3ee]">Simularea daltonismului</h4>
                  <p className="text-lg leading-relaxed text-white/80">
                    Folosește simulatoare online sau filtre ca să vezi cum percep designul persoanele cu daltonism.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 text-2xl font-bold text-[#22d3ee]">Testarea pe dispozitive</h4>
                  <p className="text-lg leading-relaxed text-white/80">
                    Ecranele diferite redau culorile diferit. Testează pe mai multe dispozitive și setări.
                  </p>
                </div>
              </div>
            </div>
          </Section>

          {/* Recapitulare */}
          <section className="text-left">
            <h3 className="mb-6 text-3xl font-bold text-[#EE22D3]">Recapitulare</h3>
            <p className="mb-12 text-lg leading-loose text-white/80">
              Contrastul se măsoară printr-un raport între luminanțe, iar standardul WCAG AA cere minimum 4.5:1 pentru
              text normal. Următorul pas este să afli cum aplici aceste reguli în accesibilitatea cromatică.
            </p>
            <Btn variant="solid" onClick={() => navigate('/teorie/accesibilitate')}>
              Următoarea lecție: Accesibilitate cromatică
            </Btn>
          </section>
        </main>
      </div>
    </div>
  );
}