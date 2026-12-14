import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | evidențieri = alb / auriu (#EE3D22) | fundal = #0f0a1f
// Responsive: telefon (implicit) < tabletă (md:) < desktop (lg:)

// ---------- SEO ----------
const siteUrl = 'https://colview.netlify.app';
const pageUrl = `${siteUrl}/teorie/armonie`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Armonia cromatică: culori complementare, analoge, triadice și monocromatice',
      description:
        'Învață cum alegi și dozezi culorile: roata cromatică, tipurile de armonii, regula 60-30-10 și culorile neutre, cu exemple interactive.',
      inLanguage: 'ro',
      mainEntityOfPage: pageUrl,
      about: ['armonie cromatică', 'culori complementare', 'culori analoge', 'culori triadice', 'roata cromatică'],
      isPartOf: { '@type': 'WebSite', name: 'ColView', url: `${siteUrl}/` },
      publisher: { '@type': 'Organization', name: 'ColView' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ColView', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Teorie', item: `${siteUrl}/teorie` },
        { '@type': 'ListItem', position: 3, name: 'Armonia cromatică' },
      ],
    },
  ],
};

// ---------- Date ----------
// roata digitală: 12 culori, la câte 30° (nuanța în grade)

const wheelColor = (h, l = 55) => `hsl(${h} 85% ${l}%)`;

const hueNames = [
  'Roșu', 'Portocaliu', 'Galben', 'Verde-gălbui', 'Verde', 'Verde-albăstrui',
  'Cyan', 'Azur', 'Albastru', 'Violet', 'Magenta', 'Roz',
];

// picks(b) = culorile armoniei, pornind de la culoarea aleasă b (0..11)
const wheelHarmonies = [
  {
    id: 'complementary',
    name: 'Complementare',
    picks: (b) => [b, (b + 6) % 12],
    link: true,
    text: 'Două culori opuse pe roată. Dau cel mai puternic contrast de nuanță.',
  },
  {
    id: 'analogous',
    name: 'Analoge',
    picks: (b) => [(b + 11) % 12, b, (b + 1) % 12],
    text: 'Trei culori vecine pe roată. Par calme și se potrivesc ușor, dar contrastul dintre ele este mic.',
  },
  {
    id: 'triadic',
    name: 'Triadice',
    picks: (b) => [b, (b + 4) % 12, (b + 8) % 12],
    link: true,
    text: 'Trei culori la distanță egală pe roată, ca vârfurile unui triunghi. Dau varietate. Ca să nu fie prea zgomotoase, lasă una să domine.',
  },
  {
    id: 'mono',
    name: 'Monocromatice',
    picks: (b) => [b],
    shades: [20, 35, 55, 75, 90],
    text: 'O singură culoare, în nuanțe mai închise și mai deschise. Paleta este coerentă, dar are puțină varietate.',
  },
];

const harmonyColors = (h, b) =>
  h.shades ? h.shades.map((l) => wheelColor(b * 30, l)) : h.picks(b).map((i) => wheelColor(i * 30));

