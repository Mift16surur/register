"use client";

import React, {useState} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";
import {
  Users,
  FileText,
  Layers,
  ChevronDown,
  Settings,
} from "lucide-react";


export default function AppSidebar() {
  const pathname = usePathname();
  const [openRegister, setOpenRegister] = useState(true);
  const [openMasterData, setOpenMasterData] = useState(true);

  return (
    <Sidebar
      collapsible="icon"
      className="dark:bg-black border-r border-slate-200 dark:border-gray-800"
    >
      <SidebarHeader className="p-4 mb-2">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
            <Layers className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-slate-900 dark:text-white text-base font-bold leading-none tracking-tight">
              Superapps
            </h1>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith("/hris")}
                  className="w-full px-3 py-2 rounded-lg"
                >
                  <Link
                    href="/hris"
                    className="flex items-center gap-2.5 w-full"
                  >
                    <Users className="w-5 h-5 shrink-0" />
                    <span className="font-semibold">HRIS</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <button
                  onClick={() => setOpenRegister(!openRegister)}
                  className="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-5 h-5" />
                    <span className="font-semibold">Register</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openRegister ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </SidebarMenuItem>
              {/* SUBMENU */}
              {openRegister && (
                <div className="ml-6 space-y-1">
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname.startsWith("/register/igd")}
                    >
                      <Link href="/register/igd">- Register IGD</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname.startsWith("/register/ibs")}
                    >
                      <Link href="/register/ibs">- Register IBS</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname.startsWith("/register/ranap")}
                    >
                      <Link href="/register/ranap">- Register Ranap</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </div>
              )}
              <SidebarMenuItem>
                <button
                  onClick={() => setOpenMasterData(!openMasterData)}
                  className="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <div className="flex items-center gap-2.5">
                    <Settings className="w-5 h-5" />
                    <span className="font-semibold">Master Data</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openMasterData ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </SidebarMenuItem>
              {openMasterData && (
                <div className="ml-6 space-y-1">
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname.startsWith("/master/")}
                    >
                      <Link href="/master/rujukan">- Master Rujukan</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname.startsWith("/master/pasien")}
                    >
                      <Link href="/master/pasien">- Master Pasien</Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </div>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
