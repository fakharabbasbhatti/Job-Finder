const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-10">
      <div className="w-10 h-10 border-4 border-gray-300 border-t-orange-500 rounded-full animate-spin"></div>
      <p className="mt-3 text-gray-500 text-sm">Loading jobs...</p>
    </div>
  );
};

export default Loader;