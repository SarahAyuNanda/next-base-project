import { SlugContainer } from "@/components/containers";
import { withLayout } from "@/components/hoc";
import { LAYOUT } from "@/types/next";

const SlugPage = () => {
  return <SlugContainer />;
};

export default withLayout(SlugPage, LAYOUT.PROTECTED);
