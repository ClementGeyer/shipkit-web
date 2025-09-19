import Hero2 from "@/components/landingpage/Hero2";
import Maker from "@/components/Maker";
import { DesignProvider } from "@/context/DesignStateContext";

export default function Page() {
  return (
    // <DesignProvider>
    //   <Maker />
    // </DesignProvider>
    <div>
      <Hero2 />
    </div>
  );
}
