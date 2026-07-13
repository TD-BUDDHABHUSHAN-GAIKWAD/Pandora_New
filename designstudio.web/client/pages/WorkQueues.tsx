import { useState, useEffect, useMemo } from "react";
import {
  ClipboardList,
  Users2,
  Layers,
  AlertTriangle,
  CheckCircle,
  Clock,
  UserCheck,
  Search,
  ChevronRight,
  Filter,
  Eye,
  Check,
  RefreshCw,
  Plus,
  ArrowLeft,
  Pencil,
  Trash2,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface TaskItem {
  id: string; // TSK-XXXXXX format
  dbGuid?: string; // Optional reference to database Guid
  taskName: string;
  description: string;
  assignedTo: string;
  assignedBy: string;
  priority: "High" | "Medium" | "Low";
  status: "Pending" | "In Progress" | "Completed";
  dueDate: string;
  remarks: string;
  createdAt: string;
  updatedAt: string;
  reference: string;
}

const initialTasks: TaskItem[] = [
  {
    id: "TSK-1001",
    taskName: "Verify Policyholder KYC - John Doe",
    description: "Verify government ID and address proof details uploaded by member John Doe.",
    assignedTo: "You",
    assignedBy: "System Automated Agent",
    priority: "Medium",
    status: "Pending",
    dueDate: "2026-07-10",
    remarks: "ID scans looks clear. Needs review of bank statements.",
    createdAt: "2026-07-07, 10:15 AM",
    updatedAt: "2026-07-07, 10:15 AM",
    reference: "POL-992388",
  },
  {
    id: "TSK-1002",
    taskName: "Underwrite Premium Loading - Policy #POL-8832",
    description: "Evaluate health disclosures and compute appropriate premium loading factor.",
    assignedTo: "You",
    assignedBy: "Alice Smith",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-07-09",
    remarks: "Applicant declared history of mild asthma. Adjust premiums by +10%.",
    createdAt: "2026-07-06, 09:30 AM",
    updatedAt: "2026-07-08, 11:22 AM",
    reference: "POL-883200",
  },
  {
    id: "TSK-1003",
    taskName: "Review High Value Claim #CLM-2210 - Emma Watson",
    description: "High value claim ($15,000) for surgery requires manager approval and auditor review.",
    assignedTo: "Team Backlog",
    assignedBy: "Claims Dispatch Agent",
    priority: "High",
    status: "Pending",
    dueDate: "2026-07-09",
    remarks: "Requires cross-checking against inpatient surgery benefits limits table.",
    createdAt: "2026-07-08, 08:00 AM",
    updatedAt: "2026-07-08, 08:00 AM",
    reference: "CLM-221054",
  },
  {
    id: "TSK-1004",
    taskName: "Assess Hospital Empanelment Request - City Clinic",
    description: "Audit clinic facilities, licensing certificates, and doctor registries.",
    assignedTo: "Team Backlog",
    assignedBy: "Bob Jones",
    priority: "Medium",
    status: "Pending",
    dueDate: "2026-07-12",
    remarks: "Site audit scheduled for Friday morning.",
    createdAt: "2026-07-05, 02:45 PM",
    updatedAt: "2026-07-05, 02:45 PM",
    reference: "PROV-88210",
  },
  {
    id: "TSK-1005",
    taskName: "Audit Quarterly Claims Payouts",
    description: "Conduct random sampling audit of claims disbursed in Q2 2026.",
    assignedTo: "Team Backlog",
    assignedBy: "Carol White",
    priority: "Low",
    status: "In Progress",
    dueDate: "2026-07-15",
    remarks: "Batch 1 verification is completed. Batch 2 in progress.",
    createdAt: "2026-07-01, 11:00 AM",
    updatedAt: "2026-07-07, 04:10 PM",
    reference: "AUD-2026-Q2",
  },
  {
    id: "TSK-1006",
    taskName: "Verify Coverage Eligibility - Claim #CLM-9099",
    description: "Verify if preexisting condition exclusion applies to the active hospitalization claim.",
    assignedTo: "You",
    assignedBy: "Claims Dispatch Agent",
    priority: "Medium",
    status: "Pending",
    dueDate: "2026-07-11",
    remarks: "Waiting for historical medical reports from panel doctor.",
    createdAt: "2026-07-08, 08:15 AM",
    updatedAt: "2026-07-08, 08:15 AM",
    reference: "CLM-909931",
  },
  {
    id: "TSK-1007",
    taskName: "Approve Premium Waiver Request - Policy #POL-1011",
    description: "Review financial hardship waiver application submitted by policyholder.",
    assignedTo: "You",
    assignedBy: "Alice Smith",
    priority: "High",
    status: "Pending",
    dueDate: "2026-07-08",
    remarks: "Pending tax disclosure verification.",
    createdAt: "2026-07-07, 03:00 PM",
    updatedAt: "2026-07-07, 03:00 PM",
    reference: "POL-101124",
  },
  {
    id: "TSK-1008",
    taskName: "Investigate Suspicious Billing - Claim #CLM-5443",
    description: "Flagged by ML engine for duplicate diagnostic billing entries from diagnostic lab.",
    assignedTo: "Team Backlog",
    assignedBy: "Fraud Prevention Engine",
    priority: "High",
    status: "Pending",
    dueDate: "2026-07-10",
    remarks: "Double-billing suspected for radiology imaging report.",
    createdAt: "2026-07-08, 07:45 AM",
    updatedAt: "2026-07-08, 07:45 AM",
    reference: "CLM-544388",
  },
  {
    id: "TSK-1009",
    taskName: "Schedule Hospital Inspection - Wellness Care",
    description: "Bi-annual network quality check inspection of Wellness Care facility.",
    assignedTo: "You",
    assignedBy: "Bob Jones",
    priority: "Low",
    status: "Completed",
    dueDate: "2026-07-14",
    remarks: "Inspection completed on 2026-07-07. Quality compliance met.",
    createdAt: "2026-07-03, 10:00 AM",
    updatedAt: "2026-07-07, 05:00 PM",
    reference: "PROV-11922",
  },
  {
    id: "TSK-1010",
    taskName: "Resolve Escalated Complaint - Policyholder Vivek",
    description: "Vivek has escalated a delay in claim settlement. Resolve SLA breach and communicate.",
    assignedTo: "You",
    assignedBy: "Customer Care Director",
    priority: "High",
    status: "Pending",
    dueDate: "2026-07-09",
    remarks: "Priority escalation handling.",
    createdAt: "2026-07-08, 11:00 AM",
    updatedAt: "2026-07-08, 11:00 AM",
    reference: "POL-255245",
  },
];

const ASSIGNEES = ["You", "Team Backlog", "Alice Smith", "Bob Jones", "Carol White"];
const PRIORITIES = ["High", "Medium", "Low"];
const STATUSES = ["Pending", "In Progress", "Completed"];

export default function WorkQueues({
  initialTab = "my-tasks",
}: {
  initialTab?: "my-tasks" | "team-tasks" | "priority-tasks" | "attention-tasks";
}) {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch Tasks from Postgres Database on Component mount
  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load tasks");
        return res.json();
      })
      .then((data: any[]) => {
        const mapped = data.map((item) => {
          let descText = "";
          let byUser = "System";
          let remarksVal = "";
          let refVal = `REF-${Math.floor(100000 + Math.random() * 900000)}`;
          let created = new Date().toLocaleString();
          let updated = new Date().toLocaleString();
          let uiId = item.id; // Fallback to Guid

          // Parse metadata stored in Description column
          if (item.description) {
            try {
              const parsed = JSON.parse(item.description);
              descText = parsed.descriptionText || "";
              byUser = parsed.assignedBy || byUser;
              remarksVal = parsed.remarks || remarksVal;
              refVal = parsed.reference || refVal;
              created = parsed.createdAt || created;
              updated = parsed.updatedAt || updated;
              uiId = parsed.uiTaskId || uiId;
            } catch {
              // Fallback if description is plain text
              descText = item.description;
            }
          }

          return {
            id: uiId, // TSK-XXXX format or Guid
            dbGuid: item.id, // Keep a reference to the actual DB Guid
            taskName: item.title,
            description: descText,
            assignedTo: item.assignee,
            assignedBy: byUser,
            priority: item.priority as TaskItem["priority"],
            status: item.type as TaskItem["status"], // Maps DB "Type" to UI "status"
            dueDate: item.dueDate ? item.dueDate.split("T")[0] : "",
            remarks: remarksVal,
            createdAt: created,
            updatedAt: updated,
            reference: refVal,
          };
        });
        setTasks(mapped);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Could not fetch task records from the server.");
      })
      .finally(() => setLoading(false));
  }, []);

  const [activeQueue, setActiveQueue] = useState<
    "my-tasks" | "team-tasks" | "priority-tasks" | "attention-tasks"
  >(initialTab);

  useEffect(() => {
    setActiveQueue(initialTab);
  }, [initialTab]);

  // CRUD navigation viewMode: "list" | "create" | "edit" | "details"
  const [viewMode, setViewMode] = useState<"list" | "create" | "edit" | "details">("list");
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);

  // Filters and search states
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  // Reassignment dialog states
  const [reassignTask, setReassignTask] = useState<TaskItem | null>(null);
  const [newAssignee, setNewAssignee] = useState("");
  const [reassignReason, setReassignReason] = useState("");

  // Delete dialog state
  const [deleteTaskItem, setDeleteTaskItem] = useState<TaskItem | null>(null);

  // Form input states
  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("You");
  const [assignedBy, setAssignedBy] = useState("You");
  const [priority, setPriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [status, setStatus] = useState<"Pending" | "In Progress" | "Completed">("Pending");
  const [dueDate, setDueDate] = useState("");
  const [remarks, setRemarks] = useState("");
  const [reference, setReference] = useState("");

  const activeTask = useMemo(() => {
    return tasks.find((t) => t.id === activeTaskId) || null;
  }, [tasks, activeTaskId]);

  // Statistics calculation
  const stats = useMemo(() => {
    const active = tasks.filter((t) => t.status !== "Completed");
    return {
      myTasks: active.filter((t) => t.assignedTo === "You").length,
      teamTasks: active.filter((t) => t.assignedTo === "Team Backlog").length,
      priorityTasks: active.filter((t) => t.priority === "High").length,
      attentionTasks: active.filter((t) => t.priority === "High" && t.assignedTo === "You").length,
    };
  }, [tasks]);

  // List mapping based on active queue select channel
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Queue membership filter
      let matchesQueue = false;
      if (activeQueue === "my-tasks") {
        matchesQueue = task.assignedTo === "You";
      } else if (activeQueue === "team-tasks") {
        matchesQueue = task.assignedTo === "Team Backlog";
      } else if (activeQueue === "priority-tasks") {
        matchesQueue = task.priority === "High";
      } else if (activeQueue === "attention-tasks") {
        matchesQueue = task.priority === "High" && task.assignedTo === "You";
      }

      // Search filters
      const matchesSearch =
        task.taskName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Dropdown filters
      const matchesPriority = priorityFilter === "All" || task.priority === priorityFilter;
      const matchesStatus = statusFilter === "All" || task.status === statusFilter;

      return matchesQueue && matchesSearch && matchesPriority && matchesStatus;
    });
  }, [tasks, activeQueue, searchQuery, priorityFilter, statusFilter]);

  // Initialize form fields for create/edit
  const handleStartCreate = () => {
    setTaskName("");
    setDescription("");
    setAssignedTo("You");
    setAssignedBy("You");
    setPriority("Medium");
    setStatus("Pending");
    setDueDate(new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]);
    setRemarks("");
    setReference(`REF-${Math.floor(100000 + Math.random() * 900000)}`);
    setViewMode("create");
  };

  const handleStartEdit = (task: TaskItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setTaskName(task.taskName);
    setDescription(task.description);
    setAssignedTo(task.assignedTo);
    setAssignedBy(task.assignedBy);
    setPriority(task.priority);
    setStatus(task.status);
    setDueDate(task.dueDate);
    setRemarks(task.remarks);
    setReference(task.reference);
    setActiveTaskId(task.id);
    setViewMode("edit");
  };

  const handleStartDetails = (task: TaskItem) => {
    setActiveTaskId(task.id);
    setViewMode("details");
  };

  // Submit Handler for Task Form (Create & Edit)
  // Submit Handler for Task Form (Create & Edit)
  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) {
      toast.error("Task Name is required");
      return;
    }
    if (!dueDate) {
      toast.error("Due Date is required");
      return;
    }

    const timestamp = new Date().toLocaleString();
    const uiTaskId = viewMode === "create" ? `TSK-${Math.floor(1000 + Math.random() * 9000)}` : (activeTask?.id || "");

    // Package frontend-specific metadata to store in Description column
    const metadata = {
      descriptionText: description.trim(),
      assignedBy,
      remarks: remarks.trim(),
      reference,
      createdAt: viewMode === "create" ? timestamp : activeTask?.createdAt,
      updatedAt: timestamp,
      uiTaskId
    };

    const backendPayload = {
      title: taskName.trim(),
      type: status, // Store status in "type" column
      dueDate: new Date(dueDate).toISOString(),
      priority,
      assignee: assignedTo,
      description: JSON.stringify(metadata)
    };

    try {
      if (viewMode === "create") {
        const res = await fetch("/api/tasks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(backendPayload)
        });
        if (!res.ok) throw new Error("Insert failed");
        const created = await res.json();

        const newTask: TaskItem = {
          id: uiTaskId,
          dbGuid: created.id,
          taskName: taskName.trim(),
          description: description.trim(),
          assignedTo,
          assignedBy,
          priority,
          status,
          dueDate,
          remarks: remarks.trim(),
          createdAt: timestamp,
          updatedAt: timestamp,
          reference,
        };

        setTasks((prev) => [newTask, ...prev]);
        toast.success(`Task ${newTask.id} registered in database!`);
      } else if (viewMode === "edit" && activeTask) {
        const dbGuid = (activeTask as any).dbGuid || activeTask.id;
        const res = await fetch(`/api/tasks/${dbGuid}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(backendPayload)
        });
        if (!res.ok) throw new Error("Update failed");

        setTasks((prev) =>
          prev.map((t) =>
            t.id === activeTask.id
              ? {
                  ...t,
                  taskName: taskName.trim(),
                  description: description.trim(),
                  assignedTo,
                  assignedBy,
                  priority,
                  status,
                  dueDate,
                  remarks: remarks.trim(),
                  updatedAt: timestamp,
                  reference,
                }
              : t
          )
        );
        toast.success(`Task ${activeTask.id} updated in database!`);
      }
      setViewMode("list");
      setActiveTaskId(null);
    } catch (err) {
      console.error(err);
      toast.error("Failed to save task to backend database.");
    }
  };

  // Delete Action Confirm
  // Delete Action Confirm
  const handleDeleteConfirm = async () => {
    if (!deleteTaskItem) return;
    const dbGuid = (deleteTaskItem as any).dbGuid || deleteTaskItem.id;

    try {
      const res = await fetch(`/api/tasks/${dbGuid}`, {
        method: "DELETE"
      });
      if (!res.ok) throw new Error("Delete failed");

      setTasks((prev) => prev.filter((t) => t.id !== deleteTaskItem.id));
      toast.error(`Task ${deleteTaskItem.id} deleted from database.`);
      setDeleteTaskItem(null);
      if (viewMode === "details" && activeTaskId === deleteTaskItem.id) {
        setViewMode("list");
        setActiveTaskId(null);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete task from database.");
    }
  };

  // Reassignment Form Submission
  const handleReassignSubmit = async () => {
    if (!reassignTask) return;
    if (!newAssignee) {
      toast.error("Please choose a new assignee.");
      return;
    }
    if (!reassignReason.trim()) {
      toast.error("Please provide a reassignment reason.");
      return;
    }

    const timestamp = new Date().toLocaleString();
    const updatedRemarks = `${
      reassignTask.remarks ? reassignTask.remarks + "\n" : ""
    }[${timestamp}] Reassigned to ${newAssignee} by You. Reason: ${reassignReason.trim()}`;

    // Package metadata
    const metadata = {
      descriptionText: reassignTask.description,
      assignedBy: reassignTask.assignedBy,
      remarks: updatedRemarks,
      reference: reassignTask.reference,
      createdAt: reassignTask.createdAt,
      updatedAt: timestamp,
      uiTaskId: reassignTask.id
    };

    const backendPayload = {
      title: reassignTask.taskName,
      type: reassignTask.status, // type column stores status
      dueDate: new Date(reassignTask.dueDate).toISOString(),
      priority: reassignTask.priority,
      assignee: newAssignee,
      description: JSON.stringify(metadata)
    };

    const dbGuid = (reassignTask as any).dbGuid || reassignTask.id;

    try {
      const res = await fetch(`/api/tasks/${dbGuid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(backendPayload)
      });
      if (!res.ok) throw new Error("Reassignment failed");

      setTasks((prev) =>
        prev.map((t) =>
          t.id === reassignTask.id
            ? {
                ...t,
                assignedTo: newAssignee,
                remarks: updatedRemarks,
                updatedAt: timestamp,
              }
            : t
        )
      );

      toast.success(`Task ${reassignTask.id} ownership transferred to ${newAssignee}.`);
      setReassignTask(null);
      setNewAssignee("");
      setReassignReason("");
    } catch (err) {
      console.error(err);
      toast.error("Failed to reassign task on backend database.");
    }
  };

  // Claim helper button inside table rows
  const handleClaim = async (task: TaskItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const timestamp = new Date().toLocaleString();

    // Package metadata
    const metadata = {
      descriptionText: task.description,
      assignedBy: task.assignedBy,
      remarks: task.remarks,
      reference: task.reference,
      createdAt: task.createdAt,
      updatedAt: timestamp,
      uiTaskId: task.id
    };

    const backendPayload = {
      title: task.taskName,
      type: task.status, // type column stores status
      dueDate: new Date(task.dueDate).toISOString(),
      priority: task.priority,
      assignee: "You",
      description: JSON.stringify(metadata)
    };

    const dbGuid = (task as any).dbGuid || task.id;

    try {
      const res = await fetch(`/api/tasks/${dbGuid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(backendPayload)
      });
      if (!res.ok) throw new Error("Claim failed");

      setTasks((prev) =>
        prev.map((t) =>
          t.id === task.id
            ? {
                ...t,
                assignedTo: "You",
                updatedAt: timestamp,
              }
            : t
        )
      );
      toast.success(`Claimed Task ${task.id}.`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to claim task in database.");
    }
  };

  const handleCompleteRow = async (task: TaskItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const timestamp = new Date().toLocaleString();

    // Package metadata
    const metadata = {
      descriptionText: task.description,
      assignedBy: task.assignedBy,
      remarks: task.remarks,
      reference: task.reference,
      createdAt: task.createdAt,
      updatedAt: timestamp,
      uiTaskId: task.id
    };

    const backendPayload = {
      title: task.taskName,
      type: "Completed", // type column stores status
      dueDate: new Date(task.dueDate).toISOString(),
      priority: task.priority,
      assignee: task.assignedTo,
      description: JSON.stringify(metadata)
    };

    const dbGuid = (task as any).dbGuid || task.id;

    try {
      const res = await fetch(`/api/tasks/${dbGuid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(backendPayload)
      });
      if (!res.ok) throw new Error("Completion failed");

      setTasks((prev) =>
        prev.map((t) =>
          t.id === task.id
            ? {
                ...t,
                status: "Completed",
                updatedAt: timestamp,
              }
            : t
        )
      );
      toast.success(`Task ${task.id} marked as Completed.`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to complete task in database.");
    }
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:gap-8 text-left">
      {/* -------------------- 1. TASKS MASTER LISTING VIEW -------------------- */}
      {viewMode === "list" && (
        <div className="flex flex-col gap-6 align-start animate-fade-in">
          {/* Header section */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl flex items-center gap-2">
                <ClipboardList className="h-7 w-7 text-primary" />
                Work Queues
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Monitor workloads, claim assignments, and SLA progress.
              </p>
            </div>

            <Button
              onClick={handleStartCreate}
              className="gap-2 self-start sm:self-auto bg-primary hover:bg-primary/95 text-primary-foreground font-bold shadow-md transition-all duration-200"
            >
              <Plus className="h-4 w-4" />
              Create Task
            </Button>
          </div>

          {/* Metrics summary widgets */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                  My Pending Tasks
                </CardTitle>
                <UserCheck className="h-4 w-4 text-emerald-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stats.myTasks}</div>
                <p className="text-[10px] text-muted-foreground mt-0.5">Assigned to you</p>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                  Team Backlog
                </CardTitle>
                <Users2 className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stats.teamTasks}</div>
                <p className="text-[10px] text-muted-foreground mt-0.5">Awaiting allocation</p>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                  Priority Queues
                </CardTitle>
                <Layers className="h-4 w-4 text-warning" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stats.priorityTasks}</div>
                <p className="text-[10px] text-muted-foreground mt-0.5">High priority SLA items</p>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                  Needs Attention
                </CardTitle>
                <AlertTriangle className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stats.attentionTasks}</div>
                <p className="text-[10px] text-muted-foreground mt-0.5">Escalated/Flagged files</p>
              </CardContent>
            </Card>
          </div>

          {/* Horizontal Tabs Bar */}
          <div className="border-b border-border flex gap-1.5 scrollbar-none overflow-x-auto w-full pt-1">
            <button
              onClick={() => setActiveQueue("my-tasks")}
              className={cn(
                "pb-3.5 px-4 font-bold text-sm transition-all border-b-2 hover:text-foreground text-left relative",
                activeQueue === "my-tasks"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground"
              )}
            >
              My Tasks
              <Badge className="ml-1.5 bg-muted text-muted-foreground font-semibold text-[10px] py-0 px-1 border-none shadow-none">
                {stats.myTasks}
              </Badge>
            </button>
            <button
              onClick={() => setActiveQueue("team-tasks")}
              className={cn(
                "pb-3.5 px-4 font-bold text-sm transition-all border-b-2 hover:text-foreground text-left relative",
                activeQueue === "team-tasks"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground"
              )}
            >
              Team Tasks
              <Badge className="ml-1.5 bg-muted text-muted-foreground font-semibold text-[10px] py-0 px-1 border-none shadow-none">
                {stats.teamTasks}
              </Badge>
            </button>
            <button
              onClick={() => setActiveQueue("priority-tasks")}
              className={cn(
                "pb-3.5 px-4 font-bold text-sm transition-all border-b-2 hover:text-foreground text-left relative",
                activeQueue === "priority-tasks"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground"
              )}
            >
              Priority Tasks
              <Badge className="ml-1.5 bg-muted text-muted-foreground font-semibold text-[10px] py-0 px-1 border-none shadow-none">
                {stats.priorityTasks}
              </Badge>
            </button>
            <button
              onClick={() => setActiveQueue("attention-tasks")}
              className={cn(
                "pb-3.5 px-4 font-bold text-sm transition-all border-b-2 hover:text-foreground text-left relative",
                activeQueue === "attention-tasks"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground"
              )}
            >
              Tasks Needing My Attention
              <Badge className="ml-1.5 bg-muted text-muted-foreground font-semibold text-[10px] py-0 px-1 border-none shadow-none">
                {stats.attentionTasks}
              </Badge>
            </button>
          </div>

          {/* Full-width Task Stream List */}
          <div className="flex flex-col gap-4 w-full">
              {/* Filter Row Controls */}
              <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search tasks by ID, name, reference code, description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 h-10 rounded-lg shadow-sm"
                  />
                </div>

                <div className="flex gap-2.5 items-center">
                  {/* Priority Filter */}
                  <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                    <SelectTrigger className="w-[125px] h-10 rounded-lg">
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Priority</SelectItem>
                      {PRIORITIES.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Status Filter */}
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[120px] h-10 rounded-lg">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Status</SelectItem>
                      {STATUSES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Reset */}
                  <Button
                    variant="outline"
                    className="h-10 text-xs font-semibold gap-1.5 rounded-lg border-border"
                    onClick={() => {
                      setSearchQuery("");
                      setPriorityFilter("All");
                      setStatusFilter("All");
                      toast.success("Queues refreshed.");
                    }}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {/* Data Table */}
              <Card className="shadow-sm overflow-hidden border">
                <CardContent className="p-0">
                  <div className="overflow-x-auto w-full">
                    <Table className="min-w-[850px] w-full table-fixed">
                      <TableHeader>
                        <TableRow className="hover:bg-transparent border-b">
                          <TableHead className="font-bold text-xs uppercase text-foreground w-[100px] pl-6 py-3">Task ID</TableHead>
                          <TableHead className="font-bold text-xs uppercase text-foreground w-[260px] py-3">Task Name</TableHead>
                          <TableHead className="font-bold text-xs uppercase text-foreground w-[110px] py-3">Assigned To</TableHead>
                          <TableHead className="font-bold text-xs uppercase text-foreground w-[90px] text-center py-3">Priority</TableHead>
                          <TableHead className="font-bold text-xs uppercase text-foreground w-[110px] text-center py-3">Status</TableHead>
                          <TableHead className="font-bold text-xs uppercase text-foreground w-[100px] text-center py-3">Due Date</TableHead>
                          <TableHead className="font-bold text-xs uppercase text-foreground w-[145px] text-right pr-6 py-3">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                    <TableBody>
                      {filteredTasks.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                            <ClipboardList className="h-10 w-10 text-muted-foreground/30 mx-auto mb-3" />
                            <h4 className="font-bold text-foreground">No tasks found</h4>
                            <p className="text-xs max-w-[320px] mx-auto mt-1 leading-tight">
                              No pending tasks match the search filter inside this workqueue stream.
                            </p>
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredTasks.map((task) => {
                          const isOverdue =
                            new Date(task.dueDate) < new Date() && task.status !== "Completed";

                          return (
                            <TableRow
                              key={task.id}
                              onClick={() => handleStartDetails(task)}
                              className="hover:bg-muted/5 group border-b cursor-pointer"
                            >
                              <TableCell className="align-middle pl-6 py-3.5 font-mono text-xs font-bold text-primary">
                                {task.id}
                              </TableCell>
                              <TableCell className="align-middle py-3.5">
                                <div className="flex flex-col gap-0.5 text-left">
                                  <span className="font-bold text-sm text-foreground leading-snug group-hover:text-primary transition-colors">
                                    {task.taskName}
                                  </span>
                                  <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                                    Ref: {task.reference}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell className="align-middle py-3.5 text-xs font-semibold text-foreground">
                                {task.assignedTo}
                              </TableCell>
                              <TableCell className="text-center align-middle py-3.5">
                                <Badge
                                  className={cn(
                                    "font-bold uppercase tracking-wider text-[9px] px-1.5 py-0.5 leading-none",
                                    task.priority === "High"
                                      ? "bg-rose-500/10 text-rose-600 border-rose-500/20"
                                      : task.priority === "Medium"
                                      ? "bg-amber-500/10 text-amber-600 border-amber-500/20"
                                      : "bg-slate-500/10 text-slate-600 border-slate-500/20"
                                  )}
                                >
                                  {task.priority}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-center align-middle py-3.5">
                                <Badge
                                  className={cn(
                                    "font-bold uppercase tracking-wider text-[9px] px-1.5 py-0.5 leading-none",
                                    task.status === "Completed"
                                      ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                                      : task.status === "In Progress"
                                      ? "bg-blue-500/10 text-blue-600 border-blue-500/20"
                                      : "bg-amber-500/10 text-amber-600 border-amber-500/20"
                                  )}
                                >
                                  {task.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-center align-middle py-3.5">
                                <span
                                  className={cn(
                                    "text-xs font-semibold",
                                    isOverdue ? "text-destructive font-bold" : "text-muted-foreground"
                                  )}
                                >
                                  {task.dueDate}
                                </span>
                              </TableCell>
                              <TableCell className="align-middle text-right pr-6 py-3.5">
                                <div
                                  className="flex items-center justify-end gap-1"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  {/* Inline Quick complete */}
                                  {task.status !== "Completed" && (
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      onClick={(e) => handleCompleteRow(task, e)}
                                      className="h-8 w-8 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 rounded-lg"
                                      title="Mark Completed"
                                    >
                                      <Check className="h-4 w-4" />
                                    </Button>
                                  )}

                                  {/* Claim option */}
                                  {task.assignedTo !== "You" && task.status !== "Completed" && (
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={(e) => handleClaim(task, e)}
                                      className="h-7 px-2 rounded-lg text-[10px] font-bold uppercase tracking-wider border-border bg-transparent text-foreground hover:bg-muted/40"
                                    >
                                      Claim
                                    </Button>
                                  )}

                                  {/* Reassign action icon */}
                                  {task.status !== "Completed" && (
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      onClick={() => setReassignTask(task)}
                                      className="h-8 w-8 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 rounded-lg"
                                      title="Reassign Task"
                                    >
                                      <RefreshCw className="h-3.5 w-3.5" />
                                    </Button>
                                  )}

                                  {/* Edit page trigger */}
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={(e) => handleStartEdit(task, e)}
                                    className="h-8 w-8 text-muted-foreground hover:text-foreground dark:text-neutral-300 dark:hover:text-foreground hover:bg-muted/60 dark:hover:bg-muted/30 rounded-lg"
                                    title="Edit Task Specs"
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </Button>

                                  {/* Delete option */}
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setDeleteTaskItem(task)}
                                    className="h-8 w-8 text-destructive hover:bg-destructive/10 dark:hover:bg-destructive/20 rounded-lg"
                                    title="Delete Task Specs"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* -------------------- 2. TASK FORM VIEW (CREATE & EDIT) -------------------- */}
      {(viewMode === "create" || viewMode === "edit") && (
        <div className="max-w-5xl mx-auto flex flex-col gap-6 animate-fade-in text-left">
          {/* Header Title */}
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-foreground">
                {viewMode === "create" ? "Register New Task Specification" : `Modify Task ${activeTaskId}`}
              </h1>
              <p className="text-xs text-muted-foreground mt-1">
                Establish task parameters, assignees, workflow priority, and audit remarks.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setViewMode("list");
                setActiveTaskId(null);
              }}
              className="rounded-lg h-9 px-3 gap-1"
            >
              <ArrowLeft className="h-4 w-4" />
              Cancel
            </Button>
          </div>

          <Card className="shadow-sm border border-border">
            <CardContent className="p-6">
              <form onSubmit={handleSaveForm} className="flex flex-col gap-5 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column: Text Inputs */}
                  <div className="flex flex-col gap-5">
                    {/* Task Name */}
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="taskName" className="font-bold text-xs">
                        Task Name
                      </Label>
                      <Input
                        id="taskName"
                        value={taskName}
                        onChange={(e) => setTaskName(e.target.value)}
                        placeholder="e.g. Verify KYC details or Approve Claim"
                        className="rounded-lg h-10"
                        required
                      />
                    </div>

                    {/* Task Description */}
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="taskDesc" className="font-bold text-xs">
                        Task Description
                      </Label>
                      <textarea
                        id="taskDesc"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Provide details instructions and context for this task..."
                        rows={3}
                        className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>

                    {/* Remarks */}
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="remarks" className="font-bold text-xs">
                        Work Remarks / Audit History Log
                      </Label>
                      <textarea
                        id="remarks"
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        placeholder="Record updates or process comments here..."
                        rows={3}
                        className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {/* Right Column: Selectors */}
                  <div className="flex flex-col gap-5 justify-start">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Assigned To */}
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="assignedTo" className="font-bold text-xs">
                          Assigned To
                        </Label>
                        <Select value={assignedTo} onValueChange={setAssignedTo}>
                          <SelectTrigger className="h-10 rounded-lg">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ASSIGNEES.map((name) => (
                              <SelectItem key={name} value={name}>
                                {name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Assigned By */}
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="assignedBy" className="font-bold text-xs">
                          Assigned By
                        </Label>
                        <Select value={assignedBy} onValueChange={setAssignedBy}>
                          <SelectTrigger className="h-10 rounded-lg">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ASSIGNEES.map((name) => (
                              <SelectItem key={name} value={name}>
                                {name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Priority */}
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="priority" className="font-bold text-xs">
                          Priority
                        </Label>
                        <Select
                          value={priority}
                          onValueChange={(val: any) => setPriority(val)}
                        >
                          <SelectTrigger className="h-10 rounded-lg">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {PRIORITIES.map((p) => (
                              <SelectItem key={p} value={p}>
                                {p}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Status */}
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="status" className="font-bold text-xs">
                          Status
                        </Label>
                        <Select
                          value={status}
                          onValueChange={(val: any) => setStatus(val)}
                        >
                          <SelectTrigger className="h-10 rounded-lg">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {STATUSES.map((s) => (
                              <SelectItem key={s} value={s}>
                                {s}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Due Date */}
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="dueDate" className="font-bold text-xs">
                          Due Date
                        </Label>
                        <Input
                          id="dueDate"
                          type="date"
                          value={dueDate}
                          onChange={(e) => setDueDate(e.target.value)}
                          className="h-10 rounded-lg"
                          required
                        />
                      </div>

                      {/* Reference Code */}
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="reference" className="font-bold text-xs">
                          Reference Code
                        </Label>
                        <Input
                          id="reference"
                          value={reference}
                          onChange={(e) => setReference(e.target.value)}
                          placeholder="e.g. POL-1299 or CLM-4421"
                          className="h-10 rounded-lg font-mono text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Buttons */}
                <div className="border-t pt-4 mt-2 flex justify-end gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setViewMode("list");
                      setActiveTaskId(null);
                    }}
                    className="rounded-lg h-10 px-5"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="rounded-lg bg-primary hover:bg-primary/95 text-primary-foreground font-bold shadow px-6 h-10"
                  >
                    Save Task Specifications
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* -------------------- 3. TASK DETAIL VIEW SCREEN -------------------- */}
      {viewMode === "details" && activeTask && (
        <div className="max-w-3xl mx-auto flex flex-col gap-6 animate-fade-in text-left">
          {/* Header Actions bar */}
          <div className="flex items-center justify-between border-b pb-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setViewMode("list");
                setActiveTaskId(null);
              }}
              className="rounded-lg h-9 px-3 gap-1"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to list
            </Button>

            <div className="flex gap-2">
              {activeTask.status !== "Completed" && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setReassignTask(activeTask)}
                  className="rounded-lg h-9 gap-1 font-semibold text-blue-600 hover:bg-blue-50 border-blue-200"
                >
                  <RefreshCw className="h-4 w-4" />
                  Reassign Task
                </Button>
              )}

              <Button
                variant="default"
                size="sm"
                onClick={() => setViewMode("edit")}
                className="rounded-lg h-9 gap-1 font-bold shadow"
              >
                <Pencil className="h-4 w-4" />
                Edit Task
              </Button>
            </div>
          </div>

          {/* Details Card Content */}
          <Card className="shadow-sm border border-border">
            <CardContent className="p-6">
              {/* Header Title info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 mb-5 text-left">
                <div className="flex flex-col gap-1 text-left">
                  <span className="font-mono text-xs font-bold text-primary tracking-wider uppercase">
                    Task ID: {activeTask.id}
                  </span>
                  <h2 className="text-xl font-extrabold text-foreground leading-snug">
                    {activeTask.taskName}
                  </h2>
                </div>

                <div className="flex gap-2 items-center">
                  <Badge
                    className={cn(
                      "font-bold uppercase tracking-wider text-[10px] px-2 py-0.5",
                      activeTask.priority === "High"
                        ? "bg-rose-500/10 text-rose-600 border-rose-500/20"
                        : "bg-amber-500/10 text-amber-600 border-amber-500/20"
                    )}
                  >
                    Priority: {activeTask.priority}
                  </Badge>

                  <Badge
                    className={cn(
                      "font-bold uppercase tracking-wider text-[10px] px-2 py-0.5",
                      activeTask.status === "Completed"
                        ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                        : "bg-blue-500/10 text-blue-600 border-blue-500/20"
                    )}
                  >
                    Status: {activeTask.status}
                  </Badge>
                </div>
              </div>

              {/* Data Grid values */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 border-b pb-5 mb-5 text-left">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Task Category / Type
                  </span>
                  <span className="text-sm font-semibold text-foreground mt-0.5">
                    {activeTask.taskName.split("-")[0].trim()}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Reference Code
                  </span>
                  <span className="text-sm font-mono font-bold text-foreground mt-0.5">
                    {activeTask.reference || "N/A"}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Assigned To
                  </span>
                  <span className="text-sm font-semibold text-foreground mt-0.5">
                    {activeTask.assignedTo}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Assigned By
                  </span>
                  <span className="text-sm font-semibold text-foreground mt-0.5">
                    {activeTask.assignedBy}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Due Date Limit
                  </span>
                  <span className="text-sm font-semibold text-foreground mt-0.5">
                    {activeTask.dueDate}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    History Timeline Updates
                  </span>
                  <span className="text-xs text-muted-foreground mt-0.5">
                    Created: {activeTask.createdAt} | Updated: {activeTask.updatedAt}
                  </span>
                </div>
              </div>

              {/* Description box */}
              <div className="flex flex-col gap-2 mb-5 text-left">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  Workflow Instructions & Description
                </span>
                <div className="p-4 rounded-xl border bg-muted/20 font-normal text-sm leading-relaxed text-foreground/80">
                  {activeTask.description || "No description instructions recorded."}
                </div>
              </div>

              {/* Remarks logs */}
              <div className="flex flex-col gap-2 text-left">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  Audit Remarks & Handover Logs
                </span>
                <pre className="p-4 rounded-xl border bg-muted/30 font-sans text-xs whitespace-pre-wrap leading-relaxed text-foreground/70 italic">
                  {activeTask.remarks || "No remarks or handover comments registered."}
                </pre>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* -------------------- 4. COMMON WORKFLOW DIALOGS -------------------- */}

      {/* REASSIGN TASK DIALOG */}
      {reassignTask && (
        <Dialog open={!!reassignTask} onOpenChange={(open) => !open && setReassignTask(null)}>
          <DialogContent className="rounded-2xl sm:max-w-[440px]">
            <div className="text-left">
              <DialogHeader className="text-left">
                <DialogTitle className="text-lg font-bold flex items-center gap-1.5">
                  <RefreshCw className="h-5 w-5 text-primary" />
                  Reassign Task
                </DialogTitle>
                <DialogDescription>
                  Choose a new owner from the user registry and log the transfer justification reason.
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col gap-4 py-4 text-left">
                <div className="bg-muted/40 p-2.5 rounded-lg border font-mono text-xs">
                  <p className="font-bold text-muted-foreground">Task: {reassignTask.taskName}</p>
                  <p className="text-foreground mt-0.5">ID: {reassignTask.id} | Assignee: {reassignTask.assignedTo}</p>
                </div>

                {/* New Assignee Select dropdown */}
                <div className="flex flex-col gap-1.5 align-start text-left">
                  <Label htmlFor="newAssignee" className="font-bold text-xs">
                    New Assignee
                  </Label>
                  <Select value={newAssignee} onValueChange={setNewAssignee}>
                    <SelectTrigger className="h-10 rounded-lg">
                      <SelectValue placeholder="Select new assignee..." />
                    </SelectTrigger>
                    <SelectContent>
                      {ASSIGNEES.filter((name) => name !== reassignTask.assignedTo).map((name) => (
                        <SelectItem key={name} value={name}>
                          {name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Justification remarks textarea */}
                <div className="flex flex-col gap-1.5 align-start text-left">
                  <Label htmlFor="reassignReason" className="font-bold text-xs">
                    Reason for Reassignment
                  </Label>
                  <textarea
                    id="reassignReason"
                    value={reassignReason}
                    onChange={(e) => setReassignReason(e.target.value)}
                    placeholder="Explain the reason for transfer of ownership..."
                    rows={3}
                    className="flex min-h-[70px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  />
                </div>
              </div>

              <DialogFooter className="gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setReassignTask(null);
                    setNewAssignee("");
                    setReassignReason("");
                  }}
                  className="rounded-lg h-10"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleReassignSubmit}
                  className="rounded-lg bg-primary hover:bg-primary/95 text-primary-foreground font-bold shadow-md"
                >
                  Reassign Owner
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* DELETE CONFIRMATION DIALOG */}
      {deleteTaskItem && (
        <Dialog open={!!deleteTaskItem} onOpenChange={(open) => !open && setDeleteTaskItem(null)}>
          <DialogContent className="rounded-2xl sm:max-w-[420px]">
            <div className="text-left">
              <DialogHeader className="text-left">
                <DialogTitle className="text-lg font-bold flex items-center gap-1.5 text-destructive">
                  <Trash2 className="h-5 w-5" />
                  Confirm Task Deletion
                </DialogTitle>
                <DialogDescription>
                  Are you absolutely sure you want to delete this task specification? This operation cannot be undone.
                </DialogDescription>
              </DialogHeader>

              <div className="py-3 font-semibold text-xs border rounded-lg bg-muted/20 p-3 my-2 text-left">
                <p className="text-muted-foreground uppercase font-mono tracking-wider">ID: {deleteTaskItem.id}</p>
                <p className="text-foreground text-sm mt-0.5">{deleteTaskItem.taskName}</p>
              </div>

              <DialogFooter className="gap-2 mt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDeleteTaskItem(null)}
                  className="rounded-lg h-10"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleDeleteConfirm}
                  className="rounded-lg bg-destructive hover:bg-destructive/90 text-destructive-foreground font-bold shadow-md"
                >
                  Delete Task
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
