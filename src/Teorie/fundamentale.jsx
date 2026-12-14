import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | evidențieri = auriu (#EE3D22) | fundal = #0f0a1f

// ---------- SEO ----------
const siteUrl = 'https://colview.netlify.app';
const pageUrl = `${siteUrl}/teorie/fundamentale`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: 'Fundamentele culorilor: culori primare, secundare, terțiare și cercul cromatic',
      description:
        'Bazele teoriei culorilor: culorile primare, secundare și terțiare, cercul cromatic cu 12 culori și proprietățile unei culori (nuanță, saturație, luminozitate).',
      inLanguage: 'ro',
      mainEntityOfPage: pageUrl,
      about: ['teoria culorilor', 'culori primare', 'culori secundare', 'culori terțiare', 'cercul cromatic'],
      isPartOf: { '@type': 'WebSite', name: 'ColView', url: `${siteUrl}/` },
      publisher: { '@type': 'Organization', name: 'ColView' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ColView', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Teorie', item: `${siteUrl}/teorie` },
        { '@type': 'ListItem', position: 3, name: 'Fundamentele culorilor' },
      ],
    },
  ],
};

// ---------- Componente ----------
const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

// Link real (<a href>) stilizat ca buton, pe care Google îl poate urmări
const Btn = ({ to, variant = 'outline', children }) => {
  const styles = {
    outline: 'rounded-lg border border-[#22d3ee]/60 px-4 py-2 text-[#22d3ee]',
    solid: 'rounded-xl bg-[#EE3D22] px-6 py-3 font-semibold text-white shadow-lg',
    ghost: 'rounded-xl border-2 border-[#22d3ee] bg-[#22d3ee]/10 px-6 py-3 font-semibold text-[#22d3ee]',
  };
  return (
    <Link to={to} onClick={() => window.scrollTo(0, 0)} className={`inline-block ${styles[variant]} ${focus}`}>
      {children}
    </Link>
  );
};

// Card cu border: folosit doar pentru casetele explicative.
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

// auriu = ce trebuie evidențiat
const Gold = ({ children }) => <strong className="font-semibold text-white">{children}</strong>;

// titlu de secțiune = magenta
const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mb-32">
    <div className="mx-auto mb-16">
      <h2 className="mb-6 text-xl font-bold text-[#EE22D3] md:text-3xl">{title}</h2>
      <p className="text-lg leading-relaxed text-white md:text-xl">{intro}</p>
    </div>
    {children}
  </section>
);

// subtitlu = cyan
const Callout = ({ title, children }) => (
  <Card className="mx-auto mt-20 rounded-none border p-10 md:p-12">
    <h3 className="mb-6 text-2xl font-semibold text-[#22d3ee]">{title}</h3>
    {children}
  </Card>
);

const P = ({ children, className = '' }) => (
  <p className={`my-[-1%] text-lg text-white ${className}`}>{children}</p>
);

const SubHeading = ({ children }) => (
  <h3 className="mb-12 text-center text-2xl font-semibold text-[#22d3ee]">{children}</h3>
);

