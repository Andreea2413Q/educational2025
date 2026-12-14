import { useEffect } from 'react';
import { useNavigate } from 'react-router';

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | evidențieri = auriu (#EE3D22) | fundal = #0f0a1f

// ---------- Date ----------
const intro = [
  'Temperatura culorilor nu înseamnă cât de fierbinte este ceva. Este felul în care „simțim” o culoare: roșul, portocaliul și galbenul ni se par calde, ca focul, iar albastrul și violetul ni se par reci, ca gheața sau cerul senin. Aceste senzații ne influențează starea de spirit, concentrarea și chiar cât de ușor adormim.',
  'Pentru lumină, temperatura culorii se măsoară în grade Kelvin (K). Gândește-te la un metal încălzit: la început e roșiatic, apoi devine portocaliu, galben și, la temperaturi foarte mari, alb-albăstrui. Așa a apărut scara: cu cât numărul de K este mai mic, cu atât lumina e mai „caldă” (spre roșu), iar cu cât e mai mare, cu atât lumina e mai „rece” (spre albastru).',
  'Culorile calde (roșu, portocaliu, galben) au lungimi de undă mai mari, iar cele reci (albastru, violet) au lungimi de undă mai mici. Creierul nostru le asociază cu situații din viața reală: focul și apusul seamănă cu seara și odihna, iar cerul senin cu ziua și activitatea. Designerii, fotografii, arhitecții și marketerii aleg temperatura culorii tocmai pentru a crea o anumită stare.',
];

const overview = [
  ['Culorile calde', '1000K - 3500K', 'Relaxare, intimitate, confort', ['#EF4444', '#F97316', '#EAB308']],
  ['Culorile neutre', '3500K - 5000K', 'Echilibru, naturalețe, versatilitate', ['#D1D5DB', '#6B7280', '#374151']],
  ['Culorile reci', '5000K - 10000K', 'Alertă, concentrare, claritate', ['#3B82F6', '#06B6D4', '#14B8A6']],
];

const temperatureScience = [
  {
    category: 'Culorile calde',
    range: '1000K - 3500K',
    colors: ['#FF4500', '#FF6B35', '#FF8C42', '#FFB347', '#FFCCCB'],
    characteristics: [
      'Lungimi de undă mai mari (620-700nm)',
      'Fotoni cu energie mai mică',
      'Dominante la răsărit și la apus',
      'Seamănă cu lumina focului',
    ],
    physiology: 'Corpul tău are un „ceas” intern care îi spune când e timpul să fii treaz și când e timpul să dormi. Ca să adormi, creierul produce melatonina, un hormon care te face somnoros. Lumina albastră oprește producerea melatoninei, dar lumina caldă o oprește mult mai puțin. De aceea, seara, o lampă galbenă și caldă te lasă să te liniștești încet și să ți se facă somn, în timp ce o lumină foarte albă și puternică te poate ține treaz mult timp.',
    evolution: 'Foarte mulți ani, oamenii au avut doar două feluri de lumină: lumina soarelui în timpul zilei și lumina caldă a focului după apus. Focul de tabără însemna siguranță: te încălzea, ținea animalele sălbatice departe și era locul unde familia se aduna, mânca și povestea. De aceea se crede că oamenii leagă lumina caldă și portocalie de liniște, siguranță și odihnă la sfârșitul zilei. Chiar și acum, când vezi o lumânare sau o lampă caldă, te simți mai relaxat, fără să știi de ce.',
    examples: ['Flacăra lumânării (1900K)', 'Becul incandescent (2700K)', 'Lumina soarelui la apus (2000K)'],
  },
  {
    category: 'Culorile neutre',
    range: '3500K - 5000K',
    colors: ['#F5F5F5', '#DCDCDC', '#C0C0C0', '#A9A9A9', '#808080'],
    characteristics: [
      'Echilibru între toate lungimile de undă',
      'Arată culorile obiectelor fidel',
      'Obosesc mai puțin ochii',
      'Standard în fotografie și design',
    ],
    physiology: 'Lumina neutră este undeva la mijloc: nu are nici prea mult albastru, ca lumina rece, nici prea mult portocaliu, ca lumina caldă. De aceea nu îi spune corpului nici „adormi acum”, nici „fii cât mai treaz”. Ochii tăi văd culorile aproape așa cum sunt în realitate și se obosesc mai greu, iar tu poți citi, desena sau lucra confortabil, fără să te simți nici prea adormit, nici prea agitat.',
    evolution: 'Pe parcursul zilei, lumina soarelui este albă și puternică. În această lumină, strămoșii noștri vedeau foarte clar forma lucrurilor și culorile lor: puteau deosebi un fruct copt (roșu sau galben) de unul necopt (verde) sau puteau observa un animal ascuns printre tufe. Ochii noștri s-au obișnuit să vadă cel mai bine în această lumină, motiv pentru care fotografii, pictorii și designerii o aleg atunci când vor ca o culoare să se vadă exact așa cum este.',
    examples: ['Lumina de zi (5000K)', 'Becuri halogen (4000K)', 'Flash fotografic (5500K)'],
  },
  {
    category: 'Culorile reci',
    range: '5000K - 10000K',
    colors: ['#87CEEB', '#4169E1', '#0000FF', '#6A5ACD', '#9370DB'],
    characteristics: [
      'Lungimi de undă mai mici (380-500nm)',
      'Fotoni cu energie mai mare',
      'Se împrăștie mai mult în atmosferă (de aceea cerul e albastru)',
      'Dominante în mijlocul zilei',
    ],
    physiology: 'În ochii tăi există celule speciale care nu te ajută să vezi imaginile, ci doar să știi cât de multă lumină albastră este în jur. Când primesc multă lumină albastră, ele trimit creierului un mesaj: „e ziuă, fii treaz!”. Creierul oprește atunci melatonina, hormonul care te face somnoros, și te simți mai atent și mai activ. Asta e bine dimineața sau la școală, dar seara, dacă stai mult la telefon sau la televizor, creierul crede că încă e ziuă și îți vine mai greu să adormi.',
    evolution: 'Cerul senin de peste zi este albastru, așa că lumina albastră a ajuns să fie semnalul că ziua a început. Strămoșii noștri aveau nevoie să fie treji, atenți și activi cât era lumină, ca să găsească mâncare, să se ferească de pericole și să meargă la drum. De aceea, ceasul din corpul nostru folosește lumina albastră ca pe o „sonerie de dimineață”: când o vede, corpul se trezește și se pregătește pentru activitate, iar când ea dispare, corpul înțelege că se apropie noaptea.',
    examples: ['Cerul senin (10000K)', 'Ecranul de calculator (aproximativ 6500K)', 'Lumina zilei (5500K)'],
  },
];

const spectrumPoints = [
  ['Lumânare', '1900K', '#FFC233'],
  ['Apus de soare', '2000K', '#FF9A3C'],
  ['Bec LED cald', '2700K', '#FFC98B'],
  ['Bec cu filament', '3200K', '#FFD9A8'],
  ['Lumina zilei', '5500K', '#FFF4E5'],
  ['Ecran de calculator', '6500K', '#FFFFFF'],
  ['Cer înnorat', '7000K', '#DDE6FF'],
  ['Cer senin', '10000K', '#8FB4FF'],
];

const practicalApplications = [
  {
    field: 'Design interior',
    warmTechniques: 'Se folosesc becuri LED de 2700K-3000K în zonele de relaxare, se aleg nuanțe de portocaliu, galben și roșu pentru mobilier și textile, se adaugă materiale naturale precum lemnul, piatra și țesăturile și totul se completează cu lumină indirectă și difuză pentru ambianță.',
    coolTechniques: 'Se montează iluminat LED de 5000K-6500K în zonele de lucru, se alege o paletă de albastru, verde și violet, se folosesc materiale moderne precum metalul și sticla și se completează cu lumină directă și puternică, pentru a se vedea bine.',
    neutralTechniques: 'Se alege un iluminat reglabil între 3000K și 5000K, se pornește de la o bază neutră cu accente de culoare, se combină materialele naturale cu cele moderne și se împarte lumina pe zone, câte un sistem pentru fiecare colț al camerei.',
    example: 'Restaurantele și cafenelele folosesc de obicei becuri calde, în jur de 2700K, ca să pară primitoare. Birourile și școlile folosesc lumină neutră sau rece, de 4000K-6500K, ca să vezi bine și să rămâi atent.',
    science: 'Lumina caldă face o cameră să pară mai primitoare, iar lumina rece ajută ochii să vadă mai clar detaliile. De aceea alegem alt bec pentru bucătărie sau birou decât pentru dormitor.',
  },
  {
    field: 'Branding și marketing',
    warmTechniques: 'Se folosesc roșu și portocaliu pentru atenție și energie, auriu pentru lux și exclusivitate, roz pentru produse dulci sau pentru public tânăr și maro pentru naturalețe și tradiție.',
    coolTechniques: 'Se alege albastru pentru încredere și siguranță (bănci, tehnologie), verde pentru natură, sănătate și sustenabilitate, violet pentru creativitate și cyan pentru inovație și modernitate.',
    neutralTechniques: 'Se folosesc negru pentru eleganță și produse premium, alb pentru simplitate și curățenie, gri pentru profesionalism și stabilitate și bej pentru o căldură discretă.',
    example: 'McDonald\'s folosește roșu și galben, culori calde care se văd de departe și atrag privirea. IBM folosește albastru, o culoare rece asociată cu seriozitatea și încrederea.',
    science: 'Culorile nu schimbă ce simți în mod automat, dar îți dau o primă impresie despre un brand. Companiile aleg culori care se potrivesc cu ce vor să transmită și cu ce înseamnă culorile în cultura publicului lor.',
  },
  {
    field: 'Fotografie și film',
    warmTechniques: 'Pentru scene romantice și atmosferă intimă se folosesc filtru portocaliu sau chihlimbariu și lumină de bec cu filament, se fotografiază în golden hour (ora de aur) pentru portrete plăcute și imaginea se colorează spre galben în postproducție.',
    coolTechniques: 'Pentru thriller sau SF se folosește filtru albastru, pentru claritate se alege lumină LED de zi, se fotografiază în blue hour (ora albastră) pentru peisaje dramatice și imaginea se colorează spre cyan în postproducție.',
    neutralTechniques: 'Se alege un iluminat echilibrat pentru culori corecte, lumină naturală pentru realism, un balans de alb precis la fotografiile de produs și o colorare neutră pentru documentare.',
    example: 'În filmul „Mad Max: Fury Road”, scenele de zi din deșert au tonuri portocalii, iar scenele de noapte au tonuri albastre. Contrastul dintre cele două ajută privitorul să simtă diferența dintre ziua arzătoare și noaptea rece.',
    science: 'Portocaliul și albastrul sunt aproape opuse pe cercul cromatic, de aceea se completează bine. Lumina caldă face și pielea să pară mai plăcută, iar lumina rece scoate în evidență detaliile și textura.',
  },
  {
    field: 'Tehnologie și UI/UX',
    warmTechniques: 'Se activează moduri „Night” sau „Warm” pentru ochi mai odihniți seara, se folosește roșu sau portocaliu pentru notificările de alertă, culori calde pentru butoanele de acțiune și tonuri calde pentru brandurile produselor destinate publicului larg.',
    coolTechniques: 'Se alege albastru sau verde pentru aplicațiile de productivitate, alb și albastru pentru aplicațiile medicale, palete reci pentru software profesional și verde sau albastru pentru indicatorii de stare.',
    neutralTechniques: 'Se alege o temă întunecată cu griuri pentru confort la citit, un fundal alb pentru lizibilitate maximă, culori de accent pe o bază neutră și o adaptare automată la ora din zi.',
    example: 'Telefoanele au moduri precum Night Shift (iOS), care fac ecranul mai cald seara. Aplicațiile de lucru folosesc de obicei albastru, o culoare asociată cu concentrarea și încrederea.',
    science: 'Ecranele emit multă lumină albastră, iar lumina albastră de seară poate întârzia adormirea. De aceea apar modurile de noapte, care fac imaginea mai caldă.',
  },
];

// ---------- SEO ----------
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

// ---------- Componente (aceleași ca la percepție) ----------
const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

const stack = 'flex flex-col';
const grid3c = 'grid grid-cols-1 gap-x-0 gap-y-16 sm:grid-cols-2 lg:grid-cols-3';

const colLinesStacked = 'border-t first:border-t-0';

const colLines3 =
  'border-t sm:border-t-0 sm:max-lg:border-r sm:max-lg:[&:nth-child(2n)]:border-r-0 lg:border-r lg:[&:nth-child(3n)]:border-r-0 last:!border-r-0';

const Col = ({ children, three = false }) => (
  <div className={`border-white/40 px-2 py-8 sm:px-8 lg:px-10 ${three ? colLines3 : colLinesStacked}`}>{children}</div>
);

const Btn = ({ onClick, variant = 'outline', pressed, children }) => {
  const styles = {
    outline: 'rounded-lg border border-[#22d3ee]/60 px-3 py-1.5 text-[#22d3ee] md:px-4 md:py-2',
    solid: 'rounded-xl bg-[#EE3D22] px-4 py-2 text-white shadow-lg md:px-6 md:py-3',
  };
  return (
    <button onClick={onClick} aria-pressed={pressed} className={`text-sm font-semibold md:text-base ${styles[variant]} ${focus}`}>
      {children}
    </button>
  );
};

const Section = ({ title, intro, children }) => (
  <section className="mb-16 md:mb-24 lg:mb-32">
    <h2 className="mb-4 text-xl font-bold text-[#EE22D3] md:text-2xl lg:mb-6 lg:text-3xl">{title}</h2>
    {intro && <p className="mb-10 text-sm leading-relaxed text-white md:text-base lg:text-xl">{intro}</p>}
    {children}
  </section>
);

const Box = ({ title, children }) => (
  <div className="border border-white/40 p-6 md:p-10">
    {title && <h3 className="mb-4 text-lg font-semibold text-[#22d3ee] md:text-xl lg:text-2xl">{title}</h3>}
    {children}
  </div>
);

const Label = ({ children, large = false, xl = false }) => (
  <p className={`mb-1 font-semibold text-[#EE3D22] ${xl ? 'text-lg md:text-xl' : large ? 'text-base md:text-lg' : 'text-sm'}`}>{children}</p>
);

const Txt = ({ children, large = false }) => (
  <p className={`leading-relaxed text-white ${large ? 'text-base md:text-lg lg:text-xl' : 'text-sm md:text-base'}`}>{children}</p>
);

const Field = ({ label, text, large = false, labelLarge = large, labelXL = false }) => (
  <div className="mb-4">
    <Label large={labelLarge} xl={labelXL}>{label}</Label>
    <Txt large={large}>{text}</Txt>
  </div>
);

const BulletList = ({ items, large = false }) => (
  <ul className={`space-y-3 text-white ${large ? 'text-base md:text-lg lg:text-xl' : 'text-sm md:text-base lg:text-lg'}`}>
    {items.map((item, i) => {
      const color = ['#EE3D22', '#22d3ee', '#EE22D3'][i % 3];
      return (
        <li key={item} className="flex items-start gap-3 lg:gap-4">
          <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full lg:mt-2.5" style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }} />
          <span>{item}</span>
        </li>
      );
    })}
  </ul>
);

const SentenceField = ({ label, text }) => (
  <div className="mb-6">
    <Label xl>{label}</Label>
    <Txt large>{text}</Txt>
  </div>
);

const ListField = ({ label, items }) => (
  <div className="mb-6">
    <Label large>{label}</Label>
    <BulletList items={items} />
  </div>
);

const ColTitle = ({ children }) => (
  <h3 className="mb-4 text-lg font-bold text-[#22d3ee] md:text-xl lg:text-2xl">{children}</h3>
);

const TwoCols = ({ left, right }) => (
  <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:divide-x md:divide-white/40">
    <div className="md:pr-8">{left}</div>
    <div className="md:pl-8">{right}</div>
  </div>
);

const Swatches = ({ colors, size = 'h-8 w-8' }) => (
  <div aria-hidden="true" className="flex gap-2">
    {colors.map((c) => (
      <span key={c} className={`${size} rounded-full`} style={{ backgroundColor: c }} />
    ))}
  </div>
);

// ---------- Pagina ----------
export default function ColorTemperaturePage() {
  const navigate = useNavigate();
  const goTo = (path) => {
    window.scrollTo(0, 0);
    navigate(path);
  };

  return (
    <div className="relative mx-auto min-h-screen w-[95%] overflow-hidden bg-[#0f0a1f]">
      <Seo
        title="Temperatura culorilor: calde, reci și neutre pe scara Kelvin"
        description="Află diferența dintre culorile calde, reci și neutre, ce înseamnă scara Kelvin și cum se aplică în design, fotografie și branding."
      />
      <div className="relative z-10 px-2 md:px-4">
        <header className="mx-auto w-full px-2 pb-12 pt-12 text-center md:px-4 md:pb-16 md:pt-16">
          <div className="mb-8 text-left md:mb-12">
            <Btn onClick={() => goTo('/teorie')}>Înapoi la Teorie</Btn>
          </div>
          <h1 className="mb-6 text-2xl font-bold text-[#EE22D3] md:mb-8 md:text-3xl lg:text-4xl">Temperatura Culorilor</h1>
          <p className="ml-0 text-left text-sm leading-relaxed text-albastru-deschis md:ml-[5%] md:text-base lg:ml-[10%] lg:text-xl">
            Diferența dintre culorile calde și reci și impactul lor asupra ambianței, stării de spirit și comportamentului uman.
          </p>
        </header>

        <main className="mx-auto">
          <Section title="Călătoria prin spectrul termic">
            <div className="mb-10 space-y-4">
              {intro.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-white md:text-base lg:text-xl">{p}</p>
              ))}
            </div>

            <div className="mb-12">
              <Box title="Spectrul complet al temperaturii">
                <div className="mb-8">
                  <Txt large>
                    Un spectru este șirul complet de culori sau de variante ale unui lucru, așezate în ordine, de la un capăt la celălalt, la fel cum vezi culorile curcubeului una lângă alta fără să existe un salt brusc între ele; în cazul temperaturii culorii, spectrul începe cu lumina foarte caldă, roșiatică, de la flacăra unei lumânări (aproximativ 1000K-2000K), trece prin galbenul becurilor obișnuite și prin albul luminii zilei, și se termină cu lumina foarte rece, albăstruie, a cerului senin (aproximativ 10000K), așa încât bara de mai jos îți arată, dintr-o privire, toate felurile de lumină pe care le putem întâlni, de la cea mai caldă la cea mai rece.
                  </Txt>
                </div>
                <div
                  className="mb-6 h-16 w-full border border-white/40"
                  style={{ background: 'linear-gradient(to right, #ff4500, #ff8c42, #ffb347, #ffffff, #87ceeb, #4169e1)' }}
                  role="img"
                  aria-label="Degradeu de la roșu-portocaliu (1000K) la albastru (10000K)"
                />
                <div className="mb-6 flex justify-between text-sm font-bold text-white md:text-base">
                  <span>1000K</span>
                  <span>5500K</span>
                  <span>10000K</span>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {spectrumPoints.map(([name, k, color]) => (
                    <div key={name}>
                      <p className="text-base font-bold md:text-lg" style={{ color }}>{name}</p>
                      <p className="text-sm md:text-base" style={{ color }}>{k}</p>
                    </div>
                  ))}
                </div>
              </Box>
            </div>

            <div className={`mb-12 ${grid3c}`}>
              {overview.map(([name, range, mood, colors]) => (
                <Col key={name} three>
                  <ColTitle>{name}</ColTitle>
                  <p className="mb-2 text-xl font-bold text-[#EE3D22]">{range}</p>
                  <div className="mb-4">
                    <Txt>{mood}</Txt>
                  </div>
                  <Swatches colors={colors} />
                </Col>
              ))}
            </div>
          </Section>

          <Section title="Știința din spatele temperaturii" intro="De la fizica luminii la felul în care corpul reacționează: iată ce se întâmplă când vedem lumină caldă, neutră sau rece.">
            <div className={stack}>
              {temperatureScience.map((c) => (
                <Col key={c.category}>
                  <ColTitle>{c.category}</ColTitle>
                  <p className="mb-4 text-xl font-bold text-[#EE3D22]">{c.range}</p>
                  <div className="mb-6">
                    <Swatches colors={c.colors} size="h-10 w-10" />
                  </div>
                  <TwoCols
                    left={
                      <>
                        <ListField label="Caracteristici fizice" items={c.characteristics} />
                        <Field labelLarge label="Efect asupra corpului" text={c.physiology} />
                      </>
                    }
                    right={
                      <>
                        <Field labelLarge label="Avantaj evolutiv" text={c.evolution} />
                        <ListField label="Exemple" items={c.examples} />
                      </>
                    }
                  />
                </Col>
              ))}
            </div>
          </Section>

          <Section title="Aplicații practice" intro="Profesioniștii aleg temperatura culorii în funcție de ce vor să facă oamenii să simtă sau să facă.">
            <div className={stack}>
              {practicalApplications.map((app) => (
                <Col key={app.field}>
                  <ColTitle>{app.field}</ColTitle>
                  <TwoCols
                    left={
                      <>
                        <SentenceField label="Tehnici cu culori calde" text={app.warmTechniques} />
                        <SentenceField label="Tehnici cu culori reci" text={app.coolTechniques} />
                      </>
                    }
                    right={
                      <>
                        <SentenceField label="Tehnici cu culori neutre" text={app.neutralTechniques} />
                        <Field labelXL label="Exemplu practic" text={app.example} />
                        <Field labelXL label="Baza științifică" text={app.science} />
                      </>
                    }
                  />
                </Col>
              ))}
            </div>
          </Section>

          <section className="mt-[4%] mb-[5%] text-left">
            <h2 className="mb-4 text-xl font-bold text-[#EE22D3] md:text-2xl lg:mb-6 lg:text-3xl">Recapitulare</h2>
            <p className="mb-10 text-sm leading-relaxed text-white md:text-base lg:text-xl">
              Temperatura culorilor arată cât de „caldă” sau „rece” ni se pare o culoare sau o lumină. Am văzut scara Kelvin, efectele asupra corpului și minții și felul în care
              designerii, fotografii și marketerii o folosesc pentru a crea o anumită atmosferă.
            </p>
            <div className="flex flex-wrap gap-4">
              <Btn variant="solid" onClick={() => goTo('/teorie/natura')}>
                Următorul: Culorile în Natură
              </Btn>
              <Btn onClick={() => goTo('/quiz')}>Quiz: Temperatura Culorilor</Btn>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}