import { NavLink, Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/nav";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card";
import {
  Database,
  Workflow,
  ClipboardList,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  FileText,
  Users,
  Building2,
  PlusCircle,
  Eye,
  Pencil,
  Trash2,
  HeartPulse,
  Sun,
  Moon,
} from "lucide-react";
import { useState } from "react";

const designStudioItems = [
  { label: "Business Entities", href: "/design-studio/entities", icon: Database, desc: "Manage schema models & business entities" },
  { label: "Workflows", href: "/design-studio/workflows", icon: Workflow, desc: "Configure approval & policy flows" },
  { label: "Masterlists", href: "/design-studio/masterlists", icon: ClipboardList, desc: "Manage lookup items & constants" },
];

const workspaceItems = [
  { label: "Policies", href: "/policies", icon: ShieldCheck, desc: "View active & expired policies" },
  { label: "Proposals", href: "/workspace/proposals", icon: FileText, desc: "Review policy proposals" },
  { label: "Claims", href: "/claims", icon: FileText, desc: "Track & process member claims" },
  { label: "Members", href: "/members", icon: Users, desc: "View enrolled members registry" },
  { label: "Network Hospitals", href: "/hospitals", icon: Building2, desc: "Empanelled network hospitals" },
  { label: "Network Practitioners", href: "/workspace/practitioners", icon: HeartPulse, desc: "Registered medical providers" },
  { label: "Workflows", href: "/workspace/workflows", icon: Workflow, desc: "Configure action workflows" },
  { label: "Masterlists", href: "/workspace/masterlists", icon: ClipboardList, desc: "View shared masterlists" },
];

const masterlistsItems = [
  { label: "View Masterlist", href: "/masterlists/view", icon: Eye, desc: "Browse dictionary tables" },
  { label: "Edit Masterlists", href: "/masterlists/edit", icon: Pencil, desc: "Modify constant lists" },
  { label: "Create Masterlists", href: "/masterlists/create", icon: PlusCircle, desc: "Add new lookup list template" },
  { label: "Delete Masterlists", href: "/masterlists/delete", icon: Trash2, desc: "Remove master list specifications" },
];

export function SidebarNav({
  onNavigate,
  collapsed = false,
}: {
  onNavigate?: () => void;
  collapsed?: boolean;
}) {
  const [mobileExpandStudio, setMobileExpandStudio] = useState(false);
  const [mobileExpandWorkspace, setMobileExpandWorkspace] = useState(false);
  const [mobileExpandMasterlists, setMobileExpandMasterlists] = useState(false);
  const isMobile = !!onNavigate;

  return (
    <nav className="flex flex-col gap-1.5 p-3">
      {navItems.map((item) => {
        // ------------------ DESIGN STUDIO DROPDOWN ------------------
        if (item.label === "Design Studio") {
          if (isMobile) {
            return (
              <div key={item.href} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setMobileExpandStudio(!mobileExpandStudio)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {mobileExpandStudio ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
                {mobileExpandStudio && (
                  <div className="ml-6 mt-1 flex flex-col gap-1 border-l border-sidebar-border pl-4 animate-in fade-in slide-in-from-left-2 duration-200">
                    {designStudioItems.map((sub) => (
                      <NavLink
                        key={sub.href}
                        to={sub.href}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                          cn(
                            "flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
                            isActive
                              ? "bg-sidebar-primary/20 text-sidebar-primary"
                              : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                          )
                        }
                      >
                        <sub.icon className="h-4 w-4 shrink-0" />
                        <span>{sub.label}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <HoverCard key={item.href} openDelay={100} closeDelay={100}>
              <HoverCardTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors group text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-left",
                    collapsed ? "justify-center px-2" : ""
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!collapsed && (
                    <ChevronRight className="h-4 w-4 opacity-50 group-hover:translate-x-0.5 transition-transform shrink-0 ml-auto" />
                  )}
                </button>
              </HoverCardTrigger>
              <HoverCardContent
                side="right"
                align="start"
                sideOffset={10}
                className="w-64 border border-border bg-card p-2 shadow-xl rounded-xl z-50 animate-in fade-in slide-in-from-left-1 duration-150"
              >
                <div className="mb-1.5 px-3 py-1 border-b border-border">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Design Studio Options</p>
                </div>
                <div className="flex flex-col gap-0.5">
                  {designStudioItems.map((sub) => (
                    <Link
                      key={sub.href}
                      to={sub.href}
                      className="flex items-start gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-muted"
                    >
                      <div className="mt-0.5 rounded bg-primary/10 p-1 text-primary">
                        <sub.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-foreground">{sub.label}</div>
                        <div className="text-[10px] text-muted-foreground leading-tight">{sub.desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </HoverCardContent>
            </HoverCard>
          );
        }

        // ------------------ WORKSPACE DROPDOWN ------------------
        if (item.label === "Workspace") {
          if (isMobile) {
            return (
              <div key={item.href} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setMobileExpandWorkspace(!mobileExpandWorkspace)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {mobileExpandWorkspace ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
                {mobileExpandWorkspace && (
                  <div className="ml-6 mt-1 flex flex-col gap-1 border-l border-sidebar-border pl-4 animate-in fade-in slide-in-from-left-2 duration-200">
                    {workspaceItems.map((sub) => (
                      <NavLink
                        key={sub.href}
                        to={sub.href}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                          cn(
                            "flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
                            isActive
                              ? "bg-sidebar-primary/20 text-sidebar-primary"
                              : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                          )
                        }
                      >
                        <sub.icon className="h-4 w-4 shrink-0" />
                        <span>{sub.label}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <HoverCard key={item.href} openDelay={100} closeDelay={100}>
              <HoverCardTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors group text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-left",
                    collapsed ? "justify-center px-2" : ""
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!collapsed && (
                    <ChevronRight className="h-4 w-4 opacity-50 group-hover:translate-x-0.5 transition-transform shrink-0 ml-auto" />
                  )}
                </button>
              </HoverCardTrigger>
              <HoverCardContent
                side="right"
                align="start"
                sideOffset={10}
                className="w-64 border border-border bg-card p-2 shadow-xl rounded-xl z-50 max-h-[70vh] overflow-y-auto animate-in fade-in slide-in-from-left-1 duration-150"
              >
                <div className="mb-1.5 px-3 py-1 border-b border-border">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Workspace Channels</p>
                </div>
                <div className="flex flex-col gap-0.5">
                  {workspaceItems.map((sub) => (
                    <Link
                      key={sub.href}
                      to={sub.href}
                      className="flex items-start gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-muted"
                    >
                      <div className="mt-0.5 rounded bg-primary/10 p-1 text-primary shrink-0">
                        <sub.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-foreground">{sub.label}</div>
                        <div className="text-[10px] text-muted-foreground leading-tight">{sub.desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </HoverCardContent>
            </HoverCard>
          );
        }

        // ------------------ MASTERLISTS DROPDOWN ------------------
        if (item.label === "Masterlists" && item.href !== "/design-studio/masterlists" && item.href !== "/workspace/masterlists") {
          if (isMobile) {
            return (
              <div key={item.href} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setMobileExpandMasterlists(!mobileExpandMasterlists)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {mobileExpandMasterlists ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
                {mobileExpandMasterlists && (
                  <div className="ml-6 mt-1 flex flex-col gap-1 border-l border-sidebar-border pl-4 animate-in fade-in slide-in-from-left-2 duration-200">
                    {masterlistsItems.map((sub) => (
                      <NavLink
                        key={sub.href}
                        to={sub.href}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                          cn(
                            "flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
                            isActive
                              ? "bg-sidebar-primary/20 text-sidebar-primary"
                              : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                          )
                        }
                      >
                        <sub.icon className="h-4 w-4 shrink-0" />
                        <span>{sub.label}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <HoverCard key={item.href} openDelay={100} closeDelay={100}>
              <HoverCardTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors group text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-left",
                    collapsed ? "justify-center px-2" : ""
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!collapsed && (
                    <ChevronRight className="h-4 w-4 opacity-50 group-hover:translate-x-0.5 transition-transform shrink-0 ml-auto" />
                  )}
                </button>
              </HoverCardTrigger>
              <HoverCardContent
                side="right"
                align="start"
                sideOffset={10}
                className="w-64 border border-border bg-card p-2 shadow-xl rounded-xl z-50 animate-in fade-in slide-in-from-left-1 duration-150"
              >
                <div className="mb-1.5 px-3 py-1 border-b border-border">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Masterlist Actions</p>
                </div>
                <div className="flex flex-col gap-0.5">
                  {masterlistsItems.map((sub) => (
                    <Link
                      key={sub.href}
                      to={sub.href}
                      className="flex items-start gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-muted"
                    >
                      <div className="mt-0.5 rounded bg-primary/10 p-1 text-primary shrink-0">
                        <sub.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-foreground">{sub.label}</div>
                        <div className="text-[10px] text-muted-foreground leading-tight">{sub.desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </HoverCardContent>
            </HoverCard>
          );
        }

        // Regular link fallthrough (Workqueue, Settings, etc.)
        return (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === "/"}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                collapsed ? "justify-center px-2" : ""
              )
            }
          >
            <item.icon className="h-5 w-5 shrink-0" />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        );
      })}
    </nav>
  );
}

export function Sidebar({
  collapsed = false,
  onToggle,
}: {
  collapsed?: boolean;
  onToggle?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const actualCollapsed = collapsed && !isHovered;

  return (
    <aside
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "hidden shrink-0 border-r border-sidebar-border bg-sidebar lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-4rem)] transition-all duration-300 z-30",
        actualCollapsed ? "lg:w-20" : "lg:w-64"
      )}
    >
      <div className="flex flex-col h-full justify-between">
        <div className="flex-1 overflow-y-auto">
          {onToggle && (
            <div className={cn("p-3 border-b border-sidebar-border flex", actualCollapsed ? "justify-center" : "justify-end")}>
              <button
                onClick={onToggle}
                type="button"
                className="flex items-center justify-center rounded-xl p-2.5 text-sm font-semibold transition-colors text-sidebar-foreground/85 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground w-10 h-10"
                title={actualCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
              >
                {actualCollapsed ? (
                  <ChevronRight className="h-4.5 w-4.5 shrink-0 text-white" />
                ) : (
                  <ChevronLeft className="h-4.5 w-4.5 shrink-0 text-white" />
                )}
              </button>
            </div>
          )}
          <SidebarNav collapsed={actualCollapsed} />
        </div>
      </div>
    </aside>
  );
}
