"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";
import { Users, FileText, Layers } from "lucide-react";

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="dark:bg-black border-r border-slate-200 dark:border-gray-800">
      <SidebarHeader className="p-4 mb-2">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
            <Layers className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-slate-900 dark:text-white text-base font-bold leading-none tracking-tight">Superapps</h1>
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
                  <Link href="/hris" className="flex items-center gap-2.5 w-full">
                    <Users className="w-5 h-5 shrink-0" />
                    <span className="font-semibold">HRIS</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith("/register")}
                  className="w-full px-3 py-2 rounded-lg"
                >
                  <Link href="/register" className="flex items-center gap-2.5 w-full">
                    <FileText className="w-5 h-5 shrink-0" />
                    <span className="font-semibold">Register</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