const practicalRules = [
  {
    rule: '60-30-10',
    description: '60% culoare dominantă, 30% secundară, 10% accent.',
    explanation:
      'Este o recomandare de proporții folosită în design: o culoare domină, alta o completează, iar accentul apare puțin, ca să iasă în evidență. Procentele sunt orientative, nu exacte.',
    example: 'Într-o cameră: pereți crem (60%), canapea albastru închis (30%), perne portocalii (10%).',
    visual: (
      <div className="flex h-8 overflow-hidden rounded border border-white/40" aria-hidden="true">
        <div style={{ width: '60%', backgroundColor: '#F5EFE6' }} />
        <div style={{ width: '30%', backgroundColor: '#1E3A5F' }} />
        <div style={{ width: '10%', backgroundColor: '#F28C28' }} />
      </div>
    ),
  },

  {
    rule: 'Contextul',
    description: 'Aceeași culoare arată diferit pe fundaluri diferite.',
    explanation:
      'Ochiul nu vede o culoare singură, ci o compară cu ce e în jurul ei. De aceea aceeași culoare poate părea mai deschisă, mai închisă sau puțin schimbată, în funcție de fundal. Specialiștii numesc asta contrast simultan.',
    example:
      'Același albastru poate părea diferit pe portocaliu și pe mov închis. Același roșu pare mai deschis pe mov închis și mai închis pe alb.',
    visual: (
      <div className="flex flex-col items-center gap-3" aria-hidden="true">
        <div className="flex gap-3">
          <div
            className="flex h-24 w-24 items-center justify-center rounded"
            style={{ backgroundColor: '#EE3D22' }}>
            <div className="h-12 w-12 rounded" style={{ backgroundColor: '#22d3ee' }} />
          </div>
          <div
            className="flex h-24 w-24 items-center justify-center rounded border border-white/40"
            style={{ backgroundColor: '#0f0a1f' }}>
            <div className="h-12 w-12 rounded" style={{ backgroundColor: '#22d3ee' }} />
          </div>
        </div>
        <div className="flex gap-3">
          <div
            className="flex h-24 w-24 items-center justify-center rounded border border-white/40"
            style={{ backgroundColor: '#0f0a1f' }}>
            <div className="h-12 w-12 rounded" style={{ backgroundColor: '#E53935' }} />
          </div>
          <div
            className="flex h-24 w-24 items-center justify-center rounded border border-white/40"
            style={{ backgroundColor: '#ffffff' }}>
            <div className="h-12 w-12 rounded" style={{ backgroundColor: '#E53935' }} />
          </div>
        </div>
      </div>
    ),
  },

  {
    rule: 'Temperatura',
    description: 'Combină culori calde cu culori reci.',
    explanation:
      'Roșul, portocaliul și galbenul se numesc culori calde, pentru că ne amintesc de foc și de soare. Albastrul, verdele și violetul se numesc culori reci, pentru că ne amintesc de apă și de gheață. De obicei, culorile calde par mai apropiate, iar cele reci par mai îndepărtate. Poți folosi o culoare caldă ca să arăți ce e important și culori reci pentru restul paginii.',
    example: 'Fundal mov închis (rece), cu butoane portocalii (calde).',
    visual: (
      <div className="flex h-8 overflow-hidden rounded" aria-hidden="true">
        <div className="w-1/2" style={{ backgroundColor: '#22d3ee' }} />
        <div className="w-1/2" style={{ backgroundColor: '#EE3D22' }} />
      </div>
    ),
  },
];

const neutrals = [
  {
    name: 'Alb',
    hex: '#FFFFFF',
    text: 'Aduce lumină și spațiu liber. Pe un fundal închis, textul alb se citește ușor.',
    example: 'Pe site, textul este alb pe fundal mov închis.',
  },
  {
    name: 'Negru',
    hex: '#000000',
    text: 'Dă greutate și contrast. Pe un fundal deschis, textul negru se vede foarte clar.',
    example: 'Fundalul paginii este un mov atât de închis, încât se comportă aproape ca negrul.',
  },
  {
    name: 'Gri',
    hex: '#808080',
    text: 'Stă între alb și negru și nu atrage atenția. Este util pentru texte secundare și linii.',
    example: 'Textele mai puțin importante de pe site sunt albe, dar mai estompate, deci par gri deschis.',
  },
];

const Tint = ({ hex, children }) => <span style={{ color: hex }}>{children}</span>;

// ---------- Componente (aceleași ca la pagina de psihologie) ----------
const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

// grile cu coloane separate prin linii
const grid2 = 'grid divide-y divide-white/40 md:grid-cols-2 md:divide-x md:divide-y-0';
const grid3 = 'grid divide-y divide-white/40 md:grid-cols-3 md:divide-x md:divide-y-0';

// Cu prop-ul `to` se randează ca link real (<a href>), pe care Google îl poate urmări.
// Fără `to` rămâne <button> (pentru acțiuni, nu pentru navigare).
const Btn = ({ to, onClick, variant = 'outline', children, disabled = false }) => {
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
    <button onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
};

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

// titlu de secțiune = magenta (intro este opțional)
const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mb-16 md:mb-24 lg:mb-32">
    <div className="mx-auto my-[4%]">
      <h2 className="mb-4 text-base font-bold text-[#EE22D3] md:text-xl lg:mb-6 lg:text-2xl">{title}</h2>
      {intro && <p className="text-sm leading-relaxed text-white md:text-base lg:text-xl">{intro}</p>}
    </div>
    {children}
  </section>
);

// text de paragraf
const Txt = ({ children, className = '' }) => (
  <p className={`text-sm leading-relaxed text-white/90 md:text-base lg:text-lg ${className}`}>{children}</p>
);

// etichetă mică
const Label = ({ children }) => <p className="mb-1 text-sm font-semibold text-[#EE3D22]">{children}</p>;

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

