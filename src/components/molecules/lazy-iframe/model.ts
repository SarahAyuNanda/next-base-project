import { ComponentProps } from "react";

export interface Props extends ComponentProps<"div"> {
  id: string;
  src: string;
  title: string;
  width?: string;
  height?: string;
}
