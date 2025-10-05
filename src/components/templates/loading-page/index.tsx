"use client";

export const LoadingPage = () => {
  return (
    <section className="flex h-dvh w-full items-center justify-center">
      <img
        src={"/images/logo.webp"}
        alt="loading"
        width={100}
        height={100}
        loading="eager"
        fetchPriority="high"
        className="animate-infinite animate-bounce drop-shadow-md"
      />
    </section>
  );
};
