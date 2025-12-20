import { Outlet } from "react-router-dom";
import SiteShell from "../shared/layout/SiteShell";

export default function App() {
  return (
    <SiteShell>
      <Outlet />
    </SiteShell>
  );
}
