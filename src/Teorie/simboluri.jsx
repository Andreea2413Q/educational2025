import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | evidențieri = alb / auriu (#EE3D22) | fundal = #0f0a1f

// ---------- Date ----------
const group = (category, rows) => rows.map(([name, hex, meaning, cultural]) => ({ name, hex, category, meaning, cultural }));

const symbols = [
  ...group('primare', [
    ['Roșu', '#DC2626', 'Pasiune, energie, putere, dragoste', 'China: noroc, India: puritate, Occident: pericol'],
    ['Albastru', '#2563EB', 'Calm, încredere, stabilitate, infinit', 'Universal: pace, Asia: moarte, Occident: bărbătesc'],
    ['Galben', '#EAB308', 'Fericire, optimism, energie, creativitate', 'China: imperial, Egipt: eternitate, Occident: atenție'],
  ]),
  ...group('secundare', [
    ['Verde', '#16A34A', 'Natură, creștere, echilibru, sănătate', 'Islam: paradis, Irlanda: identitate, Universal: ecologie'],
    ['Portocaliu', '#EA580C', 'Entuziasm, căldură, creativitate, energie', 'Hinduism: sacru, Olanda: național, Buddhism: renunțare'],
    ['Violet', '#9333EA', 'Regalitate, spiritualitate, mister, lux', 'Roma: putere, Creștinism: penitență, Modern: creativitate'],
  ]),
  ...group('neutrii', [
    ['Alb', '#FFFFFF', 'Puritate, pace, simplitate, început nou', 'Occident: căsătorie, Asia: doliu, Universal: pace'],
    ['Negru', '#000000', 'Eleganță, putere, mister, autoritate', 'Occident: formal, Africa: maturitate, Universal: lux'],
    ['Gri', '#6B7280', 'Neutralitate, echilibru, maturitate, stabilitate', 'Business: profesionalism, Modern: minimalism, Universal: compromis'],
  ]),
  ...group('calde', [
    ['Roșu Închis', '#991B1B', 'Putere intensă, pasiune profundă, autoritate', 'Militar: rang, Religie: sacrificiu, Politică: revoluție'],
    ['Roz', '#EC4899', 'Feminitate, dragoste dulce, tandrețe, compasiune', 'Occident: feminin, Japonia: primăvara, Modern: diversitate'],
    ['Maro', '#A16207', 'Pământ, stabilitate, confort, naturalețe', 'Universal: natură, Artă: realism, Fashion: clasic'],
  ]),
  ...group('reci', [
    ['Turcoaz', '#0891B2', 'Claritate, comunicare, calm, protecție', 'Tibet: sacru, Amerindieni: protecție, Modern: tehnologie'],
    ['Indigo', '#4338CA', 'Intuiție, înțelepciune, spiritualitate profundă', 'India: tradițional, Artă: noblețe, Spiritual: chakra'],
    ['Cyan', '#0891B2', 'Prospețime, claritate, tehnologie, modernitate', 'Digital: inovație, Medical: sterilitate, Design: minimal'],
  ]),
  ...group('metalice', [
    ['Auriu', '#F59E0B', 'Bogăție, divinitate, succes, prestigiu', 'Universal: valoare, Religie: sacru, Business: premium'],
    ['Argintiu', '#9CA3AF', 'Modernitate, tehnologie, eleganță, luna', 'Tech: futurism, Fashion: sofisticat, Spiritual: feminin'],
  ]),
  ...group('pasteluri', [
    ['Roz Deschis', '#FBB6CE', 'Inocență, dulceață, calm, feminitate delicată', 'Copilărie: jucării, Design: minimalist, Fashion: romantic'],
    ['Albastru Deschis', '#93C5FD', 'Serenitate, încredere blândă, pace interioară', 'Bebeluși: băieți, Medical: calm, Design: clean'],
    ['Verde Deschis', '#86EFAC', 'Creștere nouă, speranță, prospețime, început', 'Primăvara: renaștere, Eco: sustenabil, Wellness: sănătate'],
  ]),
  ...group('culturale', [
    ['Șofran', '#F97316', 'Spiritualitate, renunțare, sacralitate', 'Hinduism: călugări, Buddhism: robă, India: sacru'],
    ['Jade', '#059669', 'Noroc, protecție, înțelepciune, echilibru', 'China: prosperitate, Asia: protecție, Feng Shui: armonie'],
    ['Murex', '#7C3AED', 'Regalitate antică, raritate, putere supremă', 'Roma: împărați, Bizanț: nobili, Istorie: putere'],
  ]),
].sort((a, b) => a.name.localeCompare(b.name, 'ro'));

const categoryNames = {
  toate: 'Toate Culorile',
  primare: 'Primare',
  secundare: 'Secundare',
  neutrii: 'Neutrii',
  calde: 'Calde',
  reci: 'Reci',
  metalice: 'Metalice',
  pasteluri: 'Pasteluri',
  culturale: 'Culturale',
};

const articles = [
  {
    title: 'Cum se formează simbolurile cromatice',
    paragraphs: [
      'Simbolismul culorilor nu apare din întâmplare, el se dezvoltă pe parcursul secolelor prin interacțiunea complexă dintre mediul natural, experiențele culturale și credințele spirituale ale fiecărui popor. Roșul devine simbolul puterii nu doar pentru că este culoarea sângelui și a focului, ci și pentru că pigmenții roșii erau rari și scumpi în antichitate, făcându-i accesibili doar celor cu statut înalt.',
      'Fiecare culoare din biblioteca noastră poartă în sine straturile acestor experiențe colective. Albastrul devine culoarea divinității pentru că cerul și oceanul, manifestări ale infinitului, sunt albastre. Verdele se asociază cu viața pentru că este culoarea vegetației care asigură supraviețuirea. Aceste conexiuni nu sunt arbitrare, ci reflectă legături profunde între percepția umană și lumea înconjurătoare.',
    ],
  },
  {
    title: 'Puterea psihologică a asocierilor',
    paragraphs: [
      'Când vedem o culoare, creierul nostru nu procesează doar informația vizuală, el activează instantaneu rețele întregi de asocieri, amintiri și emoții. Această reacție se întâmplă în mai puțin de 100 de milisecunde, mult înainte ca mintea conștientă să analizeze situația. Din acest motiv, culorile au o putere atât de mare în influențarea stărilor noastre emoționale și a deciziilor pe care le luăm.',
      'Galbenul nu ne face să simțim fericire pentru că "așa ne-am învățat", ci pentru că creierul nostru asociază galbenul cu lumina soarelui, care declanșează producția de serotonină, hormonul fericirii. Albastrul ne calmează pentru că este asociat cu cerul senin și apa limpede, elemente care în evoluția noastră au semnificat siguranță și abundență. Aceste răspunsuri sunt programate la nivel neuronal și transcend granițele culturale.',
    ],
  },
  {
    title: 'Evoluția și adaptarea simbolurilor',
    paragraphs: [
      'Simbolismul culorilor nu este static, el evoluează constant odată cu schimbările sociale, tehnologice și culturale. Negrul, care în Egipt simboliza fertilitatea (din cauza solului negru al Nilului), devine în Europa medievală culoarea doliului, iar în epoca modernă se transformă în simbolul eleganței și puterii. Această transformare reflectă schimbările în modul de viață, valorile sociale și tehnologiile disponibile pentru producerea pigmenților.',
      'În era digitală, asistăm la o nouă revoluție simbolică. În tehnologie, albastrul transmite de obicei încredere, iar verdele aprins, ca în filmul Matrix, evocă lumea digitală și codul, fiind diferit de verdele naturii, folosit pentru produsele eco. Gradienturile holografice sugerează inovația și viitorul. Generațiile native digitale dezvoltă asocieri noi cu culorile RGB (Red, Green, Blue, adică roșu, verde și albastru, culorile din care ecranele telefoanelor, televizoarelor și calculatoarelor le formează pe celelalte). Această evoluție continuă demonstrează natura vie și adaptabilă a simbolismului cromatic.',
    ],
  },
  {
    title: 'Globalizarea și tradițiile locale',
    paragraphs: [
      'Globalizarea creează o tensiune fascinantă în simbolismul culorilor. Pe de o parte, brandurile multinaționale promovează asocieri standardizate, albastrul pentru tehnologie, verdele pentru eco, roșul pentru urgență. Pe de altă parte, tradițiile locale rezistă și își păstrează semnificațiile ancestrale. În India, roșul rămâne culoarea sacră a nunții, indiferent de tendințele globale care îl asociază cu pericolul.',
      'Această dualitate creează oportunități și provocări unice pentru designerii și marketerii moderni. Succesul în comunicarea interculturală necesită o înțelegere profundă a ambelor niveluri, simbolismul global standardizat și nuanțele locale specifice. Coca-Cola folosește roșu universal, dar adaptează tonurile și contextul pentru fiecare piață. McDonald\'s renunță la roșu în zonele unde această culoare are conotații negative și adoptă verdele în țările musulmane.',
    ],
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

// ---------- Componente (aceleași ca la design.jsx) ----------
const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

// 1 coloană (telefon), 2 (sm), 3 (lg), 4 (xl)
const grid = 'grid grid-cols-1 gap-x-0 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

// linii în dreapta coloanelor, fără linie la capătul rândului; pe telefon, linie între rânduri
const colLines =
  'border-t sm:border-t-0 sm:max-lg:border-r sm:max-lg:[&:nth-child(2n)]:border-r-0 lg:max-xl:border-r lg:max-xl:[&:nth-child(3n)]:border-r-0 xl:border-r xl:[&:nth-child(4n)]:border-r-0 last:!border-r-0';

const Col = ({ children }) => <div className={`border-white/40 px-2 py-8 sm:px-8 lg:px-10 ${colLines}`}>{children}</div>;

const Btn = ({ onClick, variant = 'outline', children }) => {
  const styles = {
    outline: 'rounded-lg border border-[#22d3ee]/60 px-3 py-1.5 text-[#22d3ee] md:px-4 md:py-2',
    selected: 'rounded-lg border border-[#22d3ee] bg-[#22d3ee] px-3 py-1.5 text-[#0f0a1f] md:px-4 md:py-2',
    solid: 'rounded-xl bg-[#EE3D22] px-4 py-2 text-white shadow-lg md:px-6 md:py-3',
  };
  return (
    <button onClick={onClick} className={`text-sm font-semibold md:text-base ${styles[variant]} ${focus}`}>
      {children}
    </button>
  );
};

const Section = ({ title, children }) => (
  <section className="mb-16 md:mb-24">
    <h2 className="mb-6 text-base font-bold text-[#EE22D3] md:text-xl lg:text-2xl">{title}</h2>
    {children}
  </section>
);

const Label = ({ children }) => <p className="mb-1 text-sm font-semibold text-[#EE3D22]">{children}</p>;

const Txt = ({ children }) => <p className="text-sm leading-relaxed text-white/80 md:text-base">{children}</p>;

// ---------- Pagina ----------
export default function SymbolsPage() {
  const navigate = useNavigate();
  const goTo = (path) => {
    window.scrollTo(0, 0);
    navigate(path);
  };
  const [activeFilter, setActiveFilter] = useState('toate');
  const [searchTerm, setSearchTerm] = useState('');

  const term = searchTerm.toLowerCase();
  const filteredSymbols = symbols.filter(
    (s) =>
      (activeFilter === 'toate' || s.category === activeFilter) &&
      [s.name, s.meaning, s.cultural].some((v) => v.toLowerCase().includes(term))
  );

  const stats = [
    ['Simboluri totale', symbols.length],
    ['Categorii', Object.keys(categoryNames).length - 1],
  ];

  return (
    <div className="relative mx-auto min-h-screen w-[95%] overflow-hidden bg-[#0f0a1f]">
      <Seo
        title="Simbolistica culorilor: semnificații în diferite culturi"
        description="Caută semnificația fiecărei culori și descoperă ce simbolizează în diferite culturi, de la roșu și albastru la auriu, jad și șofran."
      />
      <div className="relative z-10 px-2 md:px-4">
        <header className="mx-auto w-full px-2 pb-12 pt-12 text-center md:px-4 md:pb-16 md:pt-16">
          <div className="mb-8 text-left md:mb-12">
            <Btn onClick={() => goTo('/teorie')}>Înapoi la Teorie</Btn>
          </div>
          <h1 className="mb-6 text-2xl font-bold text-[#EE22D3] md:mb-8 md:text-3xl lg:text-4xl">Simbolistica Culorilor</h1>
          <p className="ml-0 text-left text-sm leading-relaxed text-albastru-deschis md:ml-[5%] md:text-base lg:ml-[10%] lg:text-xl">
            Explorează semnificațiile și contextul cultural al fiecărei culori.
          </p>
        </header>

        <main className="mx-auto pb-12 md:pb-16 lg:pb-24">
          <div className="mb-12 border border-white/40 p-6 md:p-10">
            <input
              type="text"
              aria-label="Caută culori, semnificații sau culturi"
              placeholder="Caută culori, semnificații sau culturi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`mb-6 w-full max-w-md rounded-lg border border-[#22d3ee]/60 bg-transparent px-4 py-2 text-white placeholder-white/60 ${focus}`}
            />
            <div className="grid grid-cols-3 divide-x divide-white/40 text-center">
              {stats.map(([label, value]) => (
                <div key={label} className="px-2">
                  <p className="text-2xl font-bold text-[#EE3D22] md:text-3xl">{value}</p>
                  <p className="text-sm text-white/80 md:text-base">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <Section title="Categorii de culori">
            <div className="flex flex-wrap gap-3">
              {Object.entries(categoryNames).map(([id, name]) => (
                <Btn key={id} variant={activeFilter === id ? 'selected' : 'outline'} onClick={() => setActiveFilter(id)}>
                  {name} ({id === 'toate' ? symbols.length : symbols.filter((s) => s.category === id).length})
                </Btn>
              ))}
            </div>
          </Section>

          <Section title={`${activeFilter === 'toate' ? 'Toate simbolurile' : categoryNames[activeFilter]} (${filteredSymbols.length})`}>
            {searchTerm && (
              <div className="mb-6">
                <Btn onClick={() => setSearchTerm('')}>Șterge căutarea ✕</Btn>
              </div>
            )}
            {filteredSymbols.length === 0 ? (
              <Txt>Nu am găsit rezultate. Încearcă să modifici termenul de căutare sau filtrele.</Txt>
            ) : (
              <div className={grid}>
                {filteredSymbols.map((s) => (
                  <Col key={s.name}>
                    <div className="mb-4 flex items-center gap-4">
                      <span aria-hidden="true" className="h-12 w-12 shrink-0 rounded-full" style={{ backgroundColor: s.hex }} />
                      <div>
                        <h3 className="text-lg font-bold text-[#22d3ee] md:text-xl">{s.name}</h3>
                        <p className="font-mono text-xs text-white/60">{s.hex}</p>
                      </div>
                    </div>
                    <Label>Semnificații</Label>
                    <div className="mb-4">
                      <Txt>{s.meaning}</Txt>
                    </div>
                    <Label>Context cultural</Label>
                    <Txt>{s.cultural}</Txt>
                    <span className="mt-4 inline-block rounded-full border border-white/40 px-3 py-1 text-xs text-white/80">
                      {categoryNames[s.category]}
                    </span>
                  </Col>
                ))}
              </div>
            )}
          </Section>

          <Section title="Înțelegerea profundă a simbolismului cromatic">
            <div className="space-y-8">
              {articles.map((a) => (
                <div key={a.title} className="border border-white/40 p-6 md:p-10">
                  <h3 className="mb-4 text-lg font-semibold text-[#22d3ee] md:text-xl lg:text-2xl">{a.title}</h3>
                  <div className="space-y-4">
                    {a.paragraphs.map((p) => (
                      <Txt key={p}>{p}</Txt>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <div className="flex flex-wrap gap-4">
            <Btn variant="solid" onClick={() => goTo('/teorie/perceptia')}>
              Următorul: Percepția Vizuală
            </Btn>
            <Btn onClick={() => goTo('/quiz')}>Testează: Quiz</Btn>
          </div>
        </main>
      </div>
    </div>
  );
}