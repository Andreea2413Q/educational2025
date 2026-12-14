const ColorActionButtons = ({ onAddColor, onGenerateSimilar, loading }) => {
  return (
    <div className="mx-auto flex w-[90%] items-center justify-center gap-3 my-[4%]">
      <button
        className=" bg-green-700 px-4 py-2 font-bold
        text-white text-xs sm:text-xs md:text-sm lg:text-sm xl:text-lg
         shadow-lg transition-all duration-300 hover:scale-105 md:text-[14px]"
        onClick={onAddColor}
        disabled={loading}
      >
        Adaugă 
      </button>

      <button
        className=" bg-[#EE3D22] px-4 py-2 text-[12px] font-bold
        text-white  text-xs sm:text-xs md:text-sm lg:text-sm xl:text-lg
        shadow-lg transition-all duration-300 hover:scale-105 md:text-[14px]"
        onClick={onGenerateSimilar}
        disabled={loading}
      >
        Culori similare
      </button>
    </div>
  );
};

export default ColorActionButtons;