// ---------- Pagina ----------
const FundamentalsPage = () => {
  return (
    <>
      <Helmet>
        <title>Culori primare, secundare, terțiare și cercul cromatic | ColView</title>
        <meta
          name="description"
          content="Învață bazele teoriei culorilor: culorile primare, secundare și terțiare, cercul cromatic cu 12 culori și proprietățile unei culori: nuanță, saturație și luminozitate."
        />
        <link rel="canonical" href={pageUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="ColView" />
        <meta property="og:locale" content="ro_RO" />
        <meta property="og:title" content="Fundamentele culorilor: primare, secundare, terțiare și cercul cromatic" />
        <meta
          property="og:description"
          content="Cum se construiește întreaga paletă cromatică pornind de la trei culori fundamentale."
        />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${siteUrl}/preview.png`} />
        <meta name="twitter:card" content="summary_large_image" />

        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="relative mx-auto min-h-screen w-[95%] overflow-hidden bg-[#0f0a1f]">
        <div className="relative z-10 px-4">
          {/* Antet */}
          <header className="mx-auto w-full px-4 pb-24 pt-24 text-center">
            <div className="mb-12 text-left">
              <Btn to="/teorie">Înapoi la Teorie</Btn>
            </div>
            <h1 className="mb-8 text-3xl font-bold text-[#EE22D3] md:text-5xl">Fundamentele culorilor</h1>
            {/* Verifică în tailwind.config.js că există culoarea "albastru-deschis"; dacă nu, textul nu are culoare */}
            <p className="ml-[10%] text-left text-xl leading-relaxed text-albastru-deschis md:text-2xl">
              Bazele teoriei culorilor și modul în care se construiește întreaga paletă cromatică
              pornind de la doar <Gold>trei culori fundamentale</Gold>.
            </p>
          </header>

          <main className="mx-auto pb-24">
            {/* Primare */}
            <Section
              id="primary"
              title="Culorile primare"
              intro={
                <>
                  Culorile primare sunt culorile de bază din care se pot obține multe alte culori prin amestecare.
                  Acestea nu pot fi obținute prin amestecarea altor culori și se numesc culori primare: roșu, galben și albastru.
                  Ele sunt baza în crearea culorilor secundare și a altor nuanțe, prin combinarea lor în proporții diferite,
                  folosite în pictură, desen și alte forme de artă pentru crearea emoțiilor.
                </>
              }>
              <div className="grid md:grid-cols-4">
                <div className="px-6 py-10 text-center md:px-10 md:py-4">
                  <Dot hex="#FF0000" size={128} className="mb-8" />
                  <h3 className="mb-3 text-2xl font-bold text-[#22d3ee]">Roșu</h3>
                  <p className="mb-6 text-lg text-white/80">
                    Este o culoare caldă, asociată cu energia, pasiunea, iubirea și puterea. Este o culoare puternică,
                    ce atrage atenția și poate transmite emoții intense.
                  </p>
                </div>
                <div className="px-6 py-10 text-center md:px-10 md:py-4">
                  <Dot hex="#0000FF" size={128} className="mb-8" />
                  <h3 className="mb-3 text-2xl font-bold text-[#22d3ee]">Albastru</h3>
                  <p className="mb-6 text-lg text-white/80">
                    Albastrul este o culoare rece, asociată cu liniștea, calmul, încrederea și stabilitatea.
                    Aceasta transmite o senzație de relaxare și siguranță.
                  </p>
                </div>
                <div className="px-6 py-10 text-center md:px-10 md:py-4">
                  <Dot hex="#FFFF00" size={128} className="mb-8" />
                  <h3 className="mb-3 text-2xl font-bold text-[#22d3ee]">Galben</h3>
                  <p className="mb-6 text-lg text-white/80">
                    Galbenul este o culoare caldă, asociată cu optimismul,
                    bucuria, energia și creativitatea. Este o culoare luminoasă, care atrage atenția și transmite o stare
                    de veselie și pozitivitate.
                  </p>
                </div>

                <div className="px-6 py-10 text-center md:px-10 md:py-4">
                  <Dot hex="#0f0a1f" size={128} className="mb-8 border-2 border-white" />
                  <h3 className="mb-3 text-2xl font-bold text-[#22d3ee]">Mov închis</h3>
                  <p className="mb-6 text-lg text-white/80">
                    Este o nuanță foarte închisă de violet, apropiată de negru. În designul unui site web,
                    transmite eleganță, mister, rafinament și seriozitate.
                  </p>
                </div>
              </div>

              <Callout title="De ce sunt speciale">
                <P className="mb-8">
                  Fiecare culoare poate transmite o stare sau o emoție diferită și poate schimba felul în care percepem o imagine,
                  ele fiind folosite de artiști și designeri pentru a crea contraste, pentru a evidenția anumite elemente și
                  pentru a obține combinații armonioase.
                  Prin folosirea lor corectă, putem realiza desene și compoziții abstracte expresive.
                </P>
                <P className="mb-6">
                  În funcție de modul în care sunt folosite, există mai multe modele de culori, fiecare având propriile culori de bază și propriul scop.
                  Cele mai cunoscute sunt RYB, RGB și CMY, folosite în pictură, pe ecrane și la imprimare.
                </P>
              </Callout>
            </Section>

            {/* Secundare */}
            <Section
              id="secondary"
              title="Culorile secundare"
              intro={
                <>
                  Culorile secundare sunt obținute prin amestecarea în proporții egale a două culori primare.
                  De exemplu, roșul amestecat cu galben formează portocaliu,
                  galbenul cu albastru formează verde, iar albastrul cu roșu formează violet.
                </>
              }>
              <div className="grid divide-y divide-white/40 md:grid-cols-3 md:divide-x md:divide-y-0">
                <div className="px-6 py-10 text-center md:px-10 md:py-4">
                  <div className="mb-8 flex items-center justify-center gap-3 text-2xl text-white">
                    <Dot hex="#0000FF" size={32} /> + <Dot hex="#FFFF00" size={32} /> =
                    <Dot hex="#00C800" size={48} />
                  </div>
                  <h3 className="mb-2 text-2xl font-bold text-[#22d3ee]">Verde</h3>
                  <p className="mb-3 font-semibold text-[#EE3D22]">Albastru + Galben</p>
                  <p className="mb-6 text-white/70">
                    Culoare asociată cu natura, echilibrul, prospețimea și liniștea, fiind
                    observată frecvent în natură.
                  </p>
                </div>
                <div className="px-6 py-10 text-center md:px-10 md:py-4">
                  <div className="mb-8 flex items-center justify-center gap-3 text-2xl text-white">
                    <Dot hex="#FF0000" size={32} /> + <Dot hex="#FFFF00" size={32} /> =
                    <Dot hex="#FFA500" size={48} />
                  </div>
                  <h3 className="mb-2 text-2xl font-bold text-[#22d3ee]">Portocaliu</h3>
                  <p className="mb-3 font-semibold text-[#EE3D22]">Roșu + Galben</p>
                  <p className="mb-6 text-white/70">
                    Este o culoare caldă, asociată cu energia, bucuria și entuziasmul, fiind observată la apusuri, flori și fructe.
                  </p>
                </div>
                <div className="px-6 py-10 text-center md:px-10 md:py-4">
                  <div className="mb-8 flex items-center justify-center gap-3 text-2xl text-white">
                    <Dot hex="#FF0000" size={32} /> + <Dot hex="#0000FF" size={32} /> =
                    <Dot hex="#8000FF" size={48} />
                  </div>
                  <h3 className="mb-2 text-2xl font-bold text-[#22d3ee]">Violet</h3>
                  <p className="mb-3 font-semibold text-[#EE3D22]">Roșu + Albastru</p>
                  <p className="mb-6 text-white/70">
                    Este o culoare asociată cu misterul, creativitatea și imaginația, fiind observată
                    la flori și în diferite elemente din natură.
                  </p>
                </div>
              </div>
            </Section>

            {/* Terțiare */}
            <Section
              id="tertiary"
              title="Culorile terțiare"
              intro={
                <>
                  Culorile terțiare se obțin prin amestecarea unei culori primare cu o culoare secundară apropiată de aceasta.
                  Ele fac legătura între culorile primare și cele secundare și oferă mai multe variante de culori.
                  În total, există șase culori terțiare, care completează cercul cromatic și ne ajută să obținem combinații
                  diferite.
                </>
              }>
              <SubHeading>Cele 6 culori terțiare</SubHeading>
              <div className="mx-auto grid grid-cols-2 gap-x-8 gap-y-16 md:grid-cols-4">
                <div className="text-center">
                  <Dot hex="#FF4500" size={72} className="mb-4" />
                  <h4 className="mb-1 font-semibold text-white">Roșu-Portocaliu</h4>
                  <p className="text-sm text-[#EE3D22]">Roșu + Portocaliu</p>
                </div>
                <div className="text-center">
                  <Dot hex="#FFD000" size={72} className="mb-4" />
                  <h4 className="mb-1 font-semibold text-white">Galben-Portocaliu</h4>
                  <p className="text-sm text-[#EE3D22]">Galben + Portocaliu</p>
                </div>
                <div className="text-center">
                  <Dot hex="#9AFF00" size={72} className="mb-4" />
                  <h4 className="mb-1 font-semibold text-white">Galben-Verde</h4>
                  <p className="text-sm text-[#EE3D22]">Galben + Verde</p>
                </div>
                <div className="text-center">
                  <Dot hex="#00BFA5" size={72} className="mb-4" />
                  <h4 className="mb-1 font-semibold text-white">Albastru-Verde</h4>
                  <p className="text-sm text-[#EE3D22]">Albastru + Verde</p>
                </div>
                <div className="text-center">
                  <Dot hex="#4000FF" size={72} className="mb-4" />
                  <h4 className="mb-1 font-semibold text-white">Albastru-Violet</h4>
                  <p className="text-sm text-[#EE3D22]">Albastru + Violet</p>
                </div>
                <div className="text-center">
                  <Dot hex="#C8007A" size={72} className="mb-4" />
                  <h4 className="mb-1 font-semibold text-white">Roșu-Violet</h4>
                  <p className="text-sm text-[#EE3D22]">Roșu + Violet</p>
                </div>
              </div>

              <Callout title="Importanța culorilor terțiare">
                <P className="mb-8">
                  Culorile terțiare sunt importante deoarece ne oferă mai multe variante de culori și ne ajută să creăm combinații mai interesante.
                  Cu ajutorul lor, putem obține nuanțe diferite, care fac desenele și imaginile mai frumoase și mai expresive.
                  Aceste culori sunt folosite în pictură, desen și design pentru a adăuga mai multă diversitate și pentru a
                  face trecerea dintre culori să pară mai naturală.
                </P>
              </Callout>
            </Section>

            {/* Cercul cromatic */}
            <Section
              id="wheel"
              title="Cercul cromatic"
              intro={
                <>
                  Cercul cromatic este un desen în formă de cerc în care sunt așezate culorile într-o anumită ordine
                  ajutându-ne să înțelegem cum se leagă culorile între ele, cum se combină și care dintre ele se potrivesc.
                </>
              }>
              <div className="grid items-center gap-20 lg:grid-cols-2">
                <div
                  role="img"
                  aria-label="Cercul cromatic cu 12 culori: 3 primare (roșu, galben, albastru), 3 secundare (portocaliu, verde, violet) și 6 terțiare."
                  className="relative mx-auto h-80 w-80 sm:h-96 sm:w-96">
                  {/* Cercul: 12 sectoare de 30°, roșu sus, în sensul acelor de ceasornic */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        'conic-gradient(from -15deg, #FF0000 0deg 30deg, #FF4500 30deg 60deg, #FFA500 60deg 90deg, #FFD000 90deg 120deg, #FFFF00 120deg 150deg, #9AFF00 150deg 180deg, #00C800 180deg 210deg, #00BFA5 210deg 240deg, #0000FF 240deg 270deg, #4000FF 270deg 300deg, #8000FF 300deg 330deg, #C8007A 330deg 360deg)',
                    }}
                  />
                  <div className="absolute inset-[22%] flex flex-col items-center justify-center rounded-full border-4 border-white/20 bg-[#0f0a1f] text-center">
                    <span className="text-sm font-semibold text-[#22d3ee]">Cercul</span>
                    <span className="text-sm font-semibold text-[#22d3ee]">cromatic</span>
                    <span className="mt-1 text-xs text-[#EE3D22]">12 culori</span>
                  </div>

                  {/* Punctele de pe cerc: primare = mari, secundare = medii, terțiare = mici */}
                  {/* Roșu (primar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-8 w-8" style={{ left: '50%', top: '11%', backgroundColor: '#FF0000' }} />
                  {/* Roșu-Portocaliu (terțiar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-4 w-4" style={{ left: '69.5%', top: '16.23%', backgroundColor: '#FF4500' }} />
                  {/* Portocaliu (secundar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-6 w-6" style={{ left: '83.77%', top: '30.5%', backgroundColor: '#FFA500' }} />
                  {/* Galben-Portocaliu (terțiar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-4 w-4" style={{ left: '89%', top: '50%', backgroundColor: '#FFD000' }} />
                  {/* Galben (primar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-8 w-8" style={{ left: '83.77%', top: '69.5%', backgroundColor: '#FFFF00' }} />
                  {/* Galben-Verde (terțiar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-4 w-4" style={{ left: '69.5%', top: '83.77%', backgroundColor: '#9AFF00' }} />
                  {/* Verde (secundar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-6 w-6" style={{ left: '50%', top: '89%', backgroundColor: '#00C800' }} />
                  {/* Albastru-Verde (terțiar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-4 w-4" style={{ left: '30.5%', top: '83.77%', backgroundColor: '#00BFA5' }} />
                  {/* Albastru (primar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-8 w-8" style={{ left: '16.23%', top: '69.5%', backgroundColor: '#0000FF' }} />
                  {/* Albastru-Violet (terțiar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-4 w-4" style={{ left: '11%', top: '50%', backgroundColor: '#4000FF' }} />
                  {/* Violet (secundar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-6 w-6" style={{ left: '16.23%', top: '30.5%', backgroundColor: '#8000FF' }} />
                  {/* Roșu-Violet (terțiar) */}
                  <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-lg h-4 w-4" style={{ left: '30.5%', top: '16.23%', backgroundColor: '#C8007A' }} />
                </div>

                <div className="space-y-12">
                  <div>
                    <h3 className="mb-5 text-xl font-semibold text-[#22d3ee]">
                      Cercul cromatic clasic este format din 12 culori, împărțite în trei categorii,
                      dispuse circular la 30° între ele, pentru a arăta relațiile dintre culori și a ajuta la
                      crearea de combinații armonioase.
                    </h3>
                    <ul className="space-y-3 text-lg text-white/80">
                      <li><Gold>3 primare</Gold> – roșu, galben și albastru, aflate la 120° distanță.</li>
                      <li><Gold>3 secundare</Gold> – verde, portocaliu și violet, obținute prin amestecarea culorilor primare.</li>
                      <li><Gold>6 terțiare</Gold> – obținute prin amestecarea unei culori primare cu o culoare secundară apropiată.</li>
                    </ul>
                  </div>
                  <div>
                    <ul className="space-y-3 text-lg text-white/80">
                      <li><Gold>Culorile calde:</Gold> roșu, portocaliu, galben sunt apropiate și par să transmită energie.</li>
                      <li><Gold>Culorile reci:</Gold> verde, albastru, violet sunt depărtate și par să transmită o stare de calm.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-28">
                <SubHeading>Relații între culori pe cerc</SubHeading>
                <div className="grid divide-y divide-white/40 md:grid-cols-3 md:divide-x md:divide-y-0">
                  <div className="px-6 py-10 text-center md:px-10 md:py-4">
                    <h4 className="mb-2 text-2xl font-bold text-[#22d3ee]">Complementare</h4>
                    <p className="mb-4 font-semibold text-[#EE3D22]">Opuse pe cerc, la 180°</p>
                    <p className="mb-4 text-lg leading-relaxed text-white/80">Creează contrastul maxim. Puse alături, se evidențiază reciproc.</p>
                    <p className="text-sm text-white/70">Roșu – Verde, Albastru – Portocaliu, Galben – Violet</p>
                  </div>
                  <div className="px-6 py-10 text-center md:px-10 md:py-4">
                    <h4 className="mb-2 text-2xl font-bold text-[#22d3ee]">Analogice</h4>
                    <p className="mb-4 font-semibold text-[#EE3D22]">Vecine pe cerc, la 30°–60°</p>
                    <p className="mb-4 text-lg leading-relaxed text-white/80">Creează armonie și continuitate, cu contrast redus.</p>
                    <p className="text-sm text-white/70">Galben, Galben-Verde, Verde</p>
                  </div>
                  <div className="px-6 py-10 text-center md:px-10 md:py-4">
                    <h4 className="mb-2 text-2xl font-bold text-[#22d3ee]">Triadice</h4>
                    <p className="mb-4 font-semibold text-[#EE3D22]">Echidistante pe cerc, la 120°</p>
                    <p className="mb-4 text-lg leading-relaxed text-white/80">Oferă contrast ridicat, dar echilibrat. Se folosește o culoare dominantă și două de accent.</p>
                    <p className="text-sm text-white/70">Roșu, Galben, Albastru sau Portocaliu, Verde, Violet</p>
                  </div>
                </div>
              </div>
            </Section>

            {/* Proprietăți */}
            <Section
              id="properties"
              title="Proprietățile culorilor"
              intro={
                <>
                  Pentru a înțelege complet culorile, trebuie să cunoaștem cele trei proprietăți fundamentale care definesc orice culoare: nuanța,
                  luminozitatea și saturația.
                  Acestea ne ajută să observăm de ce două culori pot arăta diferit, chiar dacă sunt asemănătoare,
                  modificând aspectul unei culori, făcând-o mai: deschisă, închisă, intensă sau ștearsă.
                </>
              }>
              <div className="grid divide-y divide-white/40 md:grid-cols-3 md:divide-x md:divide-y-0">
                <div className="px-6 py-10 text-center md:px-10 md:py-4">
                  <span aria-hidden="true" className="mx-auto mb-6 block h-16 w-16 rounded-full" style={{ background: 'linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)' }} />
                  <h3 className="mb-4 text-2xl font-bold text-[#22d3ee]">Nuanța (Hue)</h3>
                  <p className="mb-4 text-lg leading-relaxed text-white/80">
                    Nuanța reprezintă culoarea pe care o vedem și o numim în mod obișnuit: roșu, verde sau galben.
                    Astfel, culorile se deosebesc între ele, fiecare având propria nuanță și poate fi recunoscută ușor după aspectul ei.
                  </p>
                  <p className="mb-2 text-sm font-semibold text-[#EE3D22]">Interval: 0°–360° (Cercul cromatic de mai sus)</p>
                </div>
                <div className="px-6 py-10 text-center md:px-10 md:py-4">
                  <span aria-hidden="true" className="mx-auto mb-6 block h-16 w-16 rounded-full" style={{ background: 'linear-gradient(90deg,#999,#EE22D3)' }} />
                  <h3 className="mb-4 text-2xl font-bold text-[#22d3ee]">Saturația</h3>
                  <p className="mb-4 text-lg leading-relaxed text-white/80">
                    Saturația arată cât de intensă și vie este o culoare. O culoare cu o saturație mare este puternică și strălucitoare, iar una cu saturație
                    mică este mai palidă și se apropie de gri. Cu cât saturația este mai mare, cu atât culoarea pare mai vibrantă.
                  </p>
                  <p className="mb-2 text-sm font-semibold text-white/90">Interval: 0%–100%</p>
                  <p className="text-sm text-[#EE3D22]">0% = Gri, 100% = Culoare pură</p>
                </div>
                <div className="px-6 py-10 text-center md:px-10 md:py-4">
                  <span aria-hidden="true" className="mx-auto mb-6 block h-16 w-16 rounded-full" style={{ background: 'linear-gradient(90deg,#000,#22d3ee,#fff)' }} />
                  <h3 className="mb-4 text-2xl font-bold text-[#22d3ee]">Luminozitatea</h3>
                  <p className="mb-4 text-lg leading-relaxed text-white/80">
                    Luminozitatea ne arată cât de deschisă sau cât de închisă este o culoare. Cu cât luminozitatea este mai mare, cu atât culoarea pare mai deschisă, iar
                    cu cât luminozitatea este mai mică, cu atât culoarea pare mai întunecată.
                  </p>
                  <p className="mb-2 text-sm font-semibold text-white/90">Interval: 0%–100%</p>
                  <p className="text-sm text-[#EE3D22]">0% = Negru, 100% = Alb</p>
                </div>
              </div>

              {/* Armonia cromatică */}
              <div className="mt-[5%] grid gap-x-12 gap-y-8 md:grid-cols-2">
                <div>
                  <div className="mb-2 flex items-baseline gap-3">
                    <h3 className="text-2xl font-bold text-[#22d3ee]">Echilibrul culorilor</h3>
                  </div>
                  <p className="text-lg leading-relaxed text-white/80">
                    Culorile trebuie folosite într-un mod echilibrat, astfel încât niciuna să nu atragă prea mult
                    atenția. De exemplu, dacă folosim o culoare foarte puternică, o putem combina cu alte culori
                    mai liniștite.
                  </p>
                </div>

                <div>
                  <div className="mb-2 flex items-baseline gap-3">
                    <h3 className="text-2xl font-bold text-[#22d3ee]">Contrastul culorilor</h3>
                  </div>
                  <p className="text-lg leading-relaxed text-white/80">
                    Contrastul apare atunci când combinăm culori diferite, care se evidențiază una față de cealaltă.
                    De exemplu, galbenul și violetul creează un contrast puternic. Contrastul ne ajută să scoatem
                    în evidență anumite elemente dintr-o imagine.
                  </p>
                </div>

                <div>
                  <div className="mb-2 flex items-baseline gap-3">
                    <h3 className="text-2xl font-bold text-[#22d3ee]">Potrivirea culorilor</h3>
                  </div>
                  <p className="text-lg leading-relaxed text-white/80">
                    Unele culori se potrivesc mai bine între ele decât altele. De exemplu, albastrul, verdele și
                    violetul creează o combinație liniștită, deoarece sunt culori apropiate pe cercul cromatic.
                  </p>
                </div>

                <div>
                  <div className="mb-2 flex items-baseline gap-3">
                    <h3 className="text-2xl font-bold text-[#22d3ee]">Folosirea culorilor în proporții potrivite</h3>
                  </div>
                  <p className="text-lg leading-relaxed text-white/80">
                    Nu trebuie să folosim toate culorile în aceeași cantitate. Este bine să alegem o culoare
                    principală, una secundară și una care să atragă atenția asupra unor detalii.
                  </p>
                </div>

                <div className="md:col-span-2">
                  <div className="mb-2 flex items-baseline gap-3">
                    <h3 className="text-2xl font-bold text-[#22d3ee]">Transmiterea emoțiilor</h3>
                  </div>
                  <p className="text-lg leading-relaxed text-white/80">
                    Culorile pot transmite diferite stări și emoții. De exemplu, galbenul ne poate duce cu gândul
                    la veselie, albastrul la liniște, iar roșul la energie și putere. Alegerea culorilor potrivite
                    ne ajută să transmitem mesajul dorit.
                  </p>
                </div>
              </div>

              <Callout title="Exemplu practic">
                <P className="mb-10 text-center">
                  O culoare roșie poate avea diferite variații: <Gold>roșu aprins</Gold> (saturație mare),{' '}
                  <Gold>roșu pastel</Gold> (saturație mică), <Gold>roșu închis</Gold> (luminozitate mică) sau{' '}
                  <Gold>roșu deschis</Gold> (luminozitate mare). Aceleași principii se aplică tuturor culorilor din cercul cromatic.
                </P>
                <div className="flex flex-wrap justify-center gap-8">
                  <div className="text-center">
                    <div aria-hidden="true" className="mx-auto mb-3 h-12 w-12 rounded-lg bg-red-600" />
                    <p className="text-sm text-white/70">Roșu Standard</p>
                    <p className="font-mono text-xs text-[#EE3D22]">#DC2626</p>
                  </div>
                  <div className="text-center">
                    <div aria-hidden="true" className="mx-auto mb-3 h-12 w-12 rounded-lg bg-red-300" />
                    <p className="text-sm text-white/70">Roșu Pastel</p>
                    <p className="font-mono text-xs text-[#EE3D22]">#FCA5A5</p>
                  </div>
                  <div className="text-center">
                    <div aria-hidden="true" className="mx-auto mb-3 h-12 w-12 rounded-lg bg-red-900" />
                    <p className="text-sm text-white/70">Roșu Închis</p>
                    <p className="font-mono text-xs text-[#EE3D22]">#7F1D1D</p>
                  </div>
                  <div className="text-center">
                    <div aria-hidden="true" className="mx-auto mb-3 h-12 w-12 rounded-lg bg-red-200" />
                    <p className="text-sm text-white/70">Roșu Deschis</p>
                    <p className="font-mono text-xs text-[#EE3D22]">#FECACA</p>
                  </div>
                </div>
              </Callout>
            </Section>

            {/* Recapitulare */}
            <section className="text-left">
              <h2 className="mb-6 text-3xl font-bold text-[#EE22D3]">Recapitulare</h2>
              <p className="mb-12 text-lg leading-loose text-white/80">
                Următorul pas este să explorezi cum se combină aceste culori pentru a crea armonie vizuală.
              </p>
              <div className="flex flex-col gap-6 sm:flex-row">
                <Btn to="/teorie/contrast" variant="solid">
                  Următoarea lecție: Contrast și lizibilitate
                </Btn>
                <Btn to="/quiz" variant="ghost">
                  Testează: Quiz Fundamentale
                </Btn>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  );
};

export default FundamentalsPage;