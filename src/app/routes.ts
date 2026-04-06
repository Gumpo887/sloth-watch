import { createHashRouter } from "react-router";
import Root from "./Root";
import LandingPage from "./pages/LandingPage";
import MapView from "./pages/MapView";
import ReportForm from "./pages/ReportForm";
import Dashboard from "./pages/Dashboard";
import AdminPanel from "./pages/AdminPanel";

export const router = createHashRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: "map", Component: MapView },
      { path: "report", Component: ReportForm },
      { path: "dashboard", Component: Dashboard },
      { path: "admin", Component: AdminPanel }
    ]
  }
]);
