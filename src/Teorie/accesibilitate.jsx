import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | evidențieri = alb / auriu (#EE3D22) | fundal = #0f0a1f
// Responsive: telefon (implicit) < tabletă (md:) < desktop (lg:)

// ---------- SEO ----------
const siteUrl = 'https://colview.netlify.app';
const pageUrl = `${siteUrl}/teorie/accesibilitate`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Accesibilitate cromatică: culorile pentru toți',
      description:
        'Cum văd oamenii culorile, ce este daltonismul și cum alegem culori accesibile pentru site-uri: contrast, reguli WCAG și exemple practice.',
      inLanguage: 'ro',
      mainEntityOfPage: pageUrl,
      isPartOf: { '@type': 'WebSite', name: 'ColView', url: `${siteUrl}/` },
      publisher: { '@type': 'Organization', name: 'ColView' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ColView', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Teorie', item: `${siteUrl}/teorie` },
        { '@type': 'ListItem', position: 3, name: 'Accesibilitate cromatică' },
      ],
    },
  ],
};

// ---------- Date ----------
const colorBlindnessTypes = [
  {
    type: 'Roșul se vede șters',
    description: 'Roșul arată mai închis și mai șters decât pentru ceilalți oameni.',
    frequency: 'Aproximativ 1 din 100 de băieți',
    impact: 'Roșul poate părea galben-maroniu sau gri.',
    colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00'],
    simulation: 'Roșu → galben închis',
  },
  {
    type: 'Verdele se vede șters',
    description: 'Verdele seamănă cu galbenul sau cu maroul.',
    frequency: 'Aproximativ 1 din 100 de băieți',
    impact: 'Verdele poate părea galben sau maro.',
    colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00'],
    simulation: 'Verde → galben sau maro',
  },
  {
    type: 'Albastrul se încurcă cu verdele',
    description: 'Albastrul poate părea verde, iar galbenul poate părea roz sau gri.',
    frequency: 'Foarte rar, aproximativ 1 din 10.000 de oameni',
    impact: 'Albastrul poate părea verde sau gri.',
    colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00'],
    simulation: 'Albastru → verde sau gri',
  },
  {
    type: 'Vedere slabă',
    description: 'Totul se vede mai neclar, chiar și atunci când omul poartă ochelari.',
    frequency: 'Apare mai ales la persoanele în vârstă',
    impact: 'Are nevoie de litere mari și de un contrast puternic.',
    colors: ['#000000', '#ffffff', '#ff0000', '#0066cc'],
    simulation: 'Totul se vede mai încețoșat',
  },
];

const legalStandards = [
  {
    standard: 'WCAG 2.1 AA',
    region: 'Reguli internaționale',
    requirements: [
      'Contrast de cel puțin 4.5:1 pentru textul obișnuit',
      'Contrast de cel puțin 3:1 pentru textul mare',
      'Informațiile nu se arată doar prin culoare',
    ],
    compliance: 'Legile din multe țări se bazează pe aceste reguli',
  },
  {
    standard: 'ADA',
    region: 'Statele Unite ale Americii',
    requirements: [
      'Toți oamenii trebuie să poată folosi serviciile publice',
      'O firmă poate fi dată în judecată dacă site-ul ei nu poate fi folosit de toți',
      'Astfel de procese sunt destul de frecvente',
    ],
    compliance: 'Este o lege care se aplică în SUA',
  },
  {
    standard: 'EN 301 549',
    region: 'Uniunea Europeană',
    requirements: [
      'Un set de reguli europene despre accesibilitate',
      'Se bazează pe nivelul AA din WCAG',
      'Site-urile instituțiilor publice trebuie să le respecte',
    ],
    compliance: 'Obligatoriu pentru site-urile instituțiilor publice',
  },
  {
    standard: 'România',
    region: 'România',
    requirements: [
      'România face parte din Uniunea Europeană',
      'Regulile europene sunt preluate în legile țării',
      'Site-urile și aplicațiile instituțiilor publice trebuie să fie accesibile',
    ],
    compliance: 'Se aplică regulile europene',
  },
];

