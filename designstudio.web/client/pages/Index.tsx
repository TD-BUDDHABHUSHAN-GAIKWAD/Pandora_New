import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  FileText,
  Building2,
  Users,
  ArrowUpRight,
  Edit2,
  Check,
  Trash2,
  Clock,
  User,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

// Filter-based mock statistics data
const statsData = {
  Policies: {
    week: { primary: 4, secondary: 1 },
    month: { primary: 15, secondary: 10 },
    year: { primary: 120, secondary: 45 },
    all: { primary: 340, secondary: 120 },
  },
  Claims: {
    week: { primary: 3, secondary: 2 },
    month: { primary: 15, secondary: 10 },
    year: { primary: 135, secondary: 38 },
    all: { primary: 480, secondary: 72 },
  },
  Hospitals: {
    week: { primary: 1, secondary: 0 },
    month: { primary: 15, secondary: 10 },
    year: { primary: 84, secondary: 12 },
    all: { primary: 220, secondary: 18 },
  },
  Members: {
    week: { primary: 6, secondary: 1 },
    month: { primary: 15, secondary: 10 },
    year: { primary: 290, secondary: 40 },
    all: { primary: 1450, secondary: 110 },
  },
};

interface MasterListItem {
  id: string;
  title: string;
  type: "Policy" | "Claim" | "Hospital" | "Member";
  dueDate: string;
  description: string;
  priority: "Critical" | "High" | "Medium" | "Low";
  assignee: string;
}

const initialTasks: MasterListItem[] = [
  {
    id: "1",
    title: "Group Mediclaim Renewal - Acme Corp",
    type: "Policy",
    dueDate: "2026-07-12",
    description: "Review Acme Corp's claim history and propose renewal premium with custom package options.",
    priority: "High",
    assignee: "Vivek",
  },
  {
    id: "2",
    title: "Claim #CLM-3021 Review",
    type: "Claim",
    dueDate: "2026-07-14",
    description: "Verify pre-authorization documents and hospital billing records for CLM-3021 approval.",
    priority: "High",
    assignee: "Vivek",
  },
  {
    id: "3",
    title: "Sunrise Hospital Empanelment",
    type: "Hospital",
    dueDate: "2026-07-18",
    description: "Inspect site credentials, rate agreements, and infrastructure records of Sunrise Hospital.",
    priority: "Medium",
    assignee: "Alok Kumar",
  },
  {
    id: "4",
    title: "Individual Health Policy - R. Mehta",
    type: "Policy",
    dueDate: "2026-07-20",
    description: "Process KYC paperwork, medical tests, and finalize underwriting details for R. Mehta.",
    priority: "Medium",
    assignee: "Neha Singh",
  },
  {
    id: "5",
    title: "Member KYC Verification - S. Rao",
    type: "Member",
    dueDate: "2026-07-22",
    description: "Re-verify Aadhaar card database records and address proofs matching the submission profile.",
    priority: "Low",
    assignee: "Vivek",
  },
  {
    id: "6",
    title: "Claim #CLM-3045 Documentation",
    type: "Claim",
    dueDate: "2026-07-25",
    description: "Follow up with client regarding missing discharge summaries and medical bills for CLM-3045.",
    priority: "Medium",
    assignee: "Rahul Sen",
  },
];

const typeBadgeStyles: Record<MasterListItem["type"], string> = {
  Policy: "bg-primary/10 text-primary border-primary/20",
  Claim: "bg-accent/10 text-accent border-accent/20",
  Hospital: "bg-warning/10 text-warning border-warning/20",
  Member: "bg-success/10 text-success border-success/20",
};

const priorityBadgeStyles = {
  Critical: "bg-red-500/10 text-red-600 border-red-500/20",
  High: "bg-destructive/10 text-destructive border-destructive/20",
  Medium: "bg-warning/10 text-warning border-warning/20",
  Low: "bg-info/10 text-info border-info/20",
};

