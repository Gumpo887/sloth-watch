import { Outlet } from "react-router";
import { Navbar } from "./components/Navbar";
import { Toaster } from "sonner";

export default function Root() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Outlet />
      <Toaster position="top-center" richColors />
    </div>
  );
}