const businessBenefits = [
  {
    benefit: 'Mai mulți clienți',
    stats: '1 din 6 oameni',
    description:
      'Aproximativ 1 din 6 oameni din lume are o formă de dizabilitate. Un site pe care îl poate folosi oricine are mai mulți vizitatori și mai mulți clienți.',
    actionable: 'Gândește-te la toți oamenii care ar putea folosi site-ul tău.',
  },
  {
    benefit: 'Mai ușor de găsit',
    stats: 'Site bine organizat',
    description:
      'Un site cu titluri clare și cu imagini explicate în cuvinte este mai ușor de înțeles, și pentru oameni, și pentru Google.',
    actionable: 'Pune titluri clare și spune în cuvinte ce se vede în imagini.',
  },
  {
    benefit: 'Mai puține probleme cu legea',
    stats: 'Mai puține riscuri',
    description:
      'Dacă respecți regulile de la început, nu trebuie să refaci tot site-ul în grabă mai târziu, când apare o problemă.',
    actionable: 'Gândește-te la accesibilitate de la începutul proiectului.',
  },
  {
    benefit: 'O imagine bună',
    stats: 'Oamenii te plac',
    description: 'Firmele care se gândesc la toți oamenii sunt văzute ca fiind corecte și grijulii.',
    actionable: 'Arată că îți pasă de toți vizitatorii.',
  },
];

const goodExamples = [
  {
    title: 'Semafor accesibil',
    description: 'Culoarea și forma lucrează împreună, ca să fie totul clar.',
    colors: ['#2ECC40', '#FF851B', '#FF4136'],
    shapes: ['●', '▲', '■'],
    accessibility: 'Fiecare stare are o formă diferită, nu doar o culoare diferită.',
    improvement: 'Poziția luminilor rămâne mereu aceeași, iar culorile sunt bine deosebite.',
  },
  {
    title: 'Grafic cu mai multe linii',
    description: 'Liniile au stiluri diferite, ca să le deosebești ușor.',
    colors: ['#0074D9', '#FF851B', '#2ECC40'],
    patterns: ['───', '- - -', '· · ·'],
    accessibility: 'O linie este continuă, alta are liniuțe, alta are puncte.',
    improvement: 'Fiecare linie poate avea și un semn diferit pe ea.',
  },
  {
    title: 'Mesaje de eroare și de succes',
    description: 'Un semn, o culoare și un text, toate odată.',
    colors: ['#28a745', '#dc3545', '#ffc107'],
    icons: ['✓', '✗', '⚠'],
    accessibility: 'Mesajul se înțelege în trei feluri: după culoare, după semn și după text.',
    improvement: 'Mesajele spun clar ce s-a întâmplat și ce trebuie făcut mai departe.',
  },
  {
    title: 'Hartă cu regiuni',
    description: 'Modele și texturi, nu doar culori.',
    colors: ['#E8F4FD', '#B6E0FE', '#7CC7FC', '#42AEFA'],
    patterns: ['░░', '▓▓', '██', '▐▐'],
    accessibility: 'Fiecare nivel are un model diferit: mai rar sau mai des.',
    improvement: 'Legenda arată și culoarea, și modelul.',
  },
];

