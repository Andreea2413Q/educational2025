import { useState } from 'react';
import { Mail, Facebook, User } from 'lucide-react';
import Eu from '../Imagini/eu1.jpg';
import StarDotsAnimation from './Bk';

// Paleta site-ului (aceeași ca la Cont)
// fundal / navbar: #0f0a1f | portocaliu: #EE3D22 | cyan: #22d3ee | magenta: #EE22D3

const animationParams = {
  maxDistFromCursor: 50,
  dotsSpeed: 30,
  backgroundSpeed: 20,
};

const focusRing =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

const ACCENTS = {
  cyan: 'border-[#22d3ee]/50 ',
  magenta: 'border-[#EE22D3]/50 ',
  orange: 'border-[#EE3D22]/50 ',
};

// Același card ca la Cont; pointer-events-auto pentru că părintele le blochează
const Card = ({ children, className = '', accent = 'magenta' }) => (
  <div
    className={`pointer-events-auto relative overflow-hidden rounded-2xl border 
      border-white 
       bg-[#0f0a1f]/85 backdrop-blur-md ${ACCENTS[accent]} ${className}`}
  >
    <div className="absolute inset-x-0 top-0 h-1 " />
    {children}
  </div>
);

const Contact = () => {
  const [photoFailed, setPhotoFailed] = useState(false);

  const creatorInfo = {
    name: 'Țirban Andreea-Florina',
    email: 'tirbanflorina@email.com',
    facebook: 'https://www.facebook.com/andreea.tirban?locale=ro_RO',
    photo: Eu,
  };

  const handleEmailClick = async () => {
    const email = creatorInfo.email;

    try {
      const mailtoUrl = `mailto:${email}?subject=Contact%20de%20pe%20website&body=Bună%20ziua,%0A%0AScriu%20în%20legătură%20cu...%0A%0A`;
      window.location.href = mailtoUrl;

      setTimeout(() => {
        alert(
          '📧 Email deschis în aplicația ta de email!\n\nDacă nu s-a deschis automat, verifică setările browserului.'
        );
      }, 1000);
    } catch (err) {
      console.log('Mailto failed, trying clipboard...');

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          alert('📧 Email copiat în clipboard!\n\nPoți să-l lipești acum în Outlook.');
        } catch (clipboardErr) {
          prompt('Te rog copiază acest email pentru Outlook:', email);
        }
      } else {
        prompt('Te rog copiază acest email pentru Outlook:', email);
      }
    }
  };

  const reasons = [
    'Întrebări despre teoria culorilor',
    'Sugestii pentru noi funcții',
    'Raportarea unor probleme',
    'Colaborări și proiecte',
    'Feedback și păreri',
    'Oportunități de internship sau angajare',
  ];

  const dotColors = ['#EE3D22', '#22d3ee', '#EE22D3'];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0f0a1f]">
      <div className="absolute inset-0 z-0">
        <StarDotsAnimation params={animationParams} />
      </div>

      {/* pointer-events-none: mișcarea mouse-ului ajunge la canvas (urma de puncte),
          doar cardurile primesc click-uri — la fel ca în Cont */}
      <div className="pointer-events-none relative z-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-4xl">
          {/* Titlu */}
          <div className="mb-8 text-center sm:mb-12 lg:mb-16">
            <h1 className="mb-4 bg-gradient-to-r from-[#22d3ee] via-[#EE22D3] to-[#EE3D22] bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl lg:mb-8 lg:text-5xl">
              Contact
            </h1>
            <p className="mx-auto max-w-2xl px-2 text-sm leading-relaxed text-white/80 sm:text-base md:text-lg lg:text-xl">
              Ai întrebări despre website? Vrei să colaborezi? Sau pur și simplu vrei să spui
              "Salut :)"? Sunt aici să te ajut și să răspund la toate întrebările tale!
            </p>
          </div>

          {/* Card profil */}
          <Card accent="magenta" className="mb-6 p-6 pt-8 text-center sm:mb-8 sm:p-8 sm:pt-10 lg:mb-12 lg:p-12">
            <div className="mb-4 sm:mb-6 lg:mb-8">
              {/* inel degradat în jurul pozei */}
              <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-[#22d3ee] via-[#EE22D3] to-[#EE3D22] p-1
              sm:h-28 sm:w-28 md:h-36 md:w-36 lg:h-44 lg:w-44">
                {photoFailed ? (
                  <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-[#0f0a1f] bg-[#1a1233]">
                    <User size={48} className="text-white" />
                  </div>
                ) : (
                  <img
                    src={creatorInfo.photo}
                    alt={creatorInfo.name}
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full rounded-full border-2 border-[#0f0a1f] object-cover"
                  />
                )}
              </div>
            </div>

            <h2 className="mb-2 px-2 text-xl font-bold text-white sm:mb-3 sm:text-2xl md:text-3xl lg:mb-4 lg:text-4xl">
              {creatorInfo.name}
            </h2>

            <p className="mb-4 text-sm font-semibold text-[#EE3D22] sm:mb-6 sm:text-base lg:mb-8 lg:text-lg">
              Creatoare | Software Developer
            </p>

            <div className="mb-4 flex flex-col items-center justify-center gap-3 sm:mb-6 sm:flex-row sm:gap-4 lg:mb-8 lg:gap-6">
              <button
                onClick={handleEmailClick}
                className={`flex w-full items-center justify-center rounded-lg bg-[#EE3D22] px-4 py-3 
                  text-sm font-semibold text-white shadow-lg transition hover:brightness-110 sm:w-auto sm:px-6 sm:text-base lg:rounded-xl lg:px-8 lg:py-4 ${focusRing}`}
              >
                <Mail className="mr-2 h-4 w-4 sm:mr-3 sm:h-5 sm:w-5" />
                 Email
              </button>

              <a
                href={creatorInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex w-full items-center justify-center rounded-lg border-2 border-[#22d3ee] bg-[#22d3ee]/10 px-4 py-3 text-sm font-semibold text-[#22d3ee]
                   shadow-lg transition hover:bg-[#22d3ee] hover:text-[#0f0a1f] sm:w-auto sm:px-6 sm:text-base lg:rounded-xl lg:px-8 lg:py-4 ${focusRing}`}
              >
                <Facebook className="mr-2 h-4 w-4 sm:mr-3 sm:h-5 sm:w-5" />
                Facebook
              </a>
            </div>

            {/* Caseta de email, ca „ID utilizator" din Cont */}
            <div className="rounded-lg border border-[#22d3ee]/30 bg-[#22d3ee]/5 p-3 sm:p-4">
              <p className="mb-1 text-xs font-medium text-[#EE22D3] sm:mb-2 sm:text-sm">Email direct</p>
              <p className="break-all font-mono text-xs text-[#22d3ee] sm:text-sm md:text-base lg:text-lg">
                {creatorInfo.email}
              </p>
            </div>
          </Card>

          {/* Despre mine + motive: două coloane despărțite printr-o linie albă (fără border / shadow) */}
          <div className="pointer-events-auto grid gap-6 rounded-2xl bg-[#0f0a1f]/85 p-6 backdrop-blur-md sm:p-8 md:grid-cols-[1fr_auto_1fr] md:gap-8 lg:p-10">
            <div>
              <h3 className="mb-3 text-base font-bold text-[#22d3ee] sm:mb-4 sm:text-lg lg:text-xl">
                🧩 Despre Mine: 🎓
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-white/80 sm:mb-4 sm:text-base">
                Bună, mă numesc Țirban Andreea-Florina, sunt studentă la Facultatea de Informatică și știinte din Oradea 
                specializarea Informatică, anul I
                </p>
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                Îmi place să creez diverse aplicații web cu React și .NET, să învăț lucruri noi și să împărtășesc cunoștințele mele cu alții.
              </p>
            </div>

            {/* Linia albă: orizontală pe telefon, verticală de la md în sus */}
            <div aria-hidden="true" className="h-px w-full bg-white md:h-auto md:w-px" />

            <div>
              <h3 className="mb-3 text-base font-bold text-albastru-deschis sm:mb-4 sm:text-lg lg:text-xl">
                📬 De ce să mă contactezi?
              </h3>
              <ul className="space-y-2 text-sm text-white/80 sm:text-base">
                {reasons.map((reason, i) => (
                  <li key={reason} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: dotColors[i % 3] }}
                    />
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 text-center sm:mt-8">
            <p className="text-lg font-medium text-albastru-deschis sm:text-md">
              Persoană punctuală, răspund în termen de 24-48 de ore
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;