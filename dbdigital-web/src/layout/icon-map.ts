"use client";

import type { ComponentType } from "react";
import {
  BarChart3,
  Briefcase,
  Calendar,
  FileText,
  Home,
  LayoutDashboard,
  LogOut,
  Mail,
  Settings,
  Shield,
  SteeringWheel,
  LifeBuoy,
  UserRound,
  Users,
} from "lucide-react";
import type { NavigationIconName } from "@/types/layout";

export const iconMap: Record<NavigationIconName, ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  home: Home,
  analytics: BarChart3,
  calendar: Calendar,
  documents: FileText,
  messages: Mail,
  team: Users,
  security: Shield,
  users: Users,
  settings: Settings,
  support: LifeBuoy,
  briefcase: Briefcase,
  steering: SteeringWheel,
  client: UserRound,
  logout: LogOut,
};
