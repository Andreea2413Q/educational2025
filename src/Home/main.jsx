import { useNavigate } from 'react-router-dom';

const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

const CyberpunkBackground = () => {
  const navigate = useNavigate();

  return (
    <div className="flex  w-full items-center justify-center bg-[#0f0a1f] px-4 py-[10%]">
      <div className="w-4/5  border border-white p-6 md:p-10">
        <h2 className="mb-6 text-2xl font-bold text-[#EE22D3] md:text-4xl text-center">Descoperă lumea culorilor</h2>

        <div className="space-y-4 text-left">
          <p className="text-base leading-relaxed text-[#22d3ee] md:text-lg">
            Teoria culorilor explică cum se combină culorile, cum se influențează între ele și de ce le vedem așa cum le vedem.
            Fie că ești elev, student, decorator sau doar curios, aici găsești explicații clare și exemple din viața de zi cu zi.
          </p>
          <p className="text-base leading-relaxed text-white md:text-lg">
            Culorile ne înconjoară peste tot: în haine, pe ecrane, în reclame și în natură. Culorile pot schimba ce observăm, 
            ce alegem și cum ne simțim, 
            însă efectul lor nu e același pentru toată lumea, pentru că depinde de situație și de cultura în care am crescut.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <button
            onClick={() => navigate('/teorie')}
            className={`rounded-xl bg-[#EE3D22] px-6 py-3 text-base font-semibold text-white ${focus}`}>
            Începe cu teoria
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default CyberpunkBackground;