import {
  LayoutDashboard,
  Palette,
  Briefcase,
  ListTodo,
  ClipboardList,
  Settings as SettingsIcon,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Design Studio", href: "/design-studio", icon: Palette },
  { label: "Workspace", href: "/workspace", icon: Briefcase },
  { label: "Workqueue", href: "/workqueues", icon: ListTodo },
  { label: "Masterlists", href: "/masterlists", icon: ClipboardList },
  { label: "Settings", href: "/settings", icon: SettingsIcon },
];