const badExamples = [
  {
    title: 'Doar roșu și verde',
    problem: 'Cele două culori pe care le încurcă cel mai des oamenii care văd culorile altfel.',
    colors: ['#ff0000', '#00ff00'],
    issue: 'Sunt greu de deosebit pentru aproximativ 8 din 100 de băieți și bărbați.',
    solution: 'Folosește albastru și portocaliu sau adaugă semne, de exemplu ✓ și ✗.',
  },
  {
    title: 'Contrast prea mic',
    problem: 'Text gri deschis pe fundal alb.',
    colors: ['#999999', '#ffffff'],
    issue: 'Contrastul este 2.8:1, mai mic decât minimul de 4.5:1.',
    solution: 'Alege un gri mai închis, care să se vadă bine pe alb.',
  },
  {
    title: 'Informația doar prin culoare',
    problem: 'Un grafic în care liniile se deosebesc doar prin nuanța de roșu.',
    colors: ['#ff0000', '#ff4444', '#ff8888'],
    issue: 'Unii oameni nu pot deosebi liniile între ele.',
    solution: 'Adaugă etichete, forme sau modele.',
  },
  {
    title: 'Culori pastelate prea apropiate',
    problem: 'Culori deschise, care seamănă foarte mult între ele.',
    colors: ['#ffcccc', '#ccffcc', '#ccccff'],
    issue: 'Diferențele sunt foarte mici și greu de observat.',
    solution: 'Folosește culori mai diferite sau desenează un contur în jurul lor.',
  },
];

// ---------- Componente (aceleași ca la pagina cu contrast) ----------
const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

// Buton: outline (implicit), selected (ales într-un selector) sau solid (acțiune principală)
// Cu prop-ul `to` se randează ca link real (<a href>), pe care Google îl poate urmări.
// Fără `to` rămâne <button> (pentru acțiuni, nu pentru navigare).
const Btn = ({ to, onClick, variant = 'outline', children }) => {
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
    <button onClick={onClick} className={cls}>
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

// titlu de secțiune = magenta
const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mb-16 md:mb-24 lg:mb-32">
    <div className="mx-auto mb-4 md:mb-5 lg:mb-6">
      <h2 className="mb-4 text-base font-bold text-[#EE22D3] md:text-xl lg:mb-6 lg:text-2xl">{title}</h2>
      <p className="text-sm leading-relaxed text-white md:text-base lg:text-xl">{intro}</p>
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
  <h3
    className="mb-6 text-left text-lg font-semibold md:mb-8 md:text-xl lg:mb-12 lg:text-2xl"
    style={{ color }}>
    {children}
  </h3>
);

// text de paragraf
const Txt = ({ children, className = '' }) => (
  <p className={`text-sm leading-relaxed text-white/90 md:text-base lg:text-lg ${className}`}>{children}</p>
);

