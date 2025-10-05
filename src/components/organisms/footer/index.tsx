"use client";

import { Separator } from "@/components/ui/separator";

export const Footer = () => {
  return (
    <footer className="container mx-auto w-full p-6 transition-all duration-150 ease-in-out">
      <div className="from-brand-primary to-brand-primary-dark flex w-full flex-col items-center justify-center gap-6 rounded-xl bg-gradient-to-br p-6 text-white shadow-md">
        <div className="flex w-full flex-col items-center gap-2">
          <h6 className="text-base font-semibold lg:text-lg">SINIKTALA LAN</h6>
          <p className="text-center text-sm leading-relaxed font-normal lg:text-justify lg:text-base lg:font-medium">
            SINIKTALA LAN
          </p>
        </div>

        <Separator />

        <div className="w-full text-center text-sm font-normal lg:font-medium">
          &copy; {new Date().getFullYear()} SINIKTALA LAN
        </div>
      </div>
    </footer>
  );
};
