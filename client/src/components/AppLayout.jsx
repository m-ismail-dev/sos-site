import { Outlet } from "react-router";
import Nav from "./Nav";

export default function AppLayout() {
  return (
    <main className="grid grid-rows-[1fr_8rem] max-w-3xl min-h-screen mx-auto px-2 bg-slate-200">
      <Outlet />
      <Nav />
    </main>
  );
}
