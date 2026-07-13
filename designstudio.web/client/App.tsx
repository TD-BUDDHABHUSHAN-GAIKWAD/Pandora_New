import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  Palette,
  ShieldCheck,
  FileText,
  Building2,
  Package,
  Briefcase,
  Users,
  User,
  Settings,
  ListTodo,
  HeartPulse,
  PlusCircle,
  Eye,
  Pencil,
  Trash2,
  Database,
  Workflow,
  ClipboardList,
} from "lucide-react";

import { AppLayout } from "./components/layout/AppLayout";
import Index from "./pages/Index";
import Policies from "./pages/Policies";
import PlaceholderPage from "./pages/PlaceholderPage";
import Entities from "./pages/Entities";
import WorkQueues from "./pages/WorkQueues";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Index />} />
            <Route
              path="/design-studio"
              element={
                <PlaceholderPage
                  title="Design Studio"
                  icon={Palette}
                  description="Design and configure policy documents, templates and branding here."
                />
              }
            />
            <Route path="/design-studio/entities" element={<Entities />} />
            <Route
              path="/design-studio/workflows"
              element={
                <PlaceholderPage
                  title="Workflows"
                  icon={Workflow}
                  description="Configure flowcharts, approvals, transitions, and automated triggers for claims & policies."
                />
              }
            />
            <Route
              path="/design-studio/masterlists"
              element={
                <PlaceholderPage
                  title="MasterLists"
                  icon={ClipboardList}
                  description="Manage dictionary tables, dropdown option items, constant lists, and global parameter options."
                />
              }
            />
            <Route path="/policies" element={<Policies />} />
            <Route
              path="/claims"
              element={
                <PlaceholderPage
                  title="Claims"
                  icon={FileText}
                  description="Track and process claims submitted by members here."
                />
              }
            />
            <Route
              path="/hospitals"
              element={
                <PlaceholderPage
                  title="Hospitals"
                  icon={Building2}
                  description="Manage your network of empanelled hospitals here."
                />
              }
            />
            <Route
              path="/products"
              element={
                <PlaceholderPage
                  title="Products"
                  icon={Package}
                  description="Configure the insurance products your team offers here."
                />
              }
            />
            <Route
              path="/workspace"
              element={
                <PlaceholderPage
                  title="Work Space"
                  icon={Briefcase}
                  description="Your team's shared workspace and tasks will live here."
                />
              }
            />
            <Route path="/workqueues" element={<WorkQueues />} />
            <Route path="/workqueues/my-tasks" element={<WorkQueues initialTab="my-tasks" />} />
            <Route path="/workqueues/team-tasks" element={<WorkQueues initialTab="team-tasks" />} />
            <Route path="/workqueues/priority-tasks" element={<WorkQueues initialTab="priority-tasks" />} />
            <Route path="/workqueues/attention-tasks" element={<WorkQueues initialTab="attention-tasks" />} />
            <Route
              path="/members"
              element={
                <PlaceholderPage
                  title="Members"
                  icon={Users}
                  description="View and manage enrolled members here."
                />
              }
            />
            <Route
              path="/profile"
              element={
                <PlaceholderPage
                  title="Profile"
                  icon={User}
                  description="Your personal profile details will appear here."
                />
              }
            />
            <Route
              path="/settings"
              element={
                <PlaceholderPage
                  title="Settings"
                  icon={Settings}
                  description="Account and application settings will appear here."
                />
              }
            />
            {/* New Workspace and Masterlists sub-routes */}
            <Route
              path="/workspace/proposals"
              element={
                <PlaceholderPage
                  title="Proposals"
                  icon={FileText}
                  description="Review submitted policy proposals and packages here."
                />
              }
            />
            <Route
              path="/workspace/practitioners"
              element={
                <PlaceholderPage
                  title="Network Practitioners"
                  icon={HeartPulse}
                  description="Manage registered medical practitioners and network doctors here."
                />
              }
            />
            <Route
              path="/workspace/workflows"
              element={
                <PlaceholderPage
                  title="Workspace Workflows"
                  icon={Workflow}
                  description="Manage operational approval workflows and transitions here."
                />
              }
            />
            <Route
              path="/workspace/masterlists"
              element={
                <PlaceholderPage
                  title="Workspace Masterlists"
                  icon={ClipboardList}
                  description="Browse shared constants list, category codes, and lookup data here."
                />
              }
            />
            <Route
              path="/masterlists/view"
              element={
                <PlaceholderPage
                  title="View Masterlist"
                  icon={Eye}
                  description="Browse dictionary tables, constant values, and active lookup options."
                />
              }
            />
            <Route
              path="/masterlists/edit"
              element={
                <PlaceholderPage
                  title="Edit Masterlists"
                  icon={Pencil}
                  description="Modify dictionary entries, constant configurations, and option properties."
                />
              }
            />
            <Route
              path="/masterlists/create"
              element={
                <PlaceholderPage
                  title="Create Masterlists"
                  icon={PlusCircle}
                  description="Define new lookup keys, constant types, or option templates here."
                />
              }
            />
            <Route
              path="/masterlists/delete"
              element={
                <PlaceholderPage
                  title="Delete Masterlists"
                  icon={Trash2}
                  description="Remove custom lookup definitions, expired constants, or templates."
                />
              }
            />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
