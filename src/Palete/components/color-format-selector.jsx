const ColorFormatSelector = ({ colorFormat, setColorFormat }) => {
  const option =
    'bg-[#0f0a1f] text-lg text-white text-sm md:text-sm lg:text-base';

  return (
    <div className="w-full sm:w-4/5 mx-auto mb-4">
      <label className="block text-xl font-medium text-cyan-300 mb-2 text-center sm:text-left">
        Format afișare culori la hover:
      </label>
      <select
  value={colorFormat}
  onChange={(e) => setColorFormat(e.target.value)}
  className="w-full border border-albastru-deschis bg-navbar p-[5px] text-sm text-white 
  shadow-sm backdrop-blur-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 md:p-[3px] md:text-sm lg:p-[4px] lg:text-base"
>
        <option value="HEX" className={option}>HEX (#FFFFFF)</option>
        <option value="RGB" className={option}>RGB (255, 255, 255)</option>
        <option value="HSL" className={option}>HSL (360, 100%, 100%)</option>
      </select>
    </div>
  );
};

export default ColorFormatSelector;