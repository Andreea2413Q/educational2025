const focus =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0a1f]';

const CurrentColorsList = ({ colors, onRemoveColor, loading = false }) => {
  if (!colors.length) {
    return <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl
    text-white/80 text-center">Nu ai nicio culoare selectată.</p>;
  }

  return (
    <ul className="flex flex-wrap justify-center gap-3" aria-label="Culorile curente">
      {colors.map((color) => (
        <li
          key={color}
          className="relative h-14 w-14"
          style={{ backgroundColor: color }}>
            <button
  type="button"
  onClick={() => onRemoveColor(color)}
  disabled={loading}
  aria-label={`Elimină culoarea ${color}`}
  title="Elimină culoarea"
  className={`absolute right-0 top-0 flex h-7 w-7 items-start justify-end p-0.5 text-[#EE3D22] drop-shadow-[0_0_3px_#0f0a1f] transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-50 ${focus}`}>
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="square">
    <path d="M4 4L20 20M20 4L4 20" />
  </svg>
</button>

        </li>
      ))}
    </ul>
  );
};

export default CurrentColorsList;