import { HomeContainer } from "@/components/containers";
import { withLayout } from "@/components/hoc";
import { LAYOUT } from "@/types/next";

const HomePage = () => <HomeContainer />;

export default withLayout(HomePage, LAYOUT.PUBLIC);
