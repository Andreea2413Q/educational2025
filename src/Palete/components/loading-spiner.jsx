
const LoadingSpinner = () => {
  return (
    <div className="w-full text-center py-4">
      <div className="inline-block animate-spin  h-8 w-8 border-b-2 border-albastru-deschis"></div>
      <p className="mt-2 text-albastru-deschis">Se încarcă paletele...</p>
    </div>
  );
};

export default LoadingSpinner;