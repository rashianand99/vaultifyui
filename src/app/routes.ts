import { createBrowserRouter } from "react-router";
import SovereignEntry from "./screens/SovereignEntry";
import PersonaPicker from "./screens/PersonaPicker";
import SmartScanPermission from "./screens/SmartScanPermission";
import FinancialDNA from "./screens/FinancialDNA";
import GlobalLedger from "./screens/GlobalLedger";
import StockMarket from "./screens/StockMarket";
import AssetSwap from "./screens/AssetSwap";
import SarathiAI from "./screens/SarathiAI";
import DebtWaterfall from "./screens/DebtWaterfall";
import Dhairya from "./screens/Dhairya";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SovereignEntry,
  },
  {
    path: "/persona",
    Component: PersonaPicker,
  },
  {
    path: "/smart-scan",
    Component: SmartScanPermission,
  },
  {
    path: "/financial-dna",
    Component: FinancialDNA,
  },
  {
    path: "/dashboard",
    Component: GlobalLedger,
  },
  {
    path: "/stocks",
    Component: StockMarket,
  },
  {
    path: "/asset-swap",
    Component: AssetSwap,
  },
  {
    path: "/sarathi",
    Component: SarathiAI,
  },
  {
    path: "/debt",
    Component: DebtWaterfall,
  },
  {
    path: "/confirm",
    Component: Dhairya,
  },
]);