// ---------- Pagina ----------
export default function ColorHarmonyPage() {
  const [base, setBase] = useState(0);
  const [harmony, setHarmony] = useState('complementary');
  const active = wheelHarmonies.find((h) => h.id === harmony);
  const picks = active.picks(base);

  // poziția unei culori pe roată (i = 0..11, începând de sus)
  const pos = (i) => {
    const a = ((i * 30 - 90) * Math.PI) / 180;
    return { x: 150 + 110 * Math.cos(a), y: 150 + 110 * Math.sin(a) };
  };

  return (
    <>
      <Helmet>
        <title>Armonia cromatică: culori complementare, analoge, triadice | ColView</title>
        <meta
          name="description"
          content="Învață cum alegi și dozezi culorile: roata cromatică interactivă, armonii complementare, analoge, triadice și monocromatice, regula 60-30-10 și culori neutre."
        />
        <link rel="canonical" href={pageUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="ColView" />
        <meta property="og:locale" content="ro_RO" />
        <meta property="og:title" content="Armonia cromatică: culori complementare, analoge, triadice" />
        <meta
          property="og:description"
          content="Explorează interactiv roata cromatică și învață să combini culorile pentru designuri echilibrate."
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
            <h1 className="mb-6 text-2xl font-bold text-[#EE22D3] md:mb-8 md:text-3xl lg:text-4xl">Armonia Cromatică</h1>
            {/* Verifică în tailwind.config.js că există culoarea "albastru-deschis"; dacă nu, textul nu are culoare */}
            <p className="ml-0 text-left text-sm leading-relaxed text-albastru-deschis md:ml-[5%] md:text-base lg:ml-[10%] lg:text-xl">
              Învață cum să alegi și să dozezi culorile, ca să faci designuri echilibrate și plăcute ochiului.
            </p>
          </header>

          <main className="mx-auto pb-12 md:pb-16 lg:pb-24">
            {/* De ce contează */}
            <Section
              id="why"
              title="De ce contează armonia cromatică?"
              intro={
                <>
                  O paletă armonioasă face un design mai plăcut de privit și mai ușor de înțeles. Culorile se potrivesc
                  între ele, așa că ochiul vede imediat ce e important și nu obosește.
                </>
              }>
              <div className={grid2}>
                <Col>
                  <ColTitle>Ce face o paletă bună</ColTitle>
                  <BulletList
                    items={[
                      'Creează echilibru vizual.',
                      'Ghidează ochiul spre ce e important.',
                      'Transmite un ton fără cuvinte.',
                      'Face diferența între un design îngrijit și unul haotic.',
                    ]}
                  />
                </Col>
                <Col>
                  <ColTitle>Ce spune un studiu</ColTitle>
                  <Txt className="mb-4">
                    Armonia contează, dar gusturile diferă. În experimentul lui Schloss și Palmer (2011), combinațiile
                    armonioase au fost, în medie, și cele preferate, însă de la om la om legătura dintre armonie și
                    preferință varia mult. De aceea nu există o combinație „magică".
                  </Txt>
                  <Txt>
                    <Gold>Armonia ajută, dar nu înlocuiește contrastul:</Gold> textul și butoanele trebuie să se citească
                    ușor, oricât de frumoasă ar fi paleta.
                  </Txt>
                </Col>
              </div>
            </Section>

            {/* Roata cromatică */}
            <Section
              id="wheel"
              title="Roata cromatică și tipurile de armonii"
              intro={
                <>
                  Roata așază culorile în cerc, în ordinea nuanțelor: de la roșu, prin galben, verde și albastru, înapoi
                  la roșu. Aici sunt 12 culori, la câte 30° una de alta. Ca să alegi o armonie, te uiți la distanța dintre
                  culori: două culori opuse sunt complementare, trei culori vecine sunt analoge, iar trei culori la
                  distanță egală sunt triadice. Monocromaticele folosesc o singură nuanță, deci un singur punct pe roată,
                  iar variația vine din cât de închisă sau deschisă e culoarea. Albul, negrul și grisul nu apar pe roată.
                  Apasă pe o culoare de pe roată, apoi alege un tip de armonie ca să vezi cum se formează în jurul ei.
                </>
              }>
              <p className="text-lg my-[-1%] text-[#22d3ee]">Selectează o culoare:</p>
              <div className={grid2}>
                <Col>
                  <svg
                    viewBox="0 0 300 300"
                    role="group"
                    aria-label="Roata cromatică. Alege o culoare."
                    className="mx-auto w-full max-w-[320px]">
                    {active.link && (
                      <polygon
                        points={picks.map((i) => `${pos(i).x},${pos(i).y}`).join(' ')}
                        fill="none"
                        stroke="#fff"
                        strokeOpacity="0.6"
                        strokeWidth="2"
                      />
                    )}
                    {Array.from({ length: 12 }, (_, i) => {
                      const { x, y } = pos(i);
                      const on = picks.includes(i);
                      return (
                        <g
                          key={i}
                          role="button"
                          tabIndex={0}
                          aria-label={hueNames[i]}
                          aria-pressed={i === base}
                          onClick={() => setBase(i)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setBase(i);
                            }
                          }}
                          className="cursor-pointer focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#22d3ee]">
                          {i === base && (
                            <circle cx={x} cy={y} r="29" fill="none" stroke="#22d3ee" strokeWidth="2" />
                          )}
                          <circle
                            cx={x}
                            cy={y}
                            r={on ? 24 : 22}
                            fill={wheelColor(i * 30)}
                            fillOpacity={on ? 1 : 0.25}
                            stroke="#fff"
                            strokeOpacity={on ? 1 : 0.2}
                            strokeWidth={on ? 3 : 1}
                          />
                        </g>
                      );
                    })}
                  </svg>
                  <p className="mt-4 text-xs leading-relaxed text-white/80 md:text-sm">
                    Aceasta este roata digitală, folosită pentru ecrane. Pe roata clasică a pictorilor, perechile
                    complementare pot fi altele, de exemplu roșu și verde.
                  </p>
                </Col>
                <Col>
                  <div className="mb-6 flex items-center gap-3">
                    <Dot hex={wheelColor(base * 30)} size={28} className="border border-white/30" />
                    <p className="text-sm text-white/80 md:text-base">
                      Culoarea aleasă: <Gold>{hueNames[base]}</Gold>
                    </p>
                  </div>

                  <div role="group" aria-label="Tipul de armonie" className="mb-6 border-t border-white/40">
                    {wheelHarmonies.map((h) => {
                      const on = h.id === harmony;
                      return (
                        <button
                          key={h.id}
                          onClick={() => setHarmony(h.id)}
                          aria-pressed={on}
                          className={`flex w-full items-center justify-between gap-4 border-b border-white/40 py-3 text-left ${focus}`}>
                          <span className={`text-sm font-semibold md:text-base ${on ? 'text-[#22d3ee]' : 'text-white/80'}`}>
                            {h.name}
                          </span>
                          <span className="flex gap-2">
                            {harmonyColors(h, base).map((c, k) => (
                              <Dot key={k} hex={c} size={on ? 28 : 22} className="border border-white/30" />
                            ))}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </Col>
              </div>
            </Section>

            {/* Reguli practice */}
            <Section
              id="rules"
              title="Reguli practice de aplicat"
              intro={
                <>
                  Trei reguli te ajută să construiești o paletă: cât din fiecare culoare folosești, ce temperatură are și
                  cum arată pe fundalul ales. Sunt ghiduri, nu legi, așa că verifică mereu paleta în contextul în care o
                  folosești.
                </>
              }>
              <div className={grid3}>
                {practicalRules.map((r) => (
                  <Col key={r.rule} narrow>
                    <ColTitle>Regula {r.rule}</ColTitle>
                    <p className="mb-3 text-sm font-semibold text-white md:text-base">{r.description}</p>
                    <p className="mb-4 text-sm text-white/80 md:text-base">{r.explanation}</p>
                    <div className="mb-4 rounded-lg border border-white/40 p-4">{r.visual}</div>
                    <Label>Exemplu</Label>
                    <p className="text-sm text-white/80 md:text-base">{r.example}</p>
                  </Col>
                ))}
              </div>
            </Section>

            {/* Culori neutre */}
            <Section
              id="neutrals"
              title="Culorile neutre"
              intro={
                <>
                  Albul, negrul și grisul sunt culori neutre: nu au o nuanță, de aceea nu apar pe roata cromatică. Se
                  potrivesc ușor cu orice culoare, pentru că nu adaugă o nuanță în plus.
                </>
              }>
              <div className={grid3}>
                {neutrals.map((n) => (
                  <Col key={n.name} narrow>
                    <div className="mb-4 flex items-center gap-4">
                      <Dot hex={n.hex} size={40} className={n.name === 'Negru' ? 'border border-white/40' : ''} />
                      <h3 className="text-xl font-bold text-[#22d3ee] md:text-2xl">{n.name}</h3>
                    </div>
                    <p className="mb-4 text-sm text-white/80 md:text-base">{n.text}</p>
                    <Label>Pe site</Label>
                    <p className="text-sm text-white/80 md:text-base">{n.example}</p>
                  </Col>
                ))}
              </div>
              <p className="mt-8 border-t border-gray-700 pt-6 text-xs leading-relaxed text-white/80 md:text-sm">
                <span className="font-semibold text-[#EE3D22]">Atenție: </span>
                și neutrele par puțin diferite lângă alte culori. Același gri poate părea mai albăstrui lângă portocaliu.
              </p>
            </Section>

            {/* Armonia în practică */}
            <Section
              id="apps"
              title="Armonia în practică"
              intro={
                <>
                  Armonia cromatică apare în multe lucruri din jurul nostru, de la sigle și costume până la peisaje. Mai
                  jos vezi ce înseamnă fiecare tip de armonie, cu exemple.
                </>
              }>
              <div className={grid2}>
                <Col>
                  <ColTitle>Armonii în lumea reală</ColTitle>
                  <BulletList
                    items={[
                      <><Gold>Complementare:</Gold> două culori opuse pe roata cromatică. Dau un contrast puternic. Exemplu: echipa Los Angeles Lakers, cu <Tint hex="#8E24AA">mov</Tint> și <Tint hex="#FDD835">auriu</Tint>.</>,
                      <><Gold>Analoge:</Gold> culori vecine pe roata cromatică. Par calme și se potrivesc ușor. Exemplu: un apus de soare, cu <Tint hex="#E53935">roșu</Tint>, <Tint hex="#FB8C00">portocaliu</Tint> și <Tint hex="#FDD835">galben</Tint>.</>,
                      <><Gold>Triadice:</Gold> trei culori așezate la distanță egală pe roată, ca vârfurile unui triunghi. Exemplu: costumul lui Superman, cu <Tint hex="#E53935">roșu</Tint>, <Tint hex="#1E88E5">albastru</Tint> și <Tint hex="#FDD835">galben</Tint>.</>,
                      <><Gold>Monocromatice:</Gold> o singură culoare, în nuanțe mai închise și mai deschise. Exemplu: sigla PayPal, în două nuanțe de <Tint hex="#1E88E5">albastru</Tint>.</>,
                    ]}
                  />
                </Col>
                <Col>
                  <ColTitle>Paleta acestui site</ColTitle>
                  <div className="mb-4 flex gap-3">
                    <Dot hex="#0f0a1f" size={32} className="border border-white/40" />
                    <Dot hex="#22d3ee" size={32} />
                    <Dot hex="#EE3D22" size={32} />
                    <Dot hex="#EE22D3" size={32} />
                  </div>
                  <Txt className="mb-4">
                    Paleta pornește de la o pereche complementară: <Tint hex="#22d3ee">cyan</Tint> și{' '}
                    <Tint hex="#EE3D22">portocaliu-roșiatic</Tint>, aproape opuse pe roata cromatică. Fundalul mov foarte
                    închis ocupă cea mai mare parte a paginii, iar textul este alb.
                  </Txt>
                  <Txt>
                    Fiecare culoare are un rol: <Tint hex="#EE22D3">magenta</Tint> pentru titluri,{' '}
                    <Tint hex="#22d3ee">cyan</Tint> pentru subtitluri,{' '}
                    <Tint hex="#EE3D22">portocaliu-roșiatic</Tint> pentru etichete și exemple.
                  </Txt>
                </Col>
              </div>
            </Section>

            {/* Recapitulare */}
            <section className="my-[4%] text-left">
              <h2 className="mb-4 text-base font-bold text-[#EE22D3] md:text-xl lg:mb-6 lg:text-2xl">Recapitulare</h2>
              <div className="mb-10">
                <p className="text-sm leading-relaxed text-white md:text-base lg:text-xl">
                  Armonia cromatică se învață. Complementarele dau contrast, analogele dau calm, triadicele dau energie
                  echilibrată, iar monocromaticele dau eleganță. Pornește de la o culoare dominantă, adaugă un accent și
                  verifică mereu rezultatul în contextul real.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Btn variant="solid" to="/teorie/design">
                  Următorul: Culorile în Design
                </Btn>
                <Btn to="/palete">Practică: Creează Palete</Btn>
                <Btn to="/quiz">Quiz: Testează-ți Cunoștințele</Btn>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}