"use client";

export const LazyIframeSkeleton = () => {
  return (
    <div className="inset-0 z-10 flex h-full w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-lg bg-gray-200 py-6">
      <img
        src={"/images/logo.webp"}
        alt="loading"
        width={60}
        height={60}
        loading="eager"
        fetchPriority="high"
        className="animate-infinite animate-bounce drop-shadow-md"
      />
      <p className="text-brand-text text-xl font-semibold">Loading...</p>
    </div>
  );
};
