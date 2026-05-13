const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-12 py-10">
      <div className="relative flex items-center justify-center">
        {/* Outer Ring - Sky Blue */}
        <div className="w-14 h-14 border-4 border-sky-400/20 border-t-sky-400 rounded-full animate-spin"></div>
        
        {/* Inner Ring - Emerald Green (Reverse Spin) */}
        <div className="absolute w-8 h-8 border-4 border-emerald-500/10 border-t-emerald-500 rounded-full animate-spin-slow"></div>
      </div>

      {/* Modern Text with Gradient */}
      <p className="mt-5 text-sm font-medium tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400 animate-pulse">
        Fetching Opportunities...
      </p>

      {/* Tailwind Config Note: Add 'animate-spin-slow' if you want custom speed, 
          otherwise simple 'animate-spin' works on both. */}
    </div>
  );
};

export default Loader;