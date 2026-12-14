import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | evidențieri = auriu (#EE3D22) | fundal = #0f0a1f

// ---------- Date ----------
const intro = [
  'Vederea în culori este una dintre cele mai complexe și fascinante funcții ale sistemului nervos uman. În fiecare secundă, ochiul tău procesează milioane de fotoni (un foton este o particulă de lumină atât de mică încât nu o poți vedea, iar lumina unui bec este făcută din miliarde de astfel de particule), transformându-i în informații precise despre lumea înconjurătoare. Acest proces, care pare atât de natural și eficient, implică de fapt o cascadă incredibil de sofisticată de reacții biochimice și procesări neuronale.',
  'Culorile nu există în realitate, ele sunt construcții ale creierului nostru. Ceea ce numim "roșu" este de fapt interpretarea creierului pentru anumite lungimi de undă ale luminii (aproximativ 620-750nm). Lungimea de undă arată cât de lungă este o „undă” de lumină, la fel ca valurile mării: unele sunt mai scurte, altele mai lungi. Ea se măsoară în nanometri (nm), iar un nanometru este de un milion de ori mai mic decât un milimetru. Fiecare culoare are propria lungime de undă: violetul are unde scurte, iar roșul unde lungi. Ochiul uman poate distinge peste 10 milioane de nuanțe diferite, o performanță care depășește cu mult capacitățile oricărui instrument creat de om. Această sensibilitate extraordinară ne permite să navigăm prin lume, să identificăm hrana, să recunoaștem emoțiile și să apreciem frumusețea.',
  'Dar sistemul vizual nu este doar un receptor pasiv, el interpretează, ajustează și uneori ne "înșeală" prin iluziile optice. Înțelegerea acestor mecanisme nu este doar o curiozitate științifică, ci o cunoaștere practică esențială pentru designeri, artiști, marketeri și oricine dorește să comunice eficient prin mijloace vizuale.',
];

const performance = ['Detectează diferențe de 1nm în lungimea de undă', 'Procesează informația în doar 13 milisecunde', 'Se adaptează la 10 miliarde de niveluri de luminozitate', 'Menține constanța culorii în condiții variabile'];

const stats = [
  ['3 tipuri', 'de conuri pentru vederea în culori (conurile sunt celule mici din ochi, în formă de con, care simt culorile)'],
  ['10M+', 'culori distincte pe care le poate percepe ochiul'],
  ['380-700nm', 'intervalul lungimilor de undă ale luminii pe care o vedem, de la violet la roșu'],
];

// [parte, funcția generală, rolul în percepția culorilor, detalii științifice]
const eyeAnatomy = [
  ['Cornea', 'Este „geamul” transparent din fața ochiului și prima lentilă prin care trece lumina.', 'Strânge lumina și o îndreaptă spre interior, ca să vezi clar culorile.', 'Nu are vase de sânge, ca să rămână complet transparentă, și face cea mai mare parte din strânsul luminii.'],
  ['Retina', 'Este „ecranul” din spatele ochiului, pe care se formează imaginea, ca pe pânza de la cinema.', 'Are celule speciale (conuri și bastonașe) care transformă lumina în semnale trimise la creier.', 'Conține peste 120 de milioane de bastonașe și aproximativ 6 milioane de conuri.'],
  ['Conuri', 'Sunt celule mici din retină, în formă de con, care simt culorile.', 'Sunt de trei feluri: unele reacționează mai ales la albastru, altele la verde, altele la roșu. Creierul le combină și vezi toate celelalte culori.', 'Funcționează bine când e lumină multă. Cele mai multe sunt în fovea, punctul din mijlocul retinei unde vedem cel mai clar.'],
  ['Bastonașe', 'Sunt celule mici, în formă de bețișor, care te ajută să vezi când e întuneric.', 'Nu văd culori, de aceea seara lucrurile par gri.', 'Sunt de aproximativ 500 de ori mai sensibile la lumină decât conurile, dar văd doar în nuanțe de gri.'],
  ['Iris', 'Este partea colorată a ochiului, care face pupila (punctul negru din mijloc) mai mare sau mai mică.', 'Lasă să intre cât trebuie de multă lumină: dacă e prea puțină, culorile se văd șterse, iar dacă e prea multă, te deranjează.', 'La lumină puternică pupila se micșorează (aproximativ 2mm), iar în întuneric se mărește (aproximativ 8mm).'],
  ['Cristalinul', 'Este a doua lentilă, în spatele pupilei, care își schimbă forma ca să vezi clar și aproape, și departe.', 'Face imaginea clară pe retină, ca să nu se vadă culorile și detaliile încețoșate.', 'Cu vârsta devine puțin mai galben, așa că albastrul și violetul se văd mai slab.'],
];

const cones = [
  ['S', 'Conuri S (Short)', 'Sensibile la albastru-violet', '420nm | ~2% din conuri', '#3B82F6'],
  ['M', 'Conuri M (Medium)', 'Sensibile la verde', '530nm | ~32% din conuri', '#22C55E'],
  ['L', 'Conuri L (Long)', 'Sensibile la roșu', '560nm | ~64% din conuri', '#EF4444'],
];

const gray = <div className="aspect-square w-1/2 bg-gray-400" />;
const redBox = <div className="aspect-square w-full bg-red-500" />;

const opticalIllusions = [
  {
    name: 'Contrastul simultan',
    description: 'Aceeași culoare pare diferită pe fundaluri diferite.',
    mechanism: 'Ochiul compară mereu o culoare cu cele din jurul ei. Lângă roșu, griul pare puțin verzui, iar lângă albastru pare puțin gălbui. Așa vedem mai ușor unde se termină un obiect și unde începe altul, dar griul ni se pare că își schimbă culoarea.',
    explanation: 'Pătratele gri sunt identice, dar par diferite din cauza contrastului cu fundalul.',
    demo: (
      <div className="grid grid-cols-2 gap-4">
        <div className="flex aspect-square items-center justify-center bg-red-600">{gray}</div>
        <div className="flex aspect-square items-center justify-center bg-blue-600">{gray}</div>
      </div>
    ),
  },
  {
    name: 'Adaptarea cromatică',
    description: 'Ochiul se adaptează la dominanta de culoare.',
    mechanism: 'După expunerea prelungită la o culoare, sensibilitatea la acea culoare scade temporar.',
    explanation: 'După ce privești verdele, vei vedea o imagine reziduală (afterimage) roșiatică pe fundalul alb.',
    demo: (
      <div className="grid grid-cols-2 gap-4 text-center text-base">
        <div>
          <div className="aspect-square w-full bg-green-500" />
          <p className="mt-2 font-bold text-white">Privește 30s</p>
        </div>
        <div>
          <div className="aspect-square w-full bg-white" />
          <p className="mt-2 font-bold text-white">Apoi aici</p>
        </div>
      </div>
    ),
  },
  {
    name: 'Iluzia Bezold',
    description: 'Liniile subțiri schimbă percepția culorii de bază.',
    mechanism: 'Creierul face o medie a culorilor din zonele mici, modificând percepția generală.',
    explanation: 'Același roșu pare diferit cu linii albe vs. negre datorită efectului de medie optică.',
    demo: (
      <div className="flex gap-4">
        {['border-white opacity-50', 'border-black opacity-30'].map((lines) => (
          <div key={lines} className="relative aspect-square flex-1 bg-red-500">
            <div className="absolute inset-0 flex flex-col">
              {[...Array(8)].map((_, i) => (
                <div key={i} className={`flex-1 border-b-4 ${lines}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    name: 'Constanța culorii',
    description: 'Percepem aceeași culoare în condiții diferite de lumină.',
    mechanism: 'Creierul compensează automat pentru temperatura de culoare a luminii ambientale.',
    explanation: 'Roșul pare constant deși lumina ambientală modifică lungimile de undă reflectate.',
    demo: (
      <div className="grid grid-cols-3 gap-3 text-center text-sm text-gray-800">
        {[['bg-yellow-200', 'Lumină caldă'], ['bg-white', 'Lumină neutră'], ['bg-blue-100', 'Lumină rece']].map(([bg, label]) => (
          <div key={label} className={`flex flex-col items-center gap-2 p-3 ${bg}`}>
            {redBox}
            {label}
          </div>
        ))}
      </div>
    ),
  },
];

const avantaje = ['Detectarea rapidă a marginilor și mișcării (pentru supraviețuire)', 'Compensarea automată pentru condițiile de lumină variabile', 'Economisirea energiei prin procesarea eficientă', 'Îmbunătățirea contrastului pentru recunoașterea obiectelor'];
const limitari = ['Sistemul vizual nu a evoluat pentru ecrane și lumină artificială', 'Confuzia între stimuli artificiali și naturali', 'Oboseala vizuală în medii digitale', 'Interpretarea greșită a culorilor pe dispozitive'];

const practicalApplications = [
  {
    field: 'Design UI/UX',
    summary: 'În design UI/UX, contrastul simultan face ca butoanele să iasă în evidență pe fundalul paginii. Combinațiile care creează vibrații optice, cum este roșul pur pe verde pur, sunt evitate, pentru că obosesc ochii. Designurile se testează în diferite condiții de lumină, iar interfețele folosite mult timp țin cont de adaptarea cromatică, adică de felul în care ochiul se obișnuiește cu o culoare.',
    example: 'Instagram folosește fundaluri neutre pentru a face fotografiile să pară mai vibrante prin contrast.',
    science: 'Contrastul simultan face ca fundalul gri să intensifice culorile din poze prin mecanismul opponent-color.',
  },
  {
    field: 'Artă și ilustrație',
    summary: 'În artă și ilustrație, contrastul simultan creează efecte dramatice, iar temperatura culorii dă atmosfera scenei: tonurile calde sugerează căldură, cele reci sugerează răceală. Culorile complementare produc o vibrație optică controlată, iar constanța culorii face scenele să pară realiste.',
    example: 'Pictorul Georges Seurat a creat tabloul „O duminică după-amiază pe insula Grande Jatte" din mii de puncte mici de culoare pură, puse unul lângă altul. De aproape vezi doar puncte, dar de la distanță ochiul le unește într-o imagine întreagă.',
    science: 'Tehnica se numește pointillism (de la „point", adică „punct"). Pictorul nu amestecă vopselele pe paletă, ci pune pe pânză puncte mici de culori pure, unul lângă altul. De exemplu, puncte albastre și galbene, puse foarte aproape, par verzi când te uiți de la distanță. Asta se întâmplă pentru că punctele sunt prea mici ca să le vezi separat, iar ochiul și creierul tău le amestecă singure. Se numește fuziune optică. Culorile obținute așa par mai strălucitoare decât cele amestecate pe paletă. Același principiu îl folosesc și ecranele: telefonul tău e făcut din puncte minuscule roșii, verzi și albastre, pe care creierul le vede ca o imagine completă.',
  },
  {
    field: 'Iluminat și arhitectură',
    summary: 'În iluminat și arhitectură, temperatura de culoare a luminii se alege pentru confortul vizual, iar iluminatul schimbă felul în care percepem un spațiu. Se evită flickerul, adică pâlpâirea luminii, care obosește sistemul vizual, iar lumina se adaptează la ritmurile circadiene, adică la ciclul de somn și veghe al corpului.',
    example: 'Spitalele folosesc lumina albastră dimineața și caldă seara pentru a regla somnul pacienților.',
    science: 'În ochii tăi există niște celule speciale care nu te ajută să vezi imaginile, ci doar să știi cât de multă lumină albastră este afară. Lumina albastră seamănă cu lumina de la prânz, așa că ele spun creierului: „E ziuă, fii treaz!". Seara, când lumina albastră dispare, creierul produce melatonina, o substanță care te face somnoros. De aceea, dacă stai seara mult la telefon, care are lumină albastră, adormi mai greu.',
  },
  {
    field: 'Marketing și publicitate',
    summary: 'În marketing și publicitate, culorile calde atrag rapid atenția, iar constanța culorii păstrează brandul recunoscut oriunde apare. Se țin cont de asocierile culturale ale culorilor, iar vizibilitatea se testează în diferite medii.',
    example: 'Coca-Cola folosește roșu pentru că este o culoare care atrage atenția și se reține ușor.',
    science: 'Roșul este culoarea la care creierul nostru reacționează cel mai repede. Gândește-te la semnele de oprire, la stopurile mașinilor sau la butoanele de alarmă: toate sunt roșii, pentru că roșul ne spune „fii atent!". Când vezi mult roșu, corpul tău se poate pregăti puțin, ca atunci când te grăbești, iar inima bate un pic mai repede. Marketerii folosesc acest efect ca să te facă să observi un produs sau o reducere.',
  },
];

// ---------- Componente (aceleași ca la simbolistica) ----------
const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

// 1 coloană (telefon), 2 (sm), 3 (lg), 4 (xl)
const grid = 'grid grid-cols-1 gap-x-0 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
const grid2c = 'grid grid-cols-1 gap-x-0 gap-y-16 sm:grid-cols-2';
const grid3c = 'grid grid-cols-1 gap-x-0 gap-y-16 sm:grid-cols-2 lg:grid-cols-3';
const grid3 = 'grid grid-cols-1 gap-y-12 sm:grid-cols-3 sm:divide-x sm:divide-white/40';

const colLines =
  'border-t sm:border-t-0 sm:max-lg:border-r sm:max-lg:[&:nth-child(2n)]:border-r-0 lg:max-xl:border-r lg:max-xl:[&:nth-child(3n)]:border-r-0 xl:border-r xl:[&:nth-child(4n)]:border-r-0 last:!border-r-0';

const colLines2 =
  'border-t sm:border-t-0 sm:border-r sm:[&:nth-child(2n)]:border-r-0 last:!border-r-0';

const colLines3 =
  'border-t sm:border-t-0 sm:max-lg:border-r sm:max-lg:[&:nth-child(2n)]:border-r-0 lg:border-r lg:[&:nth-child(3n)]:border-r-0 last:!border-r-0';

const Col = ({ children, three = false, two = false }) => (
  <div className={`border-white/40 px-2 py-8 sm:px-8 lg:px-10 ${three ? colLines3 : two ? colLines2 : colLines}`}>{children}</div>
);

const Btn = ({ onClick, variant = 'outline', children }) => {
  const styles = {
    outline: 'rounded-lg border border-[#22d3ee]/60 px-3 py-1.5 text-[#22d3ee] md:px-4 md:py-2',
    solid: 'rounded-xl bg-[#EE3D22] px-4 py-2 text-white shadow-lg md:px-6 md:py-3',
  };
  return (
    <button onClick={onClick} className={`text-sm font-semibold md:text-base ${styles[variant]} ${focus}`}>
      {children}
    </button>
  );
};

const Section = ({ title, intro, large = false, children }) => (
  <section className="mb-16 md:mb-24 lg:mb-32">
    <h2 className="mb-4 text-xl font-bold text-[#EE22D3] md:text-2xl lg:mb-6 lg:text-3xl">{title}</h2>
    {intro && (
      <p className={`mb-10 leading-relaxed text-white ${large ? 'text-base md:text-lg lg:text-2xl' : 'text-sm md:text-base lg:text-xl'}`}>{intro}</p>
    )}
    {children}
  </section>
);

const Box = ({ title, children }) => (
  <div className="border border-white/40 p-6 md:p-10">
    {title && <h3 className="mb-4 text-lg font-semibold text-[#22d3ee] md:text-xl lg:text-2xl">{title}</h3>}
    {children}
  </div>
);

const Label = ({ children, large = false }) => (
  <p className={`mb-1 font-semibold text-[#EE3D22] ${large ? 'text-base md:text-lg' : 'text-sm'}`}>{children}</p>
);

const Txt = ({ children, large = false }) => (
  <p className={`leading-relaxed text-white ${large ? 'text-base md:text-lg lg:text-xl' : 'text-sm md:text-base'}`}>{children}</p>
);

const Field = ({ label, text, large = false, labelLarge = large }) => (
  <div className="mb-4">
    <Label large={labelLarge}>{label}</Label>
    <Txt large={large}>{text}</Txt>
  </div>
);

const BulletList = ({ items, large = false }) => (
  <ul className={`space-y-3 text-white ${large ? 'text-base md:text-lg lg:text-xl' : 'text-sm md:text-base lg:text-lg'}`}>
    {items.map((item, i) => {
      const color = ['#EE3D22', '#22d3ee', '#EE22D3'][i % 3];
      return (
        <li key={item} className="flex items-start gap-3 lg:gap-4">
          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full lg:mt-2.5" style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }} />
          <span>{item}</span>
        </li>
      );
    })}
  </ul>
);

const ColTitle = ({ children }) => (
  <h3 className="mb-4 text-lg font-bold text-[#22d3ee] md:text-xl lg:text-2xl">{children}</h3>
);





// ---------- SEO ----------
// ---------- SEO ----------
const SEO_TITLE = 'Percepția vizuală: cum vedem culorile și iluziile optice';
const SEO_DESCRIPTION = 'Află cum percepe ochiul culorile, ce rol au conurile și bastonașele, de ce apar iluziile optice și cum le aplici în design.';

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





export default function VisualPerceptionPage() {
  useSeo();
  const navigate = useNavigate();
  const goTo = (path) => {
  window.scrollTo(0, 0);
  navigate(path);
};
  const [fullscreen, setFullscreen] = useState(null);
  const opened = opticalIllusions.find((il) => il.name === fullscreen);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setFullscreen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="relative mx-auto min-h-screen w-[95%] overflow-hidden bg-[#0f0a1f]">
      <div className="relative z-10 px-2 md:px-4">
        <header className="mx-auto w-full px-2 pb-12 pt-12 text-center md:px-4 md:pb-16 md:pt-16">
          <div className="mb-8 text-left md:mb-12">
            <Btn onClick={() => goTo('/teorie')}>Înapoi la Teorie</Btn>
          </div>
          <h1 className="mb-6 text-2xl font-bold text-[#EE22D3] md:mb-8 md:text-3xl lg:text-4xl">Percepția Vizuală</h1>
          <p className="ml-0 text-left text-sm leading-relaxed text-albastru-deschis md:ml-[5%] md:text-base lg:ml-[10%] lg:text-xl">
            Cum ochiul uman percepe culorile și iluziile optice create de combinațiile cromatice. O explorare științifică a sistemului vizual uman.
          </p>
        </header>

        <main className="mx-auto pb-12 md:pb-16 lg:pb-24">
          <Section title="Minunea vederii în culori">
            <div className="mb-10 space-y-4">
              {intro.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-white md:text-base lg:text-xl">{p}</p>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:divide-x sm:divide-white/40">
              <div className="px-2 sm:px-8">
                <ColTitle>Performanțe extraordinare</ColTitle>
                <BulletList items={performance} />
              </div>
              <div className="px-2 sm:px-8">
                <ColTitle>Descoperiri științifice</ColTitle>
                <div className="space-y-4">
                  {stats.map(([value, label]) => (
                    <div key={value}>
                      <p className="text-2xl font-bold text-[#EE3D22]">{value}</p>
                      <Txt>{label}</Txt>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Section>

          <Section title="Anatomia ochiului și percepția culorilor" intro="Fiecare componentă a ochiului joacă un rol specific în transformarea luminii în percepția bogată a culorilor. O lentilă este o bucată transparentă și bombată care strânge razele de lumină într-un punct, ca o lupă. Ochiul are două lentile: cornea și cristalinul.">
            <img
              src="https://cdn.contentspeed.ro/slir/w400/pfarma.websales.ro/cs-content/cs-photos/articles/original/2367__1558018249.jpg.webp"
              alt="Anatomia ochiului"
              className="mx-auto mb-10 max-w-full"
            />
            <div className={grid3c}>
              {eyeAnatomy.map(([part, fn, colorRole, details]) => (
                <Col key={part} three>
                  <ColTitle>{part}</ColTitle>
                  <Field label="Funcția generală" text={fn} />
                  <Field label="Rolul în percepția culorilor" text={colorRole} />
                  <Field label="Detalii științifice" text={details} />
                </Col>
              ))}
            </div>
            <div className="mt-16">
              <Box title="Conurile și vederea tricromatică">
                <div className="mb-8 space-y-4">
                  <Txt large>
                    Lumina pe care o vedem este doar o parte din toată lumina care există. Lumina ultravioletă (UV) are unde mai scurte decât violetul, așa că ochiul nostru nu o vede.
                    Soarele ne trimite UV, iar ea este cea care ne bronzează sau ne face arsuri solare.
                  </Txt>
                  <Txt large>
                    Lumina infraroșie are unde mai lungi decât roșul și nici pe ea nu o vedem. O simțim ca fiind căldură, de exemplu de la soare sau de la un calorifer. Telecomanda televizorului trimite semnale cu infraroșu.
                  </Txt>
                </div>
                <img
                  src="https://media.istockphoto.com/id/1400512247/ro/vector/spectru-de-lumin%C4%83-vizibil%C4%83-infared-%C8%99i-ultraviolete-lungimea-de-und%C4%83-a-luminii-spectrul-de.jpg?s=612x612&w=0&k=20&c=ULQ479TzSDbGKTZyFdVp-IQpXCIiQvPQ4re2eS3mRbM="
                  alt="Spectrul luminii vizibile"
                  className="mx-auto mb-8 max-w-full"
                />
                <div className="mb-8">
                  <Txt large>
                    Vezi culorile datorită a trei tipuri de conuri, ca trei „ochelari” de culori diferite. Conurile S (Short, adică „scurt”) simt lumina albastră-violet, cu unde scurte.
                    Conurile M (Medium, „mediu”) simt lumina verde. Conurile L (Long, „lung”) simt lumina roșie, cu unde lungi.
                    Fiecare con spune creierului cât de multă lumină din „culoarea lui” a primit, iar creierul amestecă cele trei răspunsuri, ca un pictor care amestecă vopselele, și obține toate celelalte culori.
                    De exemplu, vezi galben când conurile L și M sunt activate împreună.
                  </Txt>
                </div>
                <div className={grid3}>
                  {cones.map(([letter, name, sens, info, hex]) => (
                    <div key={letter} className="px-2 text-center sm:px-8">
                      <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white" style={{ backgroundColor: hex }}>
                        {letter}
                      </span>
                      <h4 className="mb-2 text-xl font-bold text-[#22d3ee]">{name}</h4>
                      <Txt large>{sens}</Txt>
                      <p className="mt-1 text-xs text-white md:text-sm">Sensibilitate maximă: {info}</p>
                    </div>
                  ))}
                </div>
              </Box>
            </div>
          </Section>

          <Section title="Iluzii optice și mecanismele lor" large intro='O iluzie optică apare când ochiul și creierul tău văd altceva decât există în realitate, de exemplu o culoare care pare diferită sau o imagine care pare că se mișcă. Iluziile optice nu sunt "defecte" ale vederii, ci consecințe ale optimizărilor evolutive ale sistemului vizual pentru supraviețuire în lumea reală.'>
            <div className="space-y-8">
              {opticalIllusions.map((il) => (
                <Box key={il.name}>
                  <div className="grid items-center gap-8 lg:grid-cols-2">
                    <div>
                      <ColTitle>{il.name}</ColTitle>
                      <p className="mb-4 text-base text-white md:text-lg lg:text-xl">{il.description}</p>
                      <Field large label="Mecanism neuronal" text={il.mechanism} />
                      <Field large label="Explicație" text={il.explanation} />
                      <div className="mt-6 text-left">
                        <Btn onClick={() => setFullscreen(il.name)}>Vizualizează acest efect pe ecran complet</Btn>
                      </div>
                    </div>
                    <div>{il.demo}</div>
                  </div>
                </Box>
              ))}
            </div>
            <div className="mt-12">
              <Box title="De ce apar iluziile optice?">
                <div className="grid gap-8 md:grid-cols-2 md:divide-x md:divide-white/40">
                  <div className="md:pr-8">
                    <Label large>Avantaje evolutive</Label>
                    <BulletList large items={avantaje} />
                  </div>
                  <div className="md:pl-8">
                    <Label large>Limitări moderne</Label>
                    <BulletList large items={limitari} />
                  </div>
                </div>
              </Box>
            </div>
          </Section>

          <Section title="Aplicații practice în design și artă" intro="Înțelegerea percepției vizuale permite designerilor și artiștilor să creeze experiențe vizuale mai puternice și mai eficiente.">
            <div className={grid2c}>
              {practicalApplications.map((app) => (
                <Col key={app.field} two>
                  <ColTitle>{app.field}</ColTitle>
                  <Field labelLarge label="Principii de aplicat" text={app.summary} />
                  <Field labelLarge label="Exemplu practic" text={app.example} />
                  <Field labelLarge label="Baza științifică" text={app.science} />
                </Col>
              ))}
            </div>
          </Section>

          <Section title="Experimente interactive" intro="Testează-ți propria percepție vizuală cu aceste demonstrații.">
            <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:divide-x sm:divide-white/40">
              <div className="px-2 sm:px-8">
                <ColTitle>Test de acuitate cromatică</ColTitle>
                <div className="mb-4 grid grid-cols-4 gap-2">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="h-8" style={{ backgroundColor: `hsl(${120 + i * 2}, 70%, ${50 + (i % 4) * 10}%)` }} />
                  ))}
                </div>
                <Txt>Poți distinge toate nuanțele de verde?</Txt>
              </div>
              <div className="px-2 sm:px-8">
                <ColTitle>Testul Stroop</ColTitle>
                <div className="mb-4 space-y-2 text-2xl font-bold">
                  <div className="text-red-500">ALBASTRU</div>
                  <div className="text-blue-500">VERDE</div>
                  <div className="text-green-500">ROȘU</div>
                  <div className="text-yellow-500">VIOLET</div>
                </div>
                <Txt>Spune culoarea, nu cuvântul!</Txt>
              </div>
            </div>
          </Section>

          <section className="my-[4%] text-left">
            <h2 className="mb-4 text-xl font-bold text-[#EE22D3] md:text-2xl lg:mb-6 lg:text-3xl">Recapitulare</h2>
            <p className="mb-10 text-sm leading-relaxed text-white md:text-base lg:text-xl">
              Percepția vizuală este fundamentul oricărei comunicări vizuale eficiente. Am parcurs anatomia ochiului,
              iluziile optice și aplicațiile în design și artă. Cu aceste cunoștințe poți crea experiențe vizuale care funcționează în armonie cu sistemul nervos uman.
            </p>
            <div className="flex flex-wrap gap-4">
              <Btn variant="solid" onClick={() => goTo('/teorie/temperatura')}>
                Următorul: Temperatura Culorilor
              </Btn>
              <Btn onClick={() => goTo('/quiz')}>Quiz: Percepția Vizuală</Btn>
            </div>
          </section>
        </main>
      </div>

      {opened && (
        <div role="dialog" aria-modal="true" aria-label={opened.name} className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f0a1f]">
          <button
            onClick={() => setFullscreen(null)}
            aria-label="Închide"
            className={`absolute right-4 top-4 text-4xl font-bold leading-none text-red-500 ${focus}`}>
            X
          </button>
          <div className="max-h-[90vh] w-[90vw] overflow-auto">{opened.demo}</div>
        </div>
      )}
    </div>
  );
}