import { NextPage } from "next";
import { ReactElement, ReactNode } from "react";

export enum LAYOUT {
  PUBLIC = "public",
  PROTECTED = "protected",
}

export type NextPageWithLayout<P = object, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
};
