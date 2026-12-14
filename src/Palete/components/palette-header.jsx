const PaletteHeader = ({ currentUser, loading, onReload }) => {
  return (
    <div className="my-[30px] flex w-full flex-col items-center justify-between gap-4 sm:flex-row">
      <div className="flex flex-1 items-center justify-center gap-3">
        <h1 className="text-center text-lg font-bold text-magenta sm:text-xl md:text-2xl lg:text-3xl">
          Palete Salvate
        </h1>
      </div>

      {currentUser && (
        <button
          onClick={onReload}
          disabled={loading}
          aria-label={loading ? 'Se reîncarcă paletele...' : 'Reîncarcă paletele salvate'}
          className="flex items-center gap-2 bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50"
        >
          <span className={`text-base ${loading ? 'animate-spin' : ''}`}>
            {loading ? '⟳' : '↻'}
          </span>
          <span className="hidden sm:inline">{loading ? 'Se reîncarcă...' : 'Reîncarcă'}</span>
        </button>
      )}
    </div>
  );
};

export default PaletteHeader;