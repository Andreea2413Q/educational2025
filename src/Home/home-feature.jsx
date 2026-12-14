// Titlu de secțiune = magenta
const SectionTitle = ({ children, className = '' }) => (
  <h2 className={`text-2xl font-bold text-[#EE22D3] md:text-3xl lg:text-4xl ${className}`}>{children}</h2>
);

// Un "card" din grila de instrumente
const ToolItem = ({ title, children }) => (
  <div className="px-4 py-8 text-center md:px-8 md:py-4 lg:px-10">
    <h3 className="mb-3 text-xl font-bold text-[#22d3ee] md:text-2xl">{title}</h3>
    <p className="text-base leading-relaxed text-white/80 md:text-lg">{children}</p>
  </div>
);

// Caseta de tip Callout
const Callout = ({ children, className = '' }) => (
  <div className={`border-[1px] border-white/80 p-6 text-left md:p-8 lg:p-12 ${className}`}>
    {children}
  </div>
);

const CalloutTitle = ({ children }) => (
  <h3 className="mb-4 text-xl font-semibold text-[#22d3ee] md:text-2xl">{children}</h3>
);

const CalloutText = ({ children }) => (
  <p className="text-base leading-relaxed text-white/80 md:text-lg">{children}</p>
);

const HomeFeatures = () => {
  return (
  <section aria-label="Instrumentele platformei" className="mx-auto w-[95%] bg-[#0f0a1f] px-4 py-0">
      <div className="mx-auto max-w-6xl">
        <SectionTitle className="mb-10 text-center md:mb-16">
          Descoperă Instrumentele Noastre
        </SectionTitle>

        {/* Linia 1 */}
        <div className="grid divide-y divide-white/40 md:grid-cols-3 md:divide-x md:divide-y-0">
          <ToolItem title="Teoria">
            Învață fundamentele și psihologia din spatele fiecărei culori.
          </ToolItem>
          <ToolItem title="Palete">
            Pune în aplicare cunoștințele dobândite din teorie pentru a crea palete de culori personalizate proiectelor tale.
          </ToolItem>
          <ToolItem title="Jocuri Interactive">
            Testează-ți cunoștințele prin provocări distractive.
          </ToolItem>
        </div>

        {/* Separator între linii */}
        <div className="my-8 border-t border-white/40 md:my-12" />

        {/* Linia 2 */}
        <div className="grid divide-y divide-white/40 md:grid-cols-3 md:divide-x md:divide-y-0">
          <ToolItem title="Notițe Personale">
            Organizează-ți ideile și gândurile cu aplicația noastră de notițe. Creează, editează și caută prin notițele tale cu titlu, subtitlu și conținut sincronizat în cloud.
          </ToolItem>
          <ToolItem title="Conectare Google">
            Conectează-te cu contul Google pentru o experiență portabilă. Toate creațiile tale sunt automat salvate și sincronizate între dispozitive pentru acces instant.
          </ToolItem>
          <ToolItem title="Contact & Suport">
            Ai întrebări sau probleme? Contactează echipa noastră pentru asistență rapidă și soluții personalizate pentru nevoile tale cromatice.
          </ToolItem>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-4xl text-center md:mt-28">
        <SectionTitle className="mb-6 md:mb-8">De ce să alegi Această Platformă?</SectionTitle>
        <p className="mb-8 text-base leading-relaxed text-white md:text-lg lg:text-xl">
          Instrumentele noastre avansate dau viață ideilor tale cromatice. De la crearea de palete spectaculoase până la înțelegerea secretelor fizice, chimice, psihologice ale fiecărei nuanțe, îți oferim totul într-un singur loc. Cu fiecare click te apropii de înțelegerea culorilor, fie că vrei să înveți de ce galbenul îți ridică moralul sau cum să combini perfect mai multe culori.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2 md:gap-8">
          <Callout>
            <CalloutTitle>Învață pas cu pas</CalloutTitle>
            <CalloutText>Lecții de teorie despre culori, de la fundamente până la armonie.</CalloutText>
            <CalloutText>Quiz-uri prin care îți verifici cunoștințele.</CalloutText>
          </Callout>

          <Callout>
            <CalloutTitle>Creează și exersează</CalloutTitle>
            <CalloutText>Generator de palete pentru proiectele tale.</CalloutText>
            <CalloutText>Joc interactiv care îți antrenează ochiul pentru culori.</CalloutText>
          </Callout>

          <Callout>
            <CalloutTitle>Pentru tine am creat</CalloutTitle>
            <CalloutText>Conectare cu contul Google și notițe sincronizate între dispozitive.</CalloutText>
            <CalloutText>Securitate asigurată de Google Firebase + Netlify.</CalloutText>
          </Callout>

          <Callout>
            <CalloutTitle>Ajutor la îndemână</CalloutTitle>
            <CalloutText>Asistent AI care răspunde la întrebările tale despre culori.</CalloutText>
            <CalloutText>Pagină de contact pentru întrebări și sugestii.</CalloutText>
          </Callout>
        </div>
      </div>
    </section>
  );
};

export default HomeFeatures;