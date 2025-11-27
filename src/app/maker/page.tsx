import Maker from "@/components/maker/Maker";
import Navbar from "@/components/maker/Navbar";
import { DesignProvider } from "@/context/DesignStateContext";

export default function Page() {
  return (
    <DesignProvider>
      <div className="flex flex-col h-screen">
        {/* <Navbar /> */}
        {/* <div className="flex-1 flex overflow-hidden"> */}
          <Maker />
        {/* </div> */}
      </div>
    </DesignProvider>
  );
}
