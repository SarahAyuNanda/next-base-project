import { ProtectedLayout, PublicLayout } from "@/components/templates";
import { LAYOUT, NextPageWithLayout } from "@/types/next";
import { ComponentType, ReactElement } from "react";

export const withLayout = <P extends object>(
  Component: ComponentType<P>,
  layout: LAYOUT
): NextPageWithLayout<P> => {
  const PageComponent = (props: P) => {
    const getLayout = (page: ReactElement) => {
      switch (layout) {
        case LAYOUT.PROTECTED:
          return <ProtectedLayout>{page}</ProtectedLayout>;
        case LAYOUT.PUBLIC:
        default:
          return <PublicLayout>{page}</PublicLayout>;
      }
    };

    return getLayout(<Component {...props} />);
  };

  return PageComponent as NextPageWithLayout<P>;
};
