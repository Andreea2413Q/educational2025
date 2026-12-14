const EmptyPalettesMessage = () => {
  return (
    <div className="w-full py-8 text-center">
      <p className="mb-2 text-lg font-semibold text-white/80 md:text-xl lg:text-2xl">
        Nu ai nicio paletă salvată.
      </p>

      <p className="text-sm text-white md:text-base lg:text-lg">
         Alege câteva culori, scrie numele paletei și apasă Salvează.
      </p>
    </div>
  );
};

export default EmptyPalettesMessage;