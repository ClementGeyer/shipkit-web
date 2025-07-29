import Maker from "@/components/Maker";
import { DesignProvider } from "@/context/DesignStateContext";

export default function Page() {
  return (
    <DesignProvider>
      <Maker />
    </DesignProvider>
  );
}