export default function Index() {
  // Widget filters state
  const [policyPeriod, setPolicyPeriod] = useState<"week" | "month" | "year" | "all">("month");
  const [claimsPeriod, setClaimsPeriod] = useState<"week" | "month" | "year" | "all">("month");
  const [hospitalsPeriod, setHospitalsPeriod] = useState<"week" | "month" | "year" | "all">("month");
  const [membersPeriod, setMembersPeriod] = useState<"week" | "month" | "year" | "all">("month");

  // Tasks state
  const [tasks, setTasks] = useState<MasterListItem[]>(initialTasks);

  // Resolved operations state
  const [resolvedCount, setResolvedCount] = useState(4);
  const [totalOperations, setTotalOperations] = useState(36);

  const handleResolveTask = (id: string, title: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setResolvedCount((prev) => prev + 1);
    toast.success(`Task "${title}" marked as resolved!`);
  };

  const visibleTasks = tasks.slice(0, 5);
  const criticalCount = visibleTasks.filter((t) => t.priority === "Critical").length;
  const highCount = visibleTasks.filter((t) => t.priority === "High").length;
  const mediumCount = visibleTasks.filter((t) => t.priority === "Medium").length;
  const lowCount = visibleTasks.filter((t) => t.priority === "Low").length;

  const totalVisible = visibleTasks.length || 1;
  const criticalPct = Math.round((criticalCount / totalVisible) * 100);
  const highPct = Math.round((highCount / totalVisible) * 100);
  const mediumPct = Math.round((mediumCount / totalVisible) * 100);
  const lowPct = Math.round((lowCount / totalVisible) * 100);

  const completionPct = Math.round((resolvedCount / totalOperations) * 100);

  // Modal Dialog states
  const [viewTask, setViewTask] = useState<MasterListItem | null>(null);
  const [editTask, setEditTask] = useState<MasterListItem | null>(null);
  const [updateTask, setUpdateTask] = useState<MasterListItem | null>(null); // For fast priority/due date status update

  // Form states for Editing
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editType, setEditType] = useState<MasterListItem["type"]>("Policy");
  const [editPriority, setEditPriority] = useState<MasterListItem["priority"]>("Medium");
  const [editDueDate, setEditDueDate] = useState("");
  const [editAssignee, setEditAssignee] = useState("");

  const handleOpenEdit = (task: MasterListItem) => {
    setEditTask(task);
    setEditTitle(task.title);
    setEditDesc(task.description);
    setEditType(task.type);
    setEditPriority(task.priority);
    setEditDueDate(task.dueDate);
    setEditAssignee(task.assignee);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTask) return;

    setTasks(
      tasks.map((t) =>
        t.id === editTask.id
          ? {
              ...t,
              title: editTitle,
              description: editDesc,
              type: editType,
              priority: editPriority,
              dueDate: editDueDate,
              assignee: editAssignee,
            }
          : t
      )
    );

    toast.success("Task updated successfully!");
    setEditTask(null);
  };

  const handleOpenUpdate = (task: MasterListItem) => {
    setUpdateTask(task);
    setEditPriority(task.priority);
    setEditDueDate(task.dueDate);
  };

  const handleSaveUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updateTask) return;

    setTasks(
      tasks.map((t) =>
        t.id === updateTask.id
          ? {
              ...t,
              priority: editPriority,
              dueDate: editDueDate,
            }
          : t
      )
    );

    toast.success("Task schedule & status updated!");
    setUpdateTask(null);
  };

  const handleDeleteTask = (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete task "${title}"?`)) {
      setTasks(tasks.filter((t) => t.id !== id));
      toast.success("Task deleted successfully");
    }
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:gap-8">
      {/* Dashboard Welcome Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Welcome back, Vivek. Here's what's happening across your book of business.
          </p>
        </div>
      </div>

      {/* Stats Widgets Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
        {/* Policies Widget */}
        <Card className="h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg relative overflow-hidden flex flex-col justify-between">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            {/* Filter Dropdown */}
            <Select
              value={policyPeriod}
              onValueChange={(val) => setPolicyPeriod(val as any)}
            >
              <SelectTrigger className="w-[100px] h-8 text-[11px] rounded-lg border-muted bg-card">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Week</SelectItem>
                <SelectItem value="month">Month</SelectItem>
                <SelectItem value="year">Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground">Policies</h3>
              <Link to="/policies">
                <ArrowUpRight className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
            </div>
            <dl className="mt-3 flex items-center gap-5">
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">Active</dt>
                <dd className="text-2xl font-extrabold text-foreground">
                  {statsData.Policies[policyPeriod].primary}
                </dd>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">Expired</dt>
                <dd className="text-2xl font-extrabold text-foreground">
                  {statsData.Policies[policyPeriod].secondary}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        {/* Claims Widget */}
        <Card className="h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg relative overflow-hidden flex flex-col justify-between">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <FileText className="h-5 w-5" />
            </div>
            {/* Filter Dropdown */}
            <Select
              value={claimsPeriod}
              onValueChange={(val) => setClaimsPeriod(val as any)}
            >
              <SelectTrigger className="w-[100px] h-8 text-[11px] rounded-lg border-muted bg-card">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Week</SelectItem>
                <SelectItem value="month">Month</SelectItem>
                <SelectItem value="year">Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground">Claims</h3>
              <Link to="/claims">
                <ArrowUpRight className="h-4 w-4 text-muted-foreground hover:text-accent transition-colors" />
              </Link>
            </div>
            <dl className="mt-3 flex items-center gap-5">
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">Approved</dt>
                <dd className="text-2xl font-extrabold text-foreground">
                  {statsData.Claims[claimsPeriod].primary}
                </dd>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">Pending</dt>
                <dd className="text-2xl font-extrabold text-foreground">
                  {statsData.Claims[claimsPeriod].secondary}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        {/* Hospitals Widget */}
        <Card className="h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg relative overflow-hidden flex flex-col justify-between">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-warning/10 text-warning">
              <Building2 className="h-5 w-5" />
            </div>
            {/* Filter Dropdown */}
            <Select
              value={hospitalsPeriod}
              onValueChange={(val) => setHospitalsPeriod(val as any)}
            >
              <SelectTrigger className="w-[100px] h-8 text-[11px] rounded-lg border-muted bg-card">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Week</SelectItem>
                <SelectItem value="month">Month</SelectItem>
                <SelectItem value="year">Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground">Hospitals</h3>
              <Link to="/hospitals">
                <ArrowUpRight className="h-4 w-4 text-muted-foreground hover:text-warning transition-colors" />
              </Link>
            </div>
            <dl className="mt-3 flex items-center gap-5">
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">Empanelled</dt>
                <dd className="text-2xl font-extrabold text-foreground">
                  {statsData.Hospitals[hospitalsPeriod].primary}
                </dd>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">Inactive</dt>
                <dd className="text-2xl font-extrabold text-foreground">
                  {statsData.Hospitals[hospitalsPeriod].secondary}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        {/* Members Widget */}
        <Card className="h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg relative overflow-hidden flex flex-col justify-between">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-success/10 text-success">
              <Users className="h-5 w-5" />
            </div>
            {/* Filter Dropdown */}
            <Select
              value={membersPeriod}
              onValueChange={(val) => setMembersPeriod(val as any)}
            >
              <SelectTrigger className="w-[100px] h-8 text-[11px] rounded-lg border-muted bg-card">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Week</SelectItem>
                <SelectItem value="month">Month</SelectItem>
                <SelectItem value="year">Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground">Members</h3>
              <Link to="/members">
                <ArrowUpRight className="h-4 w-4 text-muted-foreground hover:text-success transition-colors" />
              </Link>
            </div>
            <dl className="mt-3 flex items-center gap-5">
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">Enrolled</dt>
                <dd className="text-2xl font-extrabold text-foreground">
                  {statsData.Members[membersPeriod].primary}
                </dd>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">Inactive</dt>
                <dd className="text-2xl font-extrabold text-foreground">
                  {statsData.Members[membersPeriod].secondary}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      {/* Grid container for Tasks and Analytics */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Shrunken Upcoming Tasks Table */}
        <Card className="overflow-hidden shadow-sm lg:col-span-2 flex flex-col justify-between">
          <div>
            <CardHeader className="flex flex-row items-center justify-between border-b border-border bg-muted/40 py-4">
              <div>
                <h2 className="text-lg font-bold text-foreground">Upcoming Tasks</h2>
                <p className="text-sm text-muted-foreground">Policies, claims and approvals that need attention</p>
              </div>
              <Link
                to="/workqueues"
                className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors hover:underline flex items-center gap-1 shrink-0"
              >
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto w-full">
                <Table className="min-w-[650px] w-full table-fixed">
                  <TableHeader>
                    <TableRow className="bg-muted/40 hover:bg-muted/40 border-b">
                      <TableHead className="w-[70px] pl-4 py-3 font-bold text-xs uppercase text-foreground">Sr. No.</TableHead>
                      <TableHead className="w-[280px] py-3 font-bold text-xs uppercase text-foreground">Title</TableHead>
                      <TableHead className="w-[100px] py-3 font-bold text-xs uppercase text-foreground">Type</TableHead>
                      <TableHead className="w-[120px] py-3 font-bold text-xs uppercase text-foreground">Due Date</TableHead>
                      <TableHead className="w-[140px] text-right pr-4 py-3 font-bold text-xs uppercase text-foreground">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {visibleTasks.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                          No upcoming tasks left!
                        </TableCell>
                      </TableRow>
                    ) : (
                      visibleTasks.map((item, index) => (
                        <TableRow key={item.id} className="hover:bg-muted/20 transition-colors">
                          <TableCell className="pl-4 py-3 font-medium text-muted-foreground align-middle">
                            {String(index + 1).padStart(2, "0")}
                          </TableCell>
                          <TableCell className="py-3 font-medium text-foreground align-middle truncate">
                            <button
                              type="button"
                              onClick={() => setViewTask(item)}
                              className="text-left font-semibold text-primary hover:underline transition-all truncate max-w-full block"
                            >
                              {item.title}
                            </button>
                          </TableCell>
                          <TableCell className="py-3 align-middle">
                            <Badge variant="outline" className={cn("font-semibold", typeBadgeStyles[item.type])}>
                              {item.type}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-3 text-muted-foreground align-middle text-sm">
                            {new Date(item.dueDate).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </TableCell>
                          <TableCell className="pr-4 py-3 text-right align-middle">
                            <div className="flex justify-end gap-0.5">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-success hover:bg-success/10 hover:text-success"
                                onClick={() => handleResolveTask(item.id, item.title)}
                                title="Mark Resolved"
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-primary hover:bg-primary/10"
                                onClick={() => handleOpenEdit(item)}
                                title="Edit Task"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-warning hover:bg-warning/10"
                                onClick={() => handleOpenUpdate(item)}
                                title="Quick Update"
                              >
                                <Clock className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-destructive hover:bg-destructive/10"
                                onClick={() => handleDeleteTask(item.id, item.title)}
                                title="Delete Task"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </div>
        </Card>

        {/* Operational Analytics Widget (Image 2) */}
        <Card className="shadow-sm flex flex-col p-5 bg-card border border-border rounded-xl">
          <h2 className="text-lg font-bold text-foreground mb-4">Operational Analytics</h2>
          
          {/* Card 1: Completion Target Rate */}
          <div className="flex items-center gap-4 p-4 mb-5 bg-muted/20 border border-border/50 rounded-xl">
            {/* Circular Progress Bar SVG */}
            <div className="relative h-14 w-14 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                {/* Track circle */}
                <circle
                  cx="28"
                  cy="28"
                  r="23"
                  className="stroke-muted-foreground/15 fill-none"
                  strokeWidth="5"
                />
                {/* Active circle - completionPct */}
                <circle
                  cx="28"
                  cy="28"
                  r="23"
                  className="stroke-success fill-none"
                  strokeWidth="5"
                  strokeDasharray={2 * Math.PI * 23}
                  strokeDashoffset={2 * Math.PI * 23 * (1 - completionPct / 100)}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-xs font-extrabold text-foreground">{completionPct}%</span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-sm font-bold text-foreground">Completion Target Rate</span>
              <span className="text-[11px] text-muted-foreground mt-0.5 leading-tight">
                {resolvedCount} of {totalOperations} operations resolved this period.
              </span>
            </div>
          </div>

          <div className="h-px bg-border my-2" />

          {/* Task Priority Distribution Section */}
          <div className="mt-2">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">
              Task Priority Distribution
            </h3>
            
            <div className="space-y-4">
              {/* Critical */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                  <span className="text-destructive font-bold">Critical</span>
                  <span className="text-foreground font-extrabold">{criticalCount}</span>
                </div>
                <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                  <div className="bg-destructive h-full rounded-full transition-all duration-300" style={{ width: `${criticalPct}%` }} />
                </div>
              </div>

              {/* High */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                  <span className="text-warning font-bold">High</span>
                  <span className="text-foreground font-extrabold">{highCount}</span>
                </div>
                <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                  <div className="bg-warning h-full rounded-full transition-all duration-300" style={{ width: `${highPct}%` }} />
                </div>
              </div>

              {/* Medium */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                  <span className="text-primary font-bold">Medium</span>
                  <span className="text-foreground font-extrabold">{mediumCount}</span>
                </div>
                <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full rounded-full transition-all duration-300" style={{ width: `${mediumPct}%` }} />
                </div>
              </div>

              {/* Low */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
                  <span className="text-muted-foreground font-bold">Low</span>
                  <span className="text-foreground font-extrabold">{lowCount}</span>
                </div>
                <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                  <div className="bg-slate-500 h-full rounded-full transition-all duration-300" style={{ width: `${lowPct}%` }} />
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* VIEW DIALOG */}
      <Dialog open={!!viewTask} onOpenChange={(open) => !open && setViewTask(null)}>
        {viewTask && (
          <DialogContent className="rounded-2xl sm:max-w-[450px]">
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className={cn("font-bold", typeBadgeStyles[viewTask.type])}>
                  {viewTask.type}
                </Badge>
                <Badge
                  className={cn(
                    "font-bold",
                    viewTask.priority === "High"
                      ? "bg-destructive/20 text-destructive border-destructive/30"
                      : viewTask.priority === "Medium"
                      ? "bg-warning/20 text-warning border-warning/30"
                      : "bg-blue-500/20 text-blue-600 border-blue-500/30"
                  )}
                >
                  {viewTask.priority} Priority
                </Badge>
              </div>
              <DialogTitle className="text-lg font-bold text-foreground leading-snug">
                {viewTask.title}
              </DialogTitle>
              <DialogDescription className="sr-only">Task Details</DialogDescription>
            </DialogHeader>

            <div className="py-3 flex flex-col gap-4 border-t border-b border-border my-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Description</p>
                <p className="mt-1 text-sm text-foreground leading-relaxed">{viewTask.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                    <User className="h-3 w-3" /> Assignee
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">{viewTask.assignee}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" /> Due Date
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {new Date(viewTask.dueDate).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" onClick={() => setViewTask(null)} className="rounded-lg w-full">
                Close details
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      {/* EDIT DIALOG */}
      <Dialog open={!!editTask} onOpenChange={(open) => !open && setEditTask(null)}>
        {editTask && (
          <DialogContent className="rounded-2xl sm:max-w-[480px]">
            <form onSubmit={handleSaveEdit}>
              <DialogHeader>
                <DialogTitle className="text-lg font-bold">Edit Task Details</DialogTitle>
                <DialogDescription>
                  Modify the full metadata of this checklist item.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="editTitle" className="text-right font-semibold">
                    Title
                  </Label>
                  <Input
                    id="editTitle"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="col-span-3 rounded-lg"
                    required
                  />
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="editDesc" className="text-right font-semibold">
                    Description
                  </Label>
                  <Input
                    id="editDesc"
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className="col-span-3 rounded-lg"
                    required
                  />
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="editType" className="text-right font-semibold">
                    Type
                  </Label>
                  <div className="col-span-3">
                    <Select
                      value={editType}
                      onValueChange={(val) => setEditType(val as MasterListItem["type"])}
                    >
                      <SelectTrigger className="rounded-lg">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Policy">Policy</SelectItem>
                        <SelectItem value="Claim">Claim</SelectItem>
                        <SelectItem value="Hospital">Hospital</SelectItem>
                        <SelectItem value="Member">Member</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="editPriority" className="text-right font-semibold">
                    Priority
                  </Label>
                  <div className="col-span-3">
                    <Select
                      value={editPriority}
                      onValueChange={(val) => setEditPriority(val as MasterListItem["priority"])}
                    >
                      <SelectTrigger className="rounded-lg">
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Critical">Critical</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="editDueDate" className="text-right font-semibold">
                    Due Date
                  </Label>
                  <Input
                    id="editDueDate"
                    type="date"
                    value={editDueDate}
                    onChange={(e) => setEditDueDate(e.target.value)}
                    className="col-span-3 rounded-lg"
                    required
                  />
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="editAssignee" className="text-right font-semibold">
                    Assignee
                  </Label>
                  <Input
                    id="editAssignee"
                    value={editAssignee}
                    onChange={(e) => setEditAssignee(e.target.value)}
                    className="col-span-3 rounded-lg"
                    required
                  />
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditTask(null)}
                  className="rounded-lg"
                >
                  Cancel
                </Button>
                <Button type="submit" className="rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground">
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        )}
      </Dialog>

      {/* QUICK UPDATE STATUS/DATE DIALOG */}
      <Dialog open={!!updateTask} onOpenChange={(open) => !open && setUpdateTask(null)}>
        {updateTask && (
          <DialogContent className="rounded-2xl sm:max-w-[400px]">
            <form onSubmit={handleSaveUpdate}>
              <DialogHeader>
                <DialogTitle className="text-lg font-bold">Quick Update Task</DialogTitle>
                <DialogDescription>
                  Modify scheduling and urgency parameters quickly.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="updatePriority" className="text-right font-semibold">
                    Priority
                  </Label>
                  <div className="col-span-3">
                    <Select
                      value={editPriority}
                      onValueChange={(val) => setEditPriority(val as MasterListItem["priority"])}
                    >
                      <SelectTrigger className="rounded-lg">
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Critical">Critical</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="updateDueDate" className="text-right font-semibold">
                    Due Date
                  </Label>
                  <Input
                    id="updateDueDate"
                    type="date"
                    value={editDueDate}
                    onChange={(e) => setEditDueDate(e.target.value)}
                    className="col-span-3 rounded-lg"
                    required
                  />
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setUpdateTask(null)}
                  className="rounded-lg"
                >
                  Cancel
                </Button>
                <Button type="submit" className="rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground">
                  Update Settings
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
