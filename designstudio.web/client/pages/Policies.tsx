import { useState, useEffect, useMemo } from "react";
import {
  Plus,
  Search,
  ShieldCheck,
  Calendar,
  DollarSign,
  Trash2,
  Eye,
  CheckCircle,
  Clock,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface Policy {
  id: string;
  policyNumber: string;
  clientName: string;
  planName: string;
  planType: "Group Mediclaim" | "Individual Health" | "Family Floater";
  premium: number;
  startDate: string;
  endDate: string;
  status: "Active" | "Expired" | "Pending";
  schemaId?: string;
  schemaName?: string;
  customFields?: Record<string, any>;
}

const initialPolicies: Policy[] = [
  {
    id: "1",
    policyNumber: "POL-7291-A",
    clientName: "Acme Corp",
    planName: "Corporate Gold Shield",
    planType: "Group Mediclaim",
    premium: 45000,
    startDate: "2025-07-12",
    endDate: "2026-07-12",
    status: "Active",
  },
  {
    id: "2",
    policyNumber: "POL-3021-B",
    clientName: "Rohan Mehta",
    planName: "Individual Care Plus",
    planType: "Individual Health",
    premium: 15200,
    startDate: "2025-08-20",
    endDate: "2026-08-20",
    status: "Active",
  },
  {
    id: "3",
    policyNumber: "POL-9823-C",
    clientName: "Sanjay Rao",
    planName: "Family Floater Elite",
    planType: "Family Floater",
    premium: 28500,
    startDate: "2024-05-15",
    endDate: "2025-05-15",
    status: "Expired",
  },
  {
    id: "4",
    policyNumber: "POL-1102-D",
    clientName: "Nisha Sharma",
    planName: "Individual Silver Cover",
    planType: "Individual Health",
    premium: 9800,
    startDate: "2026-01-10",
    endDate: "2027-01-10",
    status: "Pending",
  },
  {
    id: "5",
    policyNumber: "POL-6734-E",
    clientName: "Zenith Solutions",
    planName: "Corporate Executive Care",
    planType: "Group Mediclaim",
    premium: 89000,
    startDate: "2025-11-01",
    endDate: "2026-11-01",
    status: "Active",
  },
];

export default function Policies() {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [addStep, setAddStep] = useState<"options" | "form" | "templates" | "copy" | "upload">("options");
  const [uploadedPolicyData, setUploadedPolicyData] = useState<any>(null);

  const predefinedPolicyTemplates = [
    {
      id: "tpl-health",
      name: "Standard Individual Health Plan",
      clientName: "John Doe",
      planName: "Care Shield Essential",
      planType: "Individual Health" as const,
      premium: "12500",
      startDate: new Date().toISOString().split("T")[0],
      status: "Active" as const,
      schemaId: "default",
      desc: "Standard single individual health plan with primary hospital benefits.",
    },
    {
      id: "tpl-family",
      name: "Family Floater Elite Plus",
      clientName: "The Sharma Family",
      planName: "Family Shield Max",
      planType: "Family Floater" as const,
      premium: "29800",
      startDate: new Date().toISOString().split("T")[0],
      status: "Active" as const,
      schemaId: "default",
      desc: "Comprehensive family cover for up to 4 members with zero co-pay.",
    },
    {
      id: "tpl-group",
      name: "Corporate Executive Group Shield",
      clientName: "Acme Corporates",
      planName: "Corporate Gold Cover",
      planType: "Group Mediclaim" as const,
      premium: "95000",
      startDate: new Date().toISOString().split("T")[0],
      status: "Active" as const,
      schemaId: "default",
      desc: "Group medical benefits tailored for employee wellness packages.",
    }
  ];

  // Form State
  const [clientName, setClientName] = useState("");
  const [planName, setPlanName] = useState("");
  const [planType, setPlanType] = useState<Policy["planType"]>("Individual Health");
  const [premium, setPremium] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState<Policy["status"]>("Active");

  // Dynamic Schemas States
  const [schemas, setSchemas] = useState<any[]>([]);
  const [selectedSchemaId, setSelectedSchemaId] = useState<string>("default");
  const [customFieldValues, setCustomFieldValues] = useState<Record<string, any>>({});

  // Detailed View Modal State
  const [selectedPolicyForView, setSelectedPolicyForView] = useState<Policy | null>(null);

  // Edit Policy State
  const [editingPolicy, setEditingPolicy] = useState<Policy | null>(null);

  // Helper to check if a custom schema has a label matching a specific keyword
  const schemaHasField = (schema: any, keyword: string) => {
    if (!schema || !schema.elements) return false;
    return schema.elements.some((el: any) =>
      el.label && el.label.toLowerCase().includes(keyword)
    );
  };

  const handleCancelWithConfirm = (action: () => void) => {
    if (confirm("You have some unchanged changes you want to go back")) {
      action();
    }
  };

  const handlePolicyFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (json) {
          setUploadedPolicyData(json);
          toast.success("Successfully parsed policy data from file!");
        } else {
          toast.error("Invalid policy JSON structure.");
        }
      } catch (err) {
        toast.error("Failed to parse JSON file.");
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmPolicyUpload = () => {
    if (!uploadedPolicyData) {
      toast.error("Please upload a valid JSON policy file first.");
      return;
    }
    setClientName(uploadedPolicyData.clientName || "");
    setPlanName(uploadedPolicyData.planName || "");
    setPlanType(uploadedPolicyData.planType || "Individual Health");
    setPremium(String(uploadedPolicyData.premium || ""));
    setStartDate(uploadedPolicyData.startDate || new Date().toISOString().split("T")[0]);
    setStatus(uploadedPolicyData.status || "Active");
    setSelectedSchemaId(uploadedPolicyData.schemaId || "default");
    setCustomFieldValues(uploadedPolicyData.customFields || {});
    setAddStep("form");
  };

  // Load Policies and Schemas from Postgres Database via backend API on Component mount
  useEffect(() => {
    fetch("/api/policies")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load");
        return res.json();
      })
      .then((data: any[]) => {
        // Map backend entity fields back to the UI Model fields
        const mapped = data.map((item) => {
          let client = "Unknown Holder";
          let pType: Policy["planType"] = "Individual Health";
          let pStatus: Policy["status"] = "Active";
          let start = new Date().toISOString().split("T")[0];
          let end = new Date(Date.now() + 365*24*60*60*1000).toISOString().split("T")[0];
          let sId: string | undefined = undefined;
          let sName: string | undefined = undefined;
          let cFields: Record<string, any> | undefined = undefined;

          // Try parsing metadata stored in the description column
          if (item.description) {
            try {
              const parsed = JSON.parse(item.description);
              client = parsed.clientName || client;
              pType = parsed.planType || pType;
              pStatus = parsed.status || pStatus;
              start = parsed.startDate || start;
              end = parsed.endDate || end;
              sId = parsed.schemaId;
              sName = parsed.schemaName;
              cFields = parsed.customFields;
            } catch {
              // Fallback to raw text description if parsing fails
              client = item.description;
            }
          }

          return {
            id: String(item.policyId),
            policyNumber: `POL-${1000 + item.policyId}`,
            clientName: client,
            planName: item.policyName,
            planType: pType,
            premium: Number(item.premium),
            startDate: start,
            endDate: end,
            status: pStatus,
            schemaId: sId,
            schemaName: sName,
            customFields: cFields,
          };
        });
        setPolicies(mapped);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Could not fetch policy records from the server.");
      })
      .finally(() => setLoading(false));

    // Fetch dynamic schemas for policies
    fetch("/api/formrecords")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load schemas");
        return res.json();
      })
      .then((data: any[]) => {
        const prefixes = {
          Policy: "POL",
          Claim: "CLM",
          Institution: "INS",
          Person: "PER",
        };

        const sortedData = [...data].sort((a, b) => {
          return new Date(a.timestamp || "").getTime() - new Date(b.timestamp || "").getTime();
        });

        const counters = {
          Policy: 0,
          Claim: 0,
          Institution: 0,
          Person: 0,
        };

        const mappedSchemas = sortedData.map((item) => {
          const payload = item.formDataPayload || {};
          let bTypeName = payload._businessEntityTypeName || "Policy";
          if (bTypeName === "Policies") bTypeName = "Policy";
          if (bTypeName === "Claims") bTypeName = "Claim";

          let displayId = payload._displayId;
          const prefix = prefixes[bTypeName as keyof typeof prefixes];

          if (!displayId) {
            if (payload._id && payload._id.startsWith(prefix + "-")) {
              displayId = payload._id;
            }
          }

          const type = bTypeName as keyof typeof counters;
          if (!displayId) {
            if (counters[type] !== undefined) {
              counters[type]++;
              const seq = counters[type] < 10 ? `0${counters[type]}` : `${counters[type]}`;
              displayId = `${prefix}-${seq}`;
            }
          } else {
            const parts = displayId.split("-");
            if (parts.length === 2 && parts[0] === prefix) {
              const seqNum = parseInt(parts[1], 10);
              if (!isNaN(seqNum) && seqNum > counters[type]) {
                counters[type] = seqNum;
              }
            }
          }

          return {
            id: item.id,
            name: payload._formName || "Untitled Schema",
            displayId: displayId,
            businessTypeId: payload._businessEntityTypeId || "TYPE-POLICY",
            elements: payload._elements || [],
          };
        });

        const filtered = mappedSchemas.filter((s) => s.businessTypeId === "TYPE-POLICY");
        setSchemas(filtered);
      })
      .catch((err) => {
        console.error("Error loading schemas:", err);
      });
  }, []);

  // Summary counts
  const summary = useMemo(() => {
    return {
      total: policies.length,
      active: policies.filter((p) => p.status === "Active").length,
      expired: policies.filter((p) => p.status === "Expired").length,
      pending: policies.filter((p) => p.status === "Pending").length,
      totalPremium: policies.reduce((sum, p) => sum + p.premium, 0),
    };
  }, [policies]);

  // Filtered policies
  const filteredPolicies = useMemo(() => {
    return policies.filter((p) => {
      const matchesSearch =
        p.clientName.toLowerCase().includes(search.toLowerCase()) ||
        p.policyNumber.toLowerCase().includes(search.toLowerCase()) ||
        p.planName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = statusFilter === "ALL" || p.status === statusFilter;
      const matchesType = typeFilter === "ALL" || p.planType === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [policies, search, statusFilter, typeFilter]);

  const handleAddPolicy = async (e: React.FormEvent) => {
    e.preventDefault();

    const selectedSchema = schemas.find((s) => s.id === selectedSchemaId);

    // Determine which fields are missing from custom schema design
    const hasClient = selectedSchema && (
      schemaHasField(selectedSchema, "client") ||
      schemaHasField(selectedSchema, "holder") ||
      schemaHasField(selectedSchema, "customer") ||
      (schemaHasField(selectedSchema, "name") && !schemaHasField(selectedSchema, "plan") && !schemaHasField(selectedSchema, "policy"))
    );
    const hasPlan = selectedSchema && (schemaHasField(selectedSchema, "plan") || schemaHasField(selectedSchema, "policy"));
    const hasPremium = selectedSchema && (
      schemaHasField(selectedSchema, "premium") ||
      schemaHasField(selectedSchema, "cost") ||
      schemaHasField(selectedSchema, "price") ||
      schemaHasField(selectedSchema, "amount")
    );
    const hasStart = selectedSchema && (schemaHasField(selectedSchema, "start") || schemaHasField(selectedSchema, "effective"));
    const hasEnd = selectedSchema && (schemaHasField(selectedSchema, "end") || schemaHasField(selectedSchema, "expiry") || schemaHasField(selectedSchema, "expire"));
    const hasStatus = selectedSchema && schemaHasField(selectedSchema, "status");

    if (selectedSchemaId === "default") {
      if (!clientName || !planName || !premium || !startDate) {
        toast.error("Please fill in all required fields.");
        return;
      }
    } else {
      // Validate dynamic fields based on schema 'required' property
      if (selectedSchema) {
        let hasError = false;
        
        // Validate required missing core fields
        if (!hasClient && !clientName) { toast.error("Please fill in the required field: Client Name"); hasError = true; }
        if (!hasPlan && !planName) { toast.error("Please fill in the required field: Plan Name"); hasError = true; }
        if (!hasPremium && !premium) { toast.error("Please fill in the required field: Premium"); hasError = true; }
        if (!hasStart && !startDate) { toast.error("Please fill in the required field: Start Date"); hasError = true; }

        selectedSchema.elements.forEach((el: any) => {
          if (el.required && !customFieldValues[el.label]) {
            toast.error(`Please fill in the required field: ${el.label}`);
            hasError = true;
          }
        });
        if (hasError) return;
      }
    }

    // Resolve standard policy columns from schema fields if using a custom schema
    let resolvedClientName = clientName;
    let resolvedPlanName = planName;
    let resolvedPlanType = planType;
    let resolvedPremium = premium;
    let resolvedStartDate = startDate;
    let resolvedEndDate = endDate || (startDate 
      ? new Date(new Date(startDate).getTime() + 365*24*60*60*1000).toISOString().split("T")[0]
      : new Date(Date.now() + 365*24*60*60*1000).toISOString().split("T")[0]);
    let resolvedStatus = status;

    if (selectedSchemaId !== "default" && selectedSchema) {
      // Use fallback defaults only if custom fields are expected to resolve them
      if (hasClient) resolvedClientName = "Custom Client";
      if (hasPlan) resolvedPlanName = selectedSchema.name;
      if (hasPremium) resolvedPremium = "0";
      if (hasStart) resolvedStartDate = new Date().toISOString().split("T")[0];
      if (hasEnd) resolvedEndDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
      if (hasStatus) resolvedStatus = "Active";

      Object.entries(customFieldValues).forEach(([key, val]) => {
        const lowerKey = key.toLowerCase();
        const strVal = String(val);

        if (lowerKey.includes("client") || lowerKey.includes("holder") || lowerKey.includes("name") || lowerKey.includes("customer")) {
          if (!lowerKey.includes("plan") && !lowerKey.includes("policy")) {
            resolvedClientName = strVal;
          }
        }
        if (lowerKey.includes("plan") || lowerKey.includes("policy")) {
          resolvedPlanName = strVal;
        }
        if (lowerKey.includes("premium") || lowerKey.includes("amount") || lowerKey.includes("cost") || lowerKey.includes("price")) {
          resolvedPremium = strVal;
        }
        if (lowerKey.includes("start") || lowerKey.includes("effective")) {
          resolvedStartDate = strVal;
        }
        if (lowerKey.includes("end") || lowerKey.includes("expiry") || lowerKey.includes("expire")) {
          resolvedEndDate = strVal;
        }
        if (lowerKey.includes("status")) {
          resolvedStatus = (strVal === "Active" || strVal === "Expired" || strVal === "Pending") ? strVal as any : resolvedStatus;
        }
      });
    }

    // Package the metadata along with dynamic schema details
    const metadata = {
      clientName: resolvedClientName,
      planType: resolvedPlanType,
      status: resolvedStatus,
      startDate: resolvedStartDate,
      endDate: resolvedEndDate,
      schemaId: selectedSchemaId !== "default" ? selectedSchemaId : undefined,
      schemaName: selectedSchemaId !== "default" ? selectedSchema?.name : undefined,
      customFields: selectedSchemaId !== "default" ? customFieldValues : undefined,
    };

    const backendPayload = {
      policyName: resolvedPlanName,
      premium: Number(resolvedPremium),
      description: JSON.stringify(metadata)
    };

    try {
      if (editingPolicy) {
        // Edit path
        const res = await fetch(`/api/policies/${editingPolicy.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(backendPayload),
        });

        if (!res.ok) throw new Error("Database update failed");

        const updatedPolicy: Policy = {
          ...editingPolicy,
          clientName: resolvedClientName,
          planName: resolvedPlanName,
          planType: resolvedPlanType,
          premium: Number(resolvedPremium),
          startDate: resolvedStartDate,
          endDate: resolvedEndDate,
          status: resolvedStatus,
          schemaId: selectedSchemaId !== "default" ? selectedSchemaId : undefined,
          schemaName: selectedSchemaId !== "default" ? selectedSchema?.name : undefined,
          customFields: selectedSchemaId !== "default" ? customFieldValues : undefined,
        };

        setPolicies((prev) => prev.map((p) => (p.id === editingPolicy.id ? updatedPolicy : p)));
        setIsAddOpen(false);
        setEditingPolicy(null);
        toast.success(`Policy ${editingPolicy.policyNumber} has been updated successfully!`);
      } else {
        // Create path
        const res = await fetch("/api/policies", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(backendPayload),
        });

        if (!res.ok) throw new Error("Database insertion failed");
        const createdItem = await res.json();

        const newPolicy: Policy = {
          id: String(createdItem.policyId),
          policyNumber: `POL-${1000 + createdItem.policyId}`,
          clientName: resolvedClientName,
          planName: resolvedPlanName,
          planType: resolvedPlanType,
          premium: Number(resolvedPremium),
          startDate: resolvedStartDate,
          endDate: resolvedEndDate,
          status: resolvedStatus,
          schemaId: selectedSchemaId !== "default" ? selectedSchemaId : undefined,
          schemaName: selectedSchemaId !== "default" ? selectedSchema?.name : undefined,
          customFields: selectedSchemaId !== "default" ? customFieldValues : undefined,
        };

        setPolicies([newPolicy, ...policies]);
        setIsAddOpen(false);
        toast.success(`Policy ${newPolicy.policyNumber} has been added to the database successfully!`);
      }

      // Reset Form Inputs
      setClientName("");
      setPlanName("");
      setPlanType("Individual Health");
      setPremium("");
      setStartDate("");
      setEndDate("");
      setStatus("Active");
      setSelectedSchemaId("default");
      setCustomFieldValues({});
    } catch (err) {
      console.error(err);
      toast.error(editingPolicy ? "Failed to update policy in database." : "Failed to store policy in database.");
    }
  };

  const handleDeletePolicy = async (id: string, policyNo: string) => {
    if (confirm(`Are you sure you want to delete policy ${policyNo}?`)) {
      try {
        const res = await fetch(`/api/policies/${id}`, {
          method: "DELETE"
        });

        if (!res.ok) throw new Error("Delete failed");

        setPolicies(policies.filter((p) => p.id !== id));
        toast.success(`Policy ${policyNo} has been deleted from database.`);
      } catch (err) {
        console.error(err);
        toast.error("Failed to delete policy.");
      }
    }
  };

  const handleStartEdit = (policy: Policy) => {
    setEditingPolicy(policy);
    setClientName(policy.clientName);
    setPlanName(policy.planName);
    setPlanType(policy.planType);
    setPremium(String(policy.premium));
    setStartDate(policy.startDate);
    setEndDate(policy.endDate);
    setStatus(policy.status);
    setSelectedSchemaId(policy.schemaId || "default");
    setCustomFieldValues(policy.customFields || {});
    setAddStep("form");
    setIsAddOpen(true);
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:gap-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Policies
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Browse, manage, and issue insurance policies for your business.
          </p>
        </div>

        <Dialog
          open={isAddOpen}
          onOpenChange={(open) => {
            setIsAddOpen(open);
            if (!open) {
              setEditingPolicy(null);
              setClientName("");
              setPlanName("");
              setPlanType("Individual Health");
              setPremium("");
              setStartDate("");
              setEndDate("");
              setStatus("Active");
              setSelectedSchemaId("default");
              setCustomFieldValues({});
              setAddStep("options");
              setUploadedPolicyData(null);
            }
          }}
        >
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setAddStep("options");
                setIsAddOpen(true);
              }}
              className="gap-2 self-start sm:self-auto bg-primary hover:bg-primary/95 text-primary-foreground shadow-md transition-all duration-200"
            >
              <Plus className="h-4 w-4" />
              Add New Policy
            </Button>
          </DialogTrigger>
          <DialogContent className={cn("rounded-2xl transition-all duration-300 text-left", addStep === "options" ? "sm:max-w-[680px]" : "sm:max-w-[500px]")}>
            {addStep === "options" && (
              <>
                <DialogHeader className="text-left pb-2">
                  <DialogTitle className="text-xl font-bold">Add New Policy</DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground mt-1.5">
                    Select how you would like to initialize your new insurance policy record:
                  </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 mt-2">
                  {/* Blank Policy Card */}
                  <button
                    onClick={() => {
                      setClientName("");
                      setPlanName("");
                      setPlanType("Individual Health");
                      setPremium("");
                      setStartDate(new Date().toISOString().split("T")[0]);
                      setStatus("Active");
                      setSelectedSchemaId("default");
                      setCustomFieldValues({});
                      setAddStep("form");
                    }}
                    type="button"
                    className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 cursor-pointer shadow-sm group w-full"
                  >
                    <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-500 shrink-0 group-hover:bg-blue-500/20 transition-colors">
                      <Plus className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="block font-bold text-sm text-foreground leading-tight">Blank Policy</span>
                      <span className="block text-xs text-muted-foreground mt-1.5 leading-snug">
                        Start fresh. Fill out policy holder details and standard mediclaim attributes.
                      </span>
                    </div>
                  </button>

                  {/* Use Pre-Defined Templates Card */}
                  <button
                    onClick={() => setAddStep("templates")}
                    type="button"
                    className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 cursor-pointer shadow-sm group w-full"
                  >
                    <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="block font-bold text-sm text-foreground leading-tight">Use Pre-Defined Templates</span>
                      <span className="block text-xs text-muted-foreground mt-1.5 leading-snug">
                        Issue a policy quickly using standard configurations or saved template structures.
                      </span>
                    </div>
                  </button>

                  {/* Copy From Existing Policy Card */}
                  <button
                    onClick={() => setAddStep("copy")}
                    type="button"
                    className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 cursor-pointer shadow-sm group w-full"
                  >
                    <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500 shrink-0 group-hover:bg-amber-500/20 transition-colors">
                      <Pencil className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="block font-bold text-sm text-foreground leading-tight">Copy From Existing Policy</span>
                      <span className="block text-xs text-muted-foreground mt-1.5 leading-snug">
                        Clone parameters from an active policy holder to quickly re-issue plans.
                      </span>
                    </div>
                  </button>

                  {/* Upload JSON Data Card */}
                  <button
                    onClick={() => setAddStep("upload")}
                    type="button"
                    className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 cursor-pointer shadow-sm group w-full"
                  >
                    <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-500 shrink-0 group-hover:bg-purple-500/20 transition-colors">
                      <Calendar className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="block font-bold text-sm text-foreground leading-tight">Upload Layout</span>
                      <span className="block text-xs text-muted-foreground mt-1.5 leading-snug">
                        Import insurance policy instance data directly.
                      </span>
                    </div>
                  </button>
                </div>

                <DialogFooter className="border-t pt-4 mt-2">
                  <Button variant="outline" onClick={() => handleCancelWithConfirm(() => setIsAddOpen(false))} className="rounded-lg">
                    Close Window
                  </Button>
                </DialogFooter>
              </>
            )}

            {addStep === "templates" && (
              <>
                <button
                  onClick={() => setAddStep("options")}
                  className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline mb-3"
                >
                  <Plus className="h-3.5 w-3.5 rotate-45" /> Back to Initialization Options
                </button>
                <DialogHeader className="text-left pb-2">
                  <DialogTitle className="text-lg font-bold">Use Pre-Defined Templates</DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground">
                    Select a predefined layout template to initialize the fields:
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-3 py-4 max-h-[40vh] overflow-y-auto pr-1">
                  {predefinedPolicyTemplates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => {
                        setClientName(template.clientName);
                        setPlanName(template.planName);
                        setPlanType(template.planType);
                        setPremium(template.premium);
                        setStartDate(template.startDate);
                        setStatus(template.status);
                        setSelectedSchemaId(template.schemaId);
                        setCustomFieldValues({});
                        setAddStep("form");
                      }}
                      type="button"
                      className="flex flex-col items-start p-3.5 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 w-full group"
                    >
                      <span className="font-bold text-sm text-foreground flex items-center gap-2 group-hover:text-primary transition-colors">
                        {template.name}
                        <Badge variant="outline" className="text-[9px] font-extrabold uppercase bg-muted py-0.5 px-1.5 border-border shrink-0">
                          {template.planType}
                        </Badge>
                      </span>
                      <span className="text-xs text-muted-foreground leading-normal mt-1.5">
                        {template.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {addStep === "copy" && (
              <>
                <button
                  onClick={() => setAddStep("options")}
                  className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline mb-3"
                >
                  <Plus className="h-3.5 w-3.5 rotate-45" /> Back to Initialization Options
                </button>
                <DialogHeader className="text-left pb-2">
                  <DialogTitle className="text-lg font-bold">Copy From Existing Policy</DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground">
                    Clone parameters from an active policy record:
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-2 py-4 max-h-[300px] overflow-y-auto pr-1">
                  {policies.length === 0 ? (
                    <p className="text-xs text-muted-foreground text-center py-6">No existing policies to copy from.</p>
                  ) : (
                    policies.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setClientName(p.clientName);
                          setPlanName(p.planName);
                          setPlanType(p.planType);
                          setPremium(String(p.premium));
                          setStartDate(p.startDate);
                          setStatus(p.status);
                          setSelectedSchemaId(p.schemaId || "default");
                          setCustomFieldValues(p.customFields || {});
                          setAddStep("form");
                        }}
                        type="button"
                        className="flex items-center justify-between p-3 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 w-full text-xs font-semibold"
                      >
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-foreground truncate">{p.clientName}</span>
                          <span className="text-muted-foreground font-medium mt-0.5 truncate">{p.planName}</span>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono text-muted-foreground">{p.policyNumber}</span>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </>
            )}

            {addStep === "upload" && (
              <>
                <button
                  onClick={() => setAddStep("options")}
                  className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline mb-3"
                >
                  <Plus className="h-3.5 w-3.5 rotate-45" /> Back to Initialization Options
                </button>
                <DialogHeader className="text-left pb-2">
                  <DialogTitle className="text-lg font-bold">Upload Layout</DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground">
                    Import an insurance policy structure:
                  </DialogDescription>
                </DialogHeader>

                <div className="py-4 flex flex-col gap-4">
                  <div className="border-2 border-dashed border-muted-foreground/20 hover:border-primary/45 bg-card/40 transition-colors rounded-xl p-6 text-center cursor-pointer relative">
                    <input
                      type="file"
                      accept=".json"
                      onChange={handlePolicyFileUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    <ShieldCheck className="h-8 w-8 text-muted-foreground/60 mx-auto mb-2.5" />
                    <span className="block font-bold text-xs text-foreground">
                      Click to choose or drag a file here
                    </span>
                    <span className="block text-[10px] text-muted-foreground mt-1">
                      Must contain a policy object (clientName, planName, premium, etc.)
                    </span>
                  </div>

                  {uploadedPolicyData && (
                    <div className="bg-emerald-50/50 border border-emerald-100 p-2.5 rounded-lg flex items-center justify-between text-xs text-emerald-800">
                      <span className="font-semibold truncate">Parsed Policy: {uploadedPolicyData.clientName || "Unnamed"}</span>
                      <Badge className="bg-emerald-100 text-emerald-800 border-none">Ready</Badge>
                    </div>
                  )}

                  <div className="flex justify-end gap-2.5 mt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setAddStep("options")}
                      className="rounded-lg h-9 text-xs"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      onClick={handleConfirmPolicyUpload}
                      disabled={!uploadedPolicyData}
                      className="rounded-lg h-9 text-xs bg-primary text-primary-foreground font-semibold"
                    >
                      Confirm and Load
                    </Button>
                  </div>
                </div>
              </>
            )}

            {addStep === "form" && (
              <form onSubmit={handleAddPolicy}>
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold">
                    {editingPolicy ? `Edit Policy: ${editingPolicy.policyNumber}` : "Add New Policy"}
                  </DialogTitle>
                  <DialogDescription>
                    {editingPolicy ? "Modify the policy details below." : "Enter the policy details below. The policy number will be automatically generated."}
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4 py-4 max-h-[60vh] overflow-y-auto pr-1 text-left">


                  {/* Standard Fields */}
                  {selectedSchemaId === "default" ? (
                    <>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <Label htmlFor="clientName" className="sm:w-28 sm:text-right font-semibold shrink-0">
                          Client Name
                        </Label>
                        <Input
                          id="clientName"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Enter client/holder name"
                          className="flex-1 rounded-lg"
                          required
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <Label htmlFor="planName" className="sm:w-28 sm:text-right font-semibold shrink-0">
                          Plan Name
                        </Label>
                        <Input
                          id="planName"
                          value={planName}
                          onChange={(e) => setPlanName(e.target.value)}
                          placeholder="e.g. Care Shield Platinum"
                          className="flex-1 rounded-lg"
                          required
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <Label htmlFor="planType" className="sm:w-28 sm:text-right font-semibold shrink-0">
                          Plan Type
                        </Label>
                        <div className="flex-1">
                          <Select
                            value={planType}
                            onValueChange={(val) => setPlanType(val as Policy["planType"])}
                          >
                            <SelectTrigger className="rounded-lg">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Individual Health">Individual Health</SelectItem>
                              <SelectItem value="Group Mediclaim">Group Mediclaim</SelectItem>
                              <SelectItem value="Family Floater">Family Floater</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <Label htmlFor="premium" className="sm:w-28 sm:text-right font-semibold shrink-0">
                          Premium (₹)
                        </Label>
                        <Input
                          id="premium"
                          type="number"
                          value={premium}
                          onChange={(e) => setPremium(e.target.value)}
                          placeholder="Annual premium"
                          className="flex-1 rounded-lg"
                          required
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <Label htmlFor="startDate" className="sm:w-28 sm:text-right font-semibold shrink-0">
                          Start Date
                        </Label>
                        <Input
                          id="startDate"
                          type="date"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className="flex-1 rounded-lg"
                          required
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <Label htmlFor="status" className="sm:w-28 sm:text-right font-semibold shrink-0">
                          Status
                        </Label>
                        <div className="flex-1">
                          <Select
                            value={status}
                            onValueChange={(val) => setStatus(val as Policy["status"])}
                          >
                            <SelectTrigger className="rounded-lg">
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Active">Active</SelectItem>
                              <SelectItem value="Expired">Expired</SelectItem>
                              <SelectItem value="Pending">Pending</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {(() => {
                        const schema = schemas.find((s) => s.id === selectedSchemaId);
                        const hasClient = schema && (
                          schemaHasField(schema, "client") ||
                          schemaHasField(schema, "holder") ||
                          schemaHasField(schema, "customer") ||
                          (schemaHasField(schema, "name") && !schemaHasField(schema, "plan") && !schemaHasField(schema, "policy"))
                        );
                        const hasPlan = schema && (schemaHasField(schema, "plan") || schemaHasField(schema, "policy"));
                        const hasPremium = schema && (
                          schemaHasField(schema, "premium") ||
                          schemaHasField(schema, "cost") ||
                          schemaHasField(schema, "price") ||
                          schemaHasField(schema, "amount")
                        );
                        const hasStart = schema && (schemaHasField(schema, "start") || schemaHasField(schema, "effective"));
                        const hasStatus = schema && schemaHasField(schema, "status");

                        return (
                          <div className="flex flex-col gap-4">
                            {!hasClient && (
                              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                                <Label htmlFor="clientName" className="sm:w-28 sm:text-right font-semibold shrink-0">
                                  Client Name <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                  id="clientName"
                                  value={clientName}
                                  onChange={(e) => setClientName(e.target.value)}
                                  placeholder="Enter client/holder name"
                                  className="flex-1 rounded-lg"
                                  required
                                />
                              </div>
                            )}
                            {!hasPlan && (
                              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                                <Label htmlFor="planName" className="sm:w-28 sm:text-right font-semibold shrink-0">
                                  Plan Name <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                  id="planName"
                                  value={planName}
                                  onChange={(e) => setPlanName(e.target.value)}
                                  placeholder="e.g. Care Shield Platinum"
                                  className="flex-1 rounded-lg"
                                  required
                                />
                              </div>
                            )}
                            {!hasPremium && (
                              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                                <Label htmlFor="premium" className="sm:w-28 sm:text-right font-semibold shrink-0">
                                  Premium (₹) <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                  id="premium"
                                  type="number"
                                  value={premium}
                                  onChange={(e) => setPremium(e.target.value)}
                                  placeholder="Annual premium"
                                  className="flex-1 rounded-lg"
                                  required
                                />
                              </div>
                            )}
                            {!hasStart && (
                              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                                <Label htmlFor="startDate" className="sm:w-28 sm:text-right font-semibold shrink-0">
                                  Start Date <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                  id="startDate"
                                  type="date"
                                  value={startDate}
                                  onChange={(e) => setStartDate(e.target.value)}
                                  className="flex-1 rounded-lg"
                                  required
                                />
                              </div>
                            )}
                            {!hasStatus && (
                              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                                <Label htmlFor="status" className="sm:w-28 sm:text-right font-semibold shrink-0">
                                  Status <span className="text-destructive">*</span>
                                </Label>
                                <div className="flex-1">
                                  <Select
                                    value={status}
                                    onValueChange={(val) => setStatus(val as Policy["status"])}
                                  >
                                    <SelectTrigger className="rounded-lg">
                                      <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-popover text-popover-foreground border shadow-md">
                                      <SelectItem value="Active">Active</SelectItem>
                                      <SelectItem value="Expired">Expired</SelectItem>
                                      <SelectItem value="Pending">Pending</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </>
                  )}

                  {/* Dynamic Schema Fields Section */}
                  {selectedSchemaId !== "default" && (
                    <div className="border-t pt-4 mt-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3 text-left pl-2">
                        Custom Fields: {schemas.find(s => s.id === selectedSchemaId)?.name}
                      </h4>
                      <div className="flex flex-col gap-4">
                        {schemas.find(s => s.id === selectedSchemaId)?.elements
                          .filter((el: any) => el.type !== "heading" && el.type !== "divider")
                          .map((el: any) => (
                            <div key={el.id} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                              <Label htmlFor={`custom-${el.id}`} className="sm:w-28 sm:text-right font-semibold text-xs truncate shrink-0" title={el.label}>
                                {el.label} {el.required && <span className="text-destructive">*</span>}
                              </Label>
                              <div className="flex-1">
                                {el.type === "select" ? (
                                  <Select
                                    value={customFieldValues[el.label] || ""}
                                    onValueChange={(val) => setCustomFieldValues(prev => ({ ...prev, [el.label]: val }))}
                                  >
                                    <SelectTrigger className="rounded-lg">
                                      <SelectValue placeholder={el.placeholder || "Select option"} />
                                    </SelectTrigger>
                                    <SelectContent className="bg-popover text-popover-foreground border shadow-md">
                                      {el.options?.map((opt: string) => (
                                        <SelectItem key={opt} value={opt}>
                                          {opt}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                ) : el.type === "toggle" ? (
                                  <div className="py-1 text-left">
                                    <Switch
                                      id={`custom-${el.id}`}
                                      checked={!!customFieldValues[el.label]}
                                      onCheckedChange={(checked) => setCustomFieldValues(prev => ({ ...prev, [el.label]: checked }))}
                                    />
                                  </div>
                                ) : el.type === "textarea" ? (
                                  <textarea
                                    id={`custom-${el.id}`}
                                    placeholder={el.placeholder}
                                    required={el.required}
                                    value={customFieldValues[el.label] || ""}
                                    onChange={(e) => setCustomFieldValues(prev => ({ ...prev, [el.label]: e.target.value }))}
                                    className="flex min-h-[60px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                  />
                                ) : (
                                  <Input
                                    id={`custom-${el.id}`}
                                    type={el.type === "number" ? "number" : "text"}
                                    placeholder={el.placeholder}
                                    required={el.required}
                                    value={customFieldValues[el.label] || ""}
                                    onChange={(e) => setCustomFieldValues(prev => ({ ...prev, [el.label]: e.target.value }))}
                                    className="rounded-lg"
                                  />
                                )}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                </div>

                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleCancelWithConfirm(() => setIsAddOpen(false))}
                    className="rounded-lg"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground">
                    {editingPolicy ? "Save Changes" : "Create Policy"}
                  </Button>
                </DialogFooter>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Total Policies
            </CardTitle>
            <ShieldCheck className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-extrabold text-foreground">{summary.total}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all clients</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Active Policies
            </CardTitle>
            <CheckCircle className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-extrabold text-foreground">{summary.active}</div>
            <p className="text-xs text-muted-foreground mt-1">Currently in force</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Pending Policies
            </CardTitle>
            <Clock className="h-5 w-5 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-extrabold text-foreground">{summary.pending}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting approval/KYC</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Total Premium Pool
            </CardTitle>
            <DollarSign className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-extrabold text-foreground">
              ₹{summary.totalPremium.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Annualized premium value</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Policy Table Card */}
      <Card className="overflow-hidden shadow-sm">
        <CardHeader className="border-b border-border bg-muted/20 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="text-lg font-bold text-foreground">Policy Catalog</CardTitle>
              <p className="text-sm text-muted-foreground mt-0.5">
                Active and archived policy details
              </p>
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative min-w-[200px] flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search client, plan, or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 h-9 w-full rounded-lg"
                />
              </div>

              {/* Status Filter */}
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-9 w-[130px] rounded-lg">
                  <SelectValue placeholder="Status: All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Status: All</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Expired">Expired</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>

              {/* Type Filter */}
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="h-9 w-[160px] rounded-lg">
                  <SelectValue placeholder="Type: All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Type: All</SelectItem>
                  <SelectItem value="Group Mediclaim">Group Mediclaim</SelectItem>
                  <SelectItem value="Individual Health">Individual Health</SelectItem>
                  <SelectItem value="Family Floater">Family Floater</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="w-[120px]">Policy ID</TableHead>
                  <TableHead>Client Name</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Premium</TableHead>
                  <TableHead>Valid Until</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPolicies.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                      No policies found matching selected criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPolicies.map((policy) => (
                    <TableRow key={policy.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="font-mono text-xs font-semibold text-primary">
                        {policy.policyNumber}
                      </TableCell>
                      <TableCell className="font-medium text-foreground">
                        {policy.clientName}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{policy.planName}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs font-semibold">
                          {policy.planType}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-semibold text-foreground">
                        ₹{policy.premium.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {new Date(policy.endDate).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            policy.status === "Active"
                              ? "bg-success/15 text-success border-success/30"
                              : policy.status === "Expired"
                              ? "bg-destructive/15 text-destructive border-destructive/30"
                              : "bg-warning/15 text-warning border-warning/30"
                          }
                        >
                          {policy.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1.5">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                            onClick={() => {
                              setSelectedPolicyForView(policy);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">View</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                            onClick={() => handleStartEdit(policy)}
                          >
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Edit</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => handleDeletePolicy(policy.id, policy.policyNumber)}
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Delete</span>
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
      </Card>

      {/* DETAILED VIEW MODAL */}
      <Dialog
        open={!!selectedPolicyForView}
        onOpenChange={(open) => !open && setSelectedPolicyForView(null)}
      >
        <DialogContent className="sm:max-w-[500px] rounded-2xl">
          {selectedPolicyForView && (
            <div className="text-left">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold flex items-center gap-2">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                  Policy Details
                </DialogTitle>
                <DialogDescription>
                  Detailed metadata records for policy number <strong className="font-mono text-foreground">{selectedPolicyForView.policyNumber}</strong>.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 py-4 text-sm mt-2">
                <div className="grid grid-cols-2 gap-4 border-b pb-4">
                  <div>
                    <span className="text-xs font-bold text-muted-foreground block uppercase tracking-wider">Client Name</span>
                    <span className="font-semibold text-foreground">{selectedPolicyForView.clientName}</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-muted-foreground block uppercase tracking-wider">Plan Name</span>
                    <span className="font-semibold text-foreground">{selectedPolicyForView.planName}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-b pb-4">
                  <div>
                    <span className="text-xs font-bold text-muted-foreground block uppercase tracking-wider">Plan Type</span>
                    <Badge variant="secondary" className="font-semibold mt-0.5">{selectedPolicyForView.planType}</Badge>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-muted-foreground block uppercase tracking-wider">Premium Amount</span>
                    <span className="font-semibold text-foreground">₹{selectedPolicyForView.premium.toLocaleString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-b pb-4">
                  <div>
                    <span className="text-xs font-bold text-muted-foreground block uppercase tracking-wider">Validity Period</span>
                    <span className="font-semibold text-foreground">
                      {new Date(selectedPolicyForView.startDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} - 
                      {new Date(selectedPolicyForView.endDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-muted-foreground block uppercase tracking-wider">Current Status</span>
                    <Badge
                      className={cn(
                        "mt-0.5 font-bold uppercase tracking-wider text-[10px]",
                        selectedPolicyForView.status === "Active"
                          ? "bg-success/15 text-success border-success/30"
                          : selectedPolicyForView.status === "Expired"
                          ? "bg-destructive/15 text-destructive border-destructive/30"
                          : "bg-warning/15 text-warning border-warning/30"
                      )}
                    >
                      {selectedPolicyForView.status}
                    </Badge>
                  </div>
                </div>

                {/* Custom Schema Details if mapped */}
                {selectedPolicyForView.schemaName && (
                  <div className="mt-2">
                    <span className="text-xs font-bold text-primary block uppercase tracking-wider mb-2">
                      Custom Schema Attributes ({selectedPolicyForView.schemaName})
                    </span>
                    <div className="grid grid-cols-1 gap-2 bg-muted/40 p-3.5 rounded-xl border border-border">
                      {selectedPolicyForView.customFields && Object.entries(selectedPolicyForView.customFields).length > 0 ? (
                        Object.entries(selectedPolicyForView.customFields).map(([key, val]) => (
                          <div key={key} className="flex justify-between items-center py-1 border-b border-border/40 last:border-0">
                            <span className="font-medium text-muted-foreground text-xs">{key}</span>
                            <span className="font-bold text-foreground text-xs">{String(val)}</span>
                          </div>
                        ))
                      ) : (
                        <span className="text-xs text-muted-foreground text-center py-2">No custom attributes populated.</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <DialogFooter className="mt-4">
                <Button
                  type="button"
                  onClick={() => setSelectedPolicyForView(null)}
                  className="rounded-lg w-full bg-primary hover:bg-primary/95 text-primary-foreground font-bold"
                >
                  Close Detailed View
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
