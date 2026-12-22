import Navbar from "./Navbar";
import { Outlet } from "react-router";

function RootLayout() {
  return (
    <div>
      <Navbar />
      <div className="mx-10">
        <Outlet />
      </div>
    </div>
  );
}

export default RootLayout;
