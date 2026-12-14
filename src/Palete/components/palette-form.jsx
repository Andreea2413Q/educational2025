
const PaletteForm = ({ 
  paletteName, 
  setPaletteName, 
  onSave, 
  loading 
}) => {
  return (
    <div className="md:flex mx-auto py-5 block w-full items-center justify-center my-3 sticky  focus:outline-none focus:shadow-outline">
      <input
        className="px-3 py-1 border  mx-auto   bg-navbar  backdrop-blur-lg  w-1/3 
        mr-5 md:text-md text-sm text-center  text-white placeholder-albastru-deschis  
        focus:outline-none focus:ring-2 focus:ring-cyan-400/50 hover:scale-105"
        placeholder="Nume Paleta"
        value={paletteName}
        onChange={e => setPaletteName(e.target.value)}
        disabled={loading}
      />
      <button 
        className={`text-xs md:text-base  w-1/3 px-3 py-1 text-white font-bold  transition-all duration-300 transform hover:scale-105 ${
          loading 
            ? 'bg-gray-600 cursor-not-allowed' 
            : 'bg-green-700 border border-white  hover:scale-105'
        }`}
        onClick={onSave}
        disabled={loading}
      >
        {loading ? 'Se salvează...' : 'Salvează Paleta'}
      </button>
    </div>
  );
};

export default PaletteForm;