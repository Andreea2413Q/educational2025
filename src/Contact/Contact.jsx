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
          <div className="mb-8 text-center sm:mb-10">
            <h1 className="mb-4 bg-gradient-to-r from-[#22d3ee] via-[#EE22D3] to-[#EE3D22] bg-clip-text text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl">
              Contact
            </h1>
            <p className="mx-auto max-w-2xl px-2 text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
              Ai întrebări despre website? Vrei să colaborezi? Sau pur și simplu vrei să spui
              "Salut :)"? Sunt aici să te ajut și să răspund la toate întrebările tale!
            </p>
          </div>

          {/* Card profil compact: cercul în stânga, centrat pe verticală; pe telefon e deasupra */}
          <div className="pointer-events-auto mx-auto mb-6 flex max-w-xl flex-col items-center gap-4 rounded-2xl bg-[#0f0a1f]/85 p-5 backdrop-blur-md sm:mb-8 sm:flex-row sm:gap-6 sm:p-6">
            {/* inel degradat în jurul pozei */}
            <div className="h-24 w-24 shrink-0 rounded-full p-1 sm:h-32 sm:w-32">
              {photoFailed ? (
                <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-[#0f0a1f] bg-[#1a1233]">
                  <User size={40} className="text-white" />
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

            <div className="w-full min-w-0 text-center sm:text-left">
              <h2 className="text-lg font-bold text-white sm:text-xl">{creatorInfo.name}</h2>
              <p className="mb-3 text-sm font-semibold text-auriu">
                Creatoare | Software Developer
              </p>

              <div className="mb-3 flex flex-wrap justify-center gap-3 sm:justify-start">
                <button
                  onClick={handleEmailClick}
                  className={`flex items-center justify-center rounded-lg bg-[#EE3D22] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 ${focusRing}`}
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Email
                </button>

                <a
                  href={creatorInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center rounded-lg bg-[#22d3ee]/15 px-4 py-2 text-sm font-semibold text-[#22d3ee] transition hover:bg-[#22d3ee] hover:text-[#0f0a1f] ${focusRing}`}
                >
                  <Facebook className="mr-2 h-4 w-4" />
                  Facebook
                </a>
              </div>

              <p className="text-xs font-medium text-auriu">Email direct</p>
              <p className="break-all font-mono text-xs text-albastru-deschis sm:text-sm">
                {creatorInfo.email}
              </p>
            </div>
          </div>

          {/* Despre mine + motive: una sub alta, despărțite printr-o linie albă */}


              {/* Despre mine + motive: una sub alta, despărțite printr-o linie albă */}
<div className="pointer-events-auto flex flex-col gap-6 rounded-2xl bg-[#0f0a1f]/85 p-6 backdrop-blur-md sm:p-8 lg:p-10">
  <div>
    <h3 className="mb-3 text-base font-bold text-[#22d3ee] sm:mb-4 sm:text-lg lg:text-xl">
      Despre mine
    </h3>
    <p className="mb-3 text-sm leading-relaxed text-white/80 sm:mb-4 sm:text-base">
      Bună, mă numesc Țirban Andreea-Florina și sunt studentă în anul I la specializarea
      Informatică, în cadrul Facultății de Informatică și Științe din Oradea. Sunt la început de
      drum și folosesc fiecare proiect ca să înțeleg mai bine cum se construiește o aplicație, de
      la prima idee până la pagina pe care o vede utilizatorul.
    </p>
    <p className="text-sm leading-relaxed text-white/80 sm:text-base">
      Îmi place să creez aplicații web cu React și .NET, să experimentez cu interfețe și animații
      și să învăț lucruri noi. Mă bucur și atunci când pot împărtăși ceea ce știu, pentru că
      explicând altora ajung să înțeleg și eu mai bine.
    </p>
  </div>

  <div aria-hidden="true" className="h-px w-full bg-white" />

  <div>
    <h3 className="mb-3 text-base font-bold text-[#22d3ee] sm:mb-4 sm:text-lg lg:text-xl">
      De ce să mă contactezi?
    </h3>
    <p className="text-sm leading-relaxed text-white/80 sm:text-base">
      Scrie-mi dacă ai o întrebare despre teoria culorilor, o idee pentru o funcție nouă sau ai
      observat o problemă pe site. Sunt deschisă și la colaborări, proiecte comune, feedback sincer
      ori oportunități de internship și angajare, așa că orice mesaj este binevenit.
    </p>
  </div>
</div>


          </div>

</div>
    </div>
  );
};

export default Contact;