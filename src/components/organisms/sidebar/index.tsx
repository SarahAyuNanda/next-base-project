"use client";

import { SideNavigation } from "@/components/organisms";
import {
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  Sidebar as SidebarUI,
} from "@/components/ui/sidebar";

export const Sidebar = () => {
  return (
    <>
      <SidebarUI side="left" className="!sidebar">
        <SidebarHeader className="flex flex-row items-center gap-2 p-4">
          <img src="/images/logo.webp" alt="logo" width={45} height={45} />
          <h1 className="text-brand-text text-center text-sm font-semibold">
            SINIKTALA LAN
          </h1>
        </SidebarHeader>
        <SideNavigation />
        <SidebarFooter>
          <p className="text-brand-text text-center text-sm">
            2025 &copy; SINIKTALA LAN
          </p>
        </SidebarFooter>
        <SidebarRail />
      </SidebarUI>
    </>
  );
};
