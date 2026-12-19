const LoadingSpinner = ({ label = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-16 text-neutral-300">
    <div className="relative flex h-16 w-16 items-center justify-center">
      <div className="absolute inset-0 rounded-full border-4 border-[#242424]" />
      <div className="absolute inset-0 animate-orbit-spin rounded-full border-4 border-transparent border-t-[#FF5A00] border-r-[#FFB347]" />
      <div className="h-5 w-5 animate-pulse rounded-full bg-gradient-to-br from-[#FF5A00] to-[#FFB347] shadow-[0_0_20px_#FF5A00]" />
    </div>
    <p className="mt-4 text-sm font-semibold tracking-wide text-neutral-200">{label}</p>
  </div>
);

export default LoadingSpinner;
