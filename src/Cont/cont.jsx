import { useState } from 'react';
import { useAuth } from './authContext';
import Sunset from '../Imagini/susnet.webp';
import StarDotsAnimation from './Bk/bk';
import ColorCarousel from './color-carousel-3d'; // ajustează calea după locul unde ai pus fișierul

// Roluri: titluri = magenta (#EE22D3) | subtitluri = cyan (#22d3ee) | etichete / butoane = #EE3D22 | fundal = #0f0a1f

// ---------- Componente (aceleași ca la paginile de teorie) ----------
const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

// casetă cu margine subțire, peste animația din fundal; în spatele ei stă caruselul de culori
const Panel = ({ children }) => (
  <div className="relative z-40 mx-auto max-w-md pb-8 pl-4 pr-16 pt-8 md:px-4">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 -z-10 flex w-0 items-center justify-center md:left-0 md:w-auto">
      <ColorCarousel className="bg-transparent" />
    </div>

    <div className="border border-white/40 bg-navbar/95 p-6 backdrop-blur-sm md:p-10">{children}</div>
  </div>
);

const Page = ({ children }) => (
  <div className="relative min-h-screen w-full overflow-hidden bg-navbar">{children}</div>
);

// etichetă mică
const Label = ({ children }) => <p className="text-sm font-semibold text-auriu">{children}</p>;

const Btn = ({ onClick, variant = 'solid', children, disabled = false }) => {
  const styles = {
    solid: 'rounded-xl border border-auriu bg-transparent px-4 py-2 text-auriu hover:scale-105 duration-[600ms] hover:text-rosu hover:border-rosu md:px-6 md:py-3',
    google: 'rounded-xl bg-white px-4 py-2 text-navbar shadow-lg md:px-6 md:py-3',
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative z-50 flex w-full items-center justify-center pointer-events-auto text-sm font-semibold disabled:opacity-50
       md:text-base ${styles[variant]} ${focus}`}>
      {children}
    </button>
  );
};

// ---------- Pagina ----------
const Cont = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [animationParams] = useState({
    maxDistFromCursor: 50,
    dotsSpeed: 30,
    backgroundSpeed: 20,
  });

  const authContext = useAuth();

  if (!authContext) {
    return (
      <Page>
        <Panel>
          <p className="text-center text-sm text-white/90 md:text-base">
            Eroare la încărcarea contextului de autentificare
          </p>
        </Panel>
      </Page>
    );
  }

  const { currentUser, signInWithGoogle, signOut, loading: authLoading } = authContext;

  if (authLoading) {
    return (
      <Page>
        <Panel>
          <p className="text-center text-sm text-white/90 md:text-base">Se încarcă...</p>
        </Panel>
      </Page>
    );
  }

  const handleSignIn = async () => {
    try {
      setError('');
      setLoading(true);
      await signInWithGoogle();
    } catch (error) {
      setError('Eroare la conectare. Încercați din nou mai târziu.');
      console.error('Eroare la conectare:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      setError('');
      setLoading(true);
      await signOut();
    } catch (error) {
      setError('Eroare la deconectare. Încercați din nou mai târziu.');
      console.error('Eroare la deconectare:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (value) => (value ? new Date(value).toLocaleDateString('ro-RO') : 'Necunoscută');

  return (
    <Page>
      <div className="absolute inset-0 z-0">
        <StarDotsAnimation params={animationParams} />
      </div>

      <Panel>
        <h1 className="mb-6 text-center text-2xl font-bold text-magenta md:text-3xl">Contul meu</h1>

        {error && (
          <div role="alert" className="mb-6 border border-auriu p-4">
            <p className="mb-1 text-sm font-semibold text-auriu">Atenție</p>
            <p className="text-sm text-white/90 md:text-base">{error}</p>
          </div>
        )}

        {currentUser ? (
          <div className="flex flex-col items-center">
            <div className="relative mb-4 h-16 w-16">
              {currentUser.photoURL ? (
                <img
                  src={currentUser.photoURL}
                  alt="Profil"
                  className="h-full w-full rounded-full border-2 border-white/30 object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
              ) : (
                <img
                  src={Sunset}
                  alt="Default"
                  className="h-full w-full rounded-full border-2 border-white/30 object-cover"
                />
              )}

              <div
                className="h-full w-full items-center justify-center rounded-full border-2 border-white/30 bg-navbar"
                style={{ display: currentUser.photoURL ? 'none' : 'flex' }}>
                <span className="text-xl font-bold text-albastru-deschis">
                  {currentUser.displayName?.charAt(0) || currentUser.email?.charAt(0) || '?'}
                </span>
              </div>
            </div>

            <h2 className="mb-1 text-center text-xl font-bold text-albastru-deschis md:text-2xl">
              {currentUser.displayName || 'Utilizator'}
            </h2>
            <p className="mb-6 break-all text-center text-sm text-white/80 md:text-base">{currentUser.email}</p>

            <div className="w-full border-t border-white/40 pt-6">
              <h3 className="mb-4 text-lg font-semibold text-albastru-deschis md:text-xl">Informații cont</h3>

              <div className="mb-4">
                <Label>ID utilizator</Label>
                <p className="mt-1 break-all border border-white/40 p-2 text-sm text-white/80">{currentUser.uid}</p>
              </div>

              <div className="divide-y divide-white/40 border-y border-white/40">
                <div className="flex items-center justify-between gap-4 py-3">
                  <Label>Email verificat</Label>
                  <span
                    className="rounded-full border px-3 py-1 text-xs font-semibold md:text-sm"
                    style={{
                      color: currentUser.emailVerified ? '#43A047' : '#FDD835',
                      borderColor: currentUser.emailVerified ? '#43A047' : '#FDD835',
                    }}>
                    {currentUser.emailVerified ? '✓ Verificat' : '⚠ Neverificat'}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <Label>Data creării contului</Label>
                  <p className="text-sm text-white/80 md:text-base">
                    {formatDate(currentUser.metadata?.creationTime)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <Label>Ultima conectare</Label>
                  <p className="text-sm text-white/80 md:text-base">
                    {formatDate(currentUser.metadata?.lastSignInTime)}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Btn onClick={handleSignOut} disabled={loading}>
                  {loading ? 'Se procesează...' : 'Deconectare'}
                </Btn>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-4 text-center">
            <h2 className="mb-4 text-xl font-bold text-albastru-deschis md:text-2xl">Nu sunteți conectat</h2>
            <p className="mb-8 text-sm leading-relaxed text-white/80 md:text-base">
              Conectați-vă cu contul Google pentru a accesa funcționalitățile aplicației și pentru a vă salva
              preferințele.
            </p>
            <Btn variant="google" onClick={handleSignIn} disabled={loading}>
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="mr-3 h-5 w-5"
              />
              {loading ? 'Se procesează...' : 'Conectare cu Google'}
            </Btn>
          </div>
        )}
      </Panel>
    </Page>
  );
};

export default Cont;