// ---------- Pagina ----------
export default function AccessibilityPresentation() {
  return (
    <>
      <Helmet>
        <title>Accesibilitate cromatică: culori pentru toți | ColView</title>
        <meta
          name="description"
          content="Află cum văd oamenii culorile, ce este daltonismul și cum alegi culori accesibile pentru site-uri: contrast, reguli WCAG și exemple practice."
        />
        <link rel="canonical" href={pageUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="ColView" />
        <meta property="og:locale" content="ro_RO" />
        <meta property="og:title" content="Accesibilitate cromatică: culori pentru toți" />
        <meta
          property="og:description"
          content="Cum alegem culorile astfel încât toți oamenii să poată citi și folosi un site, inclusiv cei care văd culorile altfel."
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
            <h1 className="mb-6 text-2xl font-bold text-[#EE22D3] md:mb-8 md:text-3xl lg:text-4xl">Accesibilitate Cromatică</h1>
            {/* Verifică în tailwind.config.js că există culoarea "albastru-deschis"; dacă nu, textul nu are culoare */}
            <p className="ml-0 text-left text-sm leading-relaxed text-albastru-deschis md:ml-[5%] md:text-base lg:ml-[10%] lg:text-xl">
              Cum alegem culorile astfel încât toți oamenii să poată citi și folosi un site, inclusiv cei care
              văd mai greu sau văd culorile altfel.
            </p>
          </header>

          <main className="mx-auto pb-12 md:pb-16 lg:pb-24">
            {/* De ce este importantă */}
            <Section
              id="why"
              title="De ce este importantă accesibilitatea?"
              intro={
                <>
                  Te-ai gândit vreodată că nu toți oamenii văd culorile la fel? Alegerea lor cu grijă contează pentru milioane de oameni.
                  Foarte mulți oameni din lume văd mai greu,
                  iar aproximativ 8 din 100 de băieți și bărbați văd culorile altfel decât ceilalți. Deci într-un grup de 12
                  băieți, unul poate vedea culorile altfel decât tine.
                </>
              }>
              <div className="space-y-4">
                <Txt>
                  Când creăm un site sau un desen, îl creăm pentru toți acești oameni, nu doar pentru cei care văd perfect. Gândește-te așa: dacă ai
                  avea un magazin, ai construi doar scări, fără rampă, pentru cei care merg în scaun cu rotile? Cu siguranță nu. La fel este și pe internet: un site trebuie
                  să poată fi folosit de toată lumea. Un site accesibil nu este mai urât, ci de obicei este mai clar și mai ușor de folosit.
                </Txt>
                <Txt>
                  Când te gândești la accesibilitate, îi ajuți pe toți. Textul care se vede bine este mai ușor de citit pentru oricine. Culorile alese
                  cu grijă te ajută să te concentrezi și îți obosesc mai puțin ochii. Un site clar se învață mai repede și este mai plăcut de folosit.
                </Txt>
              </div>

              <div className="mt-4">
                <Txt>
                  Multe firme descoperă că accesibilitatea le aduce lucruri bune: evită problemele cu legea, au mai mulți vizitatori, sunt mai ușor
                  de găsit pe internet și au o imagine mai bună. Accesibilitatea nu îți limitează imaginația: te ajută să găsești soluții mai bune pentru toată lumea.
                </Txt>
              </div>
            </Section>

            {/* Cum văd oamenii culorile */}
            <Section
              id="vision"
              title="Daltonismul: cum văd oamenii culorile"
              intro={<>Ca să facem site-uri pentru toți, trebuie să înțelegem că oamenii văd lumea în feluri diferite. Iată câteva dintre ele.</>}>
              <p className="mb-10 text-white/90">
                Daltonismul nu înseamnă că oamenii văd lumea în alb și negru. De fapt, majoritatea celor care văd culorile altfel văd culorile, dar nu
                pot deosebi unele dintre ele, oamenii încurcă roșul cu verdele. Imaginează-ți că ai un grafic în care linia roșie și linia verde
                arată aproape la fel: exact așa se simt acești oameni când dau peste un site făcut fără să se gândească la ei.
              </p>

              <div className="grid divide-y divide-white/40 md:grid-cols-2 md:gap-x-8 md:gap-y-10 md:divide-y-0 lg:grid-cols-4 lg:gap-0 lg:divide-x">
                {colorBlindnessTypes.map((type) => (
                  <div key={type.type} className="px-2 py-6 md:px-6 lg:px-8 lg:py-4">
                    <h3 className="mb-3 text-lg font-bold text-[#22d3ee] md:text-xl lg:text-2xl">{type.type}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">{type.description}</p>

                    <p className="mb-1 text-sm font-semibold text-[#EE3D22]">Cât de des apare</p>
                    <p className="mb-4 text-sm text-white/80 md:text-base">{type.frequency}</p>

                    <p className="mb-1 text-sm font-semibold text-[#EE3D22]">Ce se întâmplă</p>
                    <p className="mb-4 text-sm text-white/80 md:text-base">{type.impact}</p>

                    <div className="mb-3 flex gap-2">
                      {type.colors.map((color, i) => (
                        <Dot key={i} hex={color} className="border-2 border-white/30" />
                      ))}
                    </div>
                    <p className="text-xs text-white/70 md:text-sm">{type.simulation}</p>
                  </div>
                ))}
              </div>

              <Callout title="Lucruri bune de știut despre daltonism">
                <div className="space-y-4">
                  <Txt>
                    Cel mai des, oamenii care văd culorile altfel încurcă roșul cu verdele. De aceea un semafor ar fi greu de folosit dacă ar avea doar culori
                    și nu ar conta și poziția luminilor.
                  </Txt>
                  <Txt>
                    Daltonismul se moștenește în familie, de la părinți, și apare mult mai des la băieți decât la fete. Din acest motiv, aproximativ 8 din
                    100 de băieți și bărbați văd culorile altfel, în timp ce la fete se întâmplă mult mai rar.
                  </Txt>
                  <Txt>
                    Asta înseamnă că, într-o clasă mare, este foarte probabil ca măcar un coleg să vadă culorile altfel decât tine. De multe ori
                    nici el nu știe deoarece așa a văzut lumea mereu.
                  </Txt>
                </div>
              </Callout>
            </Section>

            {/* Reguli și legi (secțiune încă nefolosită: datele din legalStandards sunt gata) */}

            {/* De ce merită efortul */}
            <Section
              id="benefits"
              title="De ce merită efortul"
              intro={<>Accesibilitatea nu este doar un lucru frumos de făcut: este și o idee bună pentru orice firmă.</>}>
              <Txt className="mb-10 text-white/90">
                Unii oameni cred că accesibilitatea costă mai mult. De fapt, un site care se citește ușor, se înțelege repede și poate fi folosit de toți
                aduce mai mulți vizitatori și mai puține probleme. Un design mai bun pentru unii oameni este un design mai bun pentru toți.
              </Txt>

              <SubHeading>Ce câștigă o firmă</SubHeading>
              <div className="grid divide-y divide-white/40 md:grid-cols-2 md:gap-x-8 md:gap-y-10 md:divide-y-0 lg:grid-cols-4 lg:gap-0 lg:divide-x">
                {businessBenefits.map((benefit) => (
                  <div key={benefit.benefit} className="px-2 py-6 md:px-6 lg:px-8 lg:py-4">
                    <h3 className="mb-3 text-lg font-bold text-[#22d3ee] md:text-xl lg:text-2xl">{benefit.benefit}</h3>
                    <p className="mb-4 text-lg font-bold text-[#EE3D22] md:text-xl">{benefit.stats}</p>
                    <p className="mb-4 text-sm leading-relaxed text-white/80 md:text-base lg:text-lg">{benefit.description}</p>
                    <p className="text-xs text-white/70 md:text-sm">
                      <Gold>Ce poți face:</Gold> {benefit.actionable}
                    </p>
                  </div>
                ))}
              </div>

              <Callout title="Un caz celebru: Target, 2008">
                <div className="space-y-4">
                  <Txt>
                    În SUA există un lanț mare de magazine, <Gold>Target</Gold>, care vinde și pe internet. O organizație a persoanelor nevăzătoare i-a cerut firmei să își
                    facă site-ul mai ușor de folosit, pentru că oamenii care nu văd deloc nu puteau citi paginile și nici cumpăra de pe ele. Firma nu a făcut schimbările,
                    așa că organizația a dat-o în judecată.
                  </Txt>

                  <ul className="space-y-3 text-sm text-white/80 md:text-base lg:text-lg">
                    <li className="flex items-start gap-3 lg:gap-4">
                      <Bullet color="#EE3D22" />
                      <span><Gold>Cine:</Gold> organizația persoanelor nevăzătoare din SUA (National Federation of the Blind) și firma Target</span>
                    </li>
                    <li className="flex items-start gap-3 lg:gap-4">
                      <Bullet color="#22d3ee" />
                      <span><Gold>Unde:</Gold> la o instanță federală din California</span>
                    </li>
                    <li className="flex items-start gap-3 lg:gap-4">
                      <Bullet color="#EE22D3" />
                      <span><Gold>Când:</Gold> procesul a început în 2006, iar înțelegerea a fost semnată pe 27 august 2008</span>
                    </li>
                    <li className="flex items-start gap-3 lg:gap-4">
                      <Bullet color="#EE3D22" />
                      <span><Gold>De ce:</Gold> site-ul nu putea fi folosit de oamenii care nu văd și citesc paginile cu ajutorul unor programe care le spun pe voce</span>
                    </li>
                    <li className="flex items-start gap-3 lg:gap-4">
                      <Bullet color="#22d3ee" />
                      <span>
                        <Gold>Cum s-a terminat:</Gold> cele două părți au ajuns la o înțelegere. Target a pus deoparte 6 milioane de dolari pentru oamenii afectați și a promis
                        să își facă site-ul accesibil. Organizația a verificat apoi site-ul timp de trei ani.
                      </span>
                    </li>
                  </ul>

                  <Txt>
                    Cazul nu a fost despre culori, ci despre accesibilitate în general. A arătat însă multor firme că este mai bine să te gândești la toți oamenii de la
                    început, nu abia după ce apare o problemă.
                  </Txt>
                </div>
              </Callout>
            </Section>

            {/* Exemple (secțiune încă nefolosită: datele din goodExamples și badExamples sunt gata) */}

            {/* Încheiere */}
            <section className="my-[4%] text-left">
              <h2 className="mb-4 text-base font-bold text-[#EE22D3] md:text-xl lg:mb-6 lg:text-2xl">Un site pentru toți, nu doar pentru câțiva</h2>
              <div className="mb-10 space-y-4">
                <p className="text-sm leading-relaxed text-white md:text-base lg:text-xl">
                  Accesibilitatea nu îți limitează imaginația: te ajută să găsești soluții mai inteligente. Când te gândești la oamenii care au cele mai mari
                  dificultăți, faci lucrurile mai bune pentru absolut toți utilizatorii.
                </p>
                <Txt>
                  Să faci un site accesibil nu înseamnă doar să eviți problemele cu legea. Înseamnă să ajungi la mai mulți oameni și să creezi lucruri
                  care chiar îi ajută pe toți. Astăzi, accesibilitatea este o abilitate importantă pentru oricine face site-uri sau desene.
                </Txt>
              </div>

              <div className="mb-12 grid divide-y divide-white/40 md:grid-cols-2 md:gap-x-8 md:gap-y-10 md:divide-y-0 lg:grid-cols-4 lg:gap-0 lg:divide-x">
                <div className="px-2 py-6 md:px-6 lg:px-8 lg:py-4">
                  <h3 className="mb-2 text-base font-semibold text-[#22d3ee] md:text-lg lg:text-xl">Verifică mereu</h3>
                  <p className="text-sm text-white/80 md:text-base">Testează accesibilitatea după fiecare schimbare</p>
                </div>
                <div className="px-2 py-6 md:px-6 lg:px-8 lg:py-4">
                  <h3 className="mb-2 text-base font-semibold text-[#22d3ee] md:text-lg lg:text-xl">Gândește-te la toți</h3>
                  <p className="text-sm text-white/80 md:text-base">Ține cont de cât de diferiți sunt oamenii, încă de la început</p>
                </div>
                <div className="px-2 py-6 md:px-6 lg:px-8 lg:py-4">
                  <h3 className="mb-2 text-base font-semibold text-[#22d3ee] md:text-lg lg:text-xl">Respectă regulile</h3>
                  <p className="text-sm text-white/80 md:text-base">Folosește regulile WCAG ca punct de pornire</p>
                </div>
                <div className="px-2 py-6 md:px-6 lg:px-8 lg:py-4">
                  <h3 className="mb-2 text-base font-semibold text-[#22d3ee] md:text-lg lg:text-xl">Îmbunătățește mereu</h3>
                  <p className="text-sm text-white/80 md:text-base">Accesibilitatea este un drum, nu o linie de sosire</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Btn to="/teorie/psihologie">Explorează Psihologia Culorilor</Btn>
                <Btn variant="solid" to="/quiz">
                  Testează-ți cunoștințele: Quiz Accesibilitate
                </Btn>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}