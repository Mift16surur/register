import React from "react";
import Sidebar from "../templates/Sidebar";
import { SidebarProvider } from "../ui/sidebar";
import Header from "../templates/Header";

const SuperappsLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-hidden bg-white dark:bg-black">
        <Sidebar />
        <main className="flex-1 flex flex-col min-w-0 bg-slate-50 dark:bg-black overflow-hidden">
          <Header />
          <div className="flex-1 p-8 overflow-y-auto w-full">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default SuperappsLayout;
