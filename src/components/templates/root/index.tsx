"use client";

import { ErrorBoundaryPage } from "@/components/templates";
import { QueryClientProvider } from "@/lib/providers";
import { cn } from "@/lib/utils";
import { ProgressProvider } from "@bprogress/next/app";
import { ChevronUp } from "lucide-react";
import { ReactNode } from "react";
import ScrollToTop from "react-scroll-to-top";
import { Toaster } from "sonner";

export const RootTemplate = ({ children }: { children: ReactNode }) => {
  return (
    <ErrorBoundaryPage>
      <QueryClientProvider>
        <ProgressProvider
          height="5px"
          color="var(--brand-secondary)"
          options={{
            showSpinner: false,
          }}
          shallowRouting
        >
          {children}
          <Toaster richColors position="top-center" expand={false} />
          <ScrollToTop
            smooth
            component={
              <ChevronUp className="group-hover:animate-wiggle-more !size-6 md:!size-8" />
            }
            className={cn(
              "group !h-fit !w-fit !rounded-full !p-3 !text-white !shadow-md !transition-all !duration-150 !ease-in-out hover:!shadow-lg",
              {
                "lg:!from-brand-primary lg:!to-brand-primary-dark lg:hover:!from-brand-primary-dark lg:hover:!to-brand-primary lg:!bg-gradient-to-br lg:hover:!bg-gradient-to-br": true,
                "!bg-brand-text hover:!bg-black": true,
              }
            )}
          />
        </ProgressProvider>
      </QueryClientProvider>
    </ErrorBoundaryPage>
  );
};
