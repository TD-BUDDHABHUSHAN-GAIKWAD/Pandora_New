import { useState, useMemo, useEffect } from "react";
import {
  TextCursorInput,
  Hash,
  Mail,
  Calendar,
  AlignLeft,
  ChevronDown,
    CircleDot,
  CheckSquare,
  Sliders,
  Star,
  ToggleLeft,
  Palette as ColorIcon,
  Upload,
  Minus,
  Heading,
  Trash2,
  Copy,
  Eye,
  Settings,
  Database,
  Sparkles,
  Plus,
  Ban,
  Play,
  ArrowLeft,
  Pencil,
  LayoutGrid,
  FileSpreadsheet,
  GripVertical,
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
import { Switch } from "@/components/ui/switch";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

interface FormElement {
  id: string;
  type: string;
  label: string;
  placeholder: string;
  required: boolean;
  defaultValue: string;
  options: string[];
  min: number;
  max: number;
  step: number;
  headingText: string;
  headingLevel: "h1" | "h2" | "h3";
  gridWidth?: number;
}

interface ControlType {
  type: string;
  label: string;
  icon: any;
  category: "input" | "layout";
  desc: string;
}

interface SavedRecord {
  _id: string;
  _displayId?: string;
  _timestamp: string;
  _formName: string;
  _description: string;
  _startDate: string;
  _endDate: string;
  _status: "Active" | "Terminated";
  _elements: FormElement[];
  _categoryId?: string;
  _categoryName?: string;
  _businessEntityTypeId?: string;
  _businessEntityTypeName?: string;
  [key: string]: any;
}

const controls: ControlType[] = [
  { type: "text", label: "Text Input", icon: TextCursorInput, category: "input", desc: "Single line alphanumeric text" },
  { type: "number", label: "Number", icon: Hash, category: "input", desc: "Numerical digits and floats" },
  { type: "email", label: "Email", icon: Mail, category: "input", desc: "Validated email addresses" },
  { type: "date", label: "Date Picker", icon: Calendar, category: "input", desc: "Standard calendar selector" },
  { type: "textarea", label: "Text Area", icon: AlignLeft, category: "input", desc: "Multi-line text entry" },
  { type: "select", label: "Dropdown", icon: ChevronDown, category: "input", desc: "Single selectable option list" },
  { type: "radio", label: "Radio Group", icon: CircleDot, category: "input", desc: "Exclusive single option buttons" },
  { type: "checkbox", label: "Checkboxes", icon: CheckSquare, category: "input", desc: "Multi-selectable checklist options" },
  { type: "slider", label: "Slider Range", icon: Sliders, category: "input", desc: "Numeric range slider control" },
  { type: "rating", label: "Star Rating", icon: Star, category: "input", desc: "Visual rating star selector" },
  { type: "toggle", label: "Switch Toggle", icon: ToggleLeft, category: "input", desc: "On/Off boolean switcher toggle" },
  { type: "color", label: "Color Picker", icon: ColorIcon, category: "input", desc: "Color HEX selector pallet" },
  { type: "file", label: "File Upload", icon: Upload, category: "input", desc: "Upload docs and image attachments" },
  { type: "divider", label: "Divider Line", icon: Minus, category: "layout", desc: "Section horizontal separator" },
  { type: "heading", label: "Section Heading", icon: Heading, category: "layout", desc: "Stylized title divider text" },
];

const templateElements: FormElement[] = [
  {
    id: "t1",
    type: "heading",
    label: "",
    placeholder: "",
    required: false,
    defaultValue: "",
    options: [],
    min: 0,
    max: 0,
    step: 0,
    headingText: "Policyholder Information",
    headingLevel: "h2",
  },
  {
    id: "t2",
    type: "text",
    label: "Full Name",
    placeholder: "e.g. John Doe",
    required: true,
    defaultValue: "",
    options: [],
    min: 1,
    max: 50,
    step: 1,
    headingText: "",
    headingLevel: "h2",
  },
  {
    id: "t3",
    type: "number",
    label: "Age",
    placeholder: "e.g. 25",
    required: true,
    defaultValue: "",
    options: [],
    min: 18,
    max: 120,
    step: 1,
    headingText: "",
    headingLevel: "h2",
  },
  {
    id: "t4",
    type: "email",
    label: "Email Address",
    placeholder: "e.g. john.doe@example.com",
    required: true,
    defaultValue: "",
    options: [],
    min: 1,
    max: 100,
    step: 1,
    headingText: "",
    headingLevel: "h2",
  },
  {
    id: "t5",
    type: "date",
    label: "Start Date",
    placeholder: "",
    required: true,
    defaultValue: "",
    options: [],
    min: 1,
    max: 5,
    step: 1,
    headingText: "",
    headingLevel: "h2",
  },
];

const initialRecords: SavedRecord[] = [
  {
    _id: "POL-01",
    _displayId: "POL-01",
    _timestamp: "07/08/2026, 11:15",
    _formName: "Policyholder Profile",
    _description: "General profile metrics for premium billing evaluation.",
    _startDate: "2026-07-01",
    _endDate: "2027-07-01",
    _status: "Active",
    _elements: templateElements,
    _categoryId: "CAT-BUSINESS-ENTITY",
    _categoryName: "BusinessEntity",
    _businessEntityTypeId: "TYPE-POLICY",
    _businessEntityTypeName: "Policy",
    "Full Name": "Vivek",
    "Age": "21",
    "Email Address": "vivekgote1544@gmail.com",
    "Start Date": "2004-04-15",
  },
];

const predefinedTemplates = [
  {
    id: "claim-template",
    name: "Claims Intake Template",
    desc: "Deploy verified default configurations for Claims.",
    type: "Claim" as const,
    elements: [
      { id: "c1", type: "heading", label: "", placeholder: "", required: false, defaultValue: "", options: [], min: 0, max: 0, step: 0, headingText: "Claim Incident Information", headingLevel: "h2" as const },
      { id: "c2", type: "text", label: "Claimant Full Name", placeholder: "e.g. John Doe", required: true, defaultValue: "", options: [], min: 1, max: 100, step: 1, headingText: "", headingLevel: "h2" as const },
      { id: "c3", type: "number", label: "Estimated Loss Amount", placeholder: "e.g. 5000", required: true, defaultValue: "", options: [], min: 0, max: 1000000, step: 100, headingText: "", headingLevel: "h2" as const },
      { id: "c4", type: "date", label: "Date of Occurrence", placeholder: "", required: true, defaultValue: "", options: [], min: 1, max: 5, step: 1, headingText: "", headingLevel: "h2" as const },
      { id: "c5", type: "select", label: "Claim Type", placeholder: "Select claim type...", required: true, defaultValue: "", options: ["Health", "Dental", "Vision"], min: 1, max: 5, step: 1, headingText: "", headingLevel: "h2" as const },
      { id: "c6", type: "textarea", label: "Accident Description", placeholder: "Provide incident details...", required: false, defaultValue: "", options: [], min: 1, max: 1000, step: 1, headingText: "", headingLevel: "h2" as const },
    ]
  },
  {
    id: "auto-policy-template",
    name: "Auto Insurance Policy",
    desc: "Standard personal auto liability policy setup.",
    type: "Policy" as const,
    elements: [
      { id: "a1", type: "heading", label: "", placeholder: "", required: false, defaultValue: "", options: [], min: 0, max: 0, step: 0, headingText: "Vehicle Information", headingLevel: "h2" as const },
      { id: "a2", type: "text", label: "Make & Model", placeholder: "e.g. Toyota Camry", required: true, defaultValue: "", options: [], min: 1, max: 100, step: 1, headingText: "", headingLevel: "h2" as const },
      { id: "a3", type: "number", label: "Year of Manufacture", placeholder: "e.g. 2022", required: true, defaultValue: "", options: [], min: 1990, max: 2027, step: 1, headingText: "", headingLevel: "h2" as const },
      { id: "a4", type: "text", label: "VIN Number", placeholder: "17-digit vehicle identification number", required: true, defaultValue: "", options: [], min: 17, max: 17, step: 1, headingText: "", headingLevel: "h2" as const },
      { id: "a5", type: "select", label: "Coverage Plan", placeholder: "Choose plan option", required: true, defaultValue: "", options: ["Basic Liability", "Comprehensive", "Premium Protection"], min: 1, max: 5, step: 1, headingText: "", headingLevel: "h2" as const },
    ]
  },
  {
    id: "life-policy-template",
    name: "Term Life Insurance",
    desc: "Term life coverage and beneficiary configuration.",
    type: "Policy" as const,
    elements: [
      { id: "l1", type: "heading", label: "", placeholder: "", required: false, defaultValue: "", options: [], min: 0, max: 0, step: 0, headingText: "Life Policy Setup", headingLevel: "h2" as const },
      { id: "l2", type: "text", label: "Beneficiary Full Name", placeholder: "e.g. Jane Doe", required: true, defaultValue: "", options: [], min: 1, max: 100, step: 1, headingText: "", headingLevel: "h2" as const },
      { id: "l3", type: "number", label: "Coverage Amount ($)", placeholder: "e.g. 250000", required: true, defaultValue: "", options: [], min: 10000, max: 10000000, step: 5000, headingText: "", headingLevel: "h2" as const },
      { id: "l4", type: "date", label: "Policy Effective Date", placeholder: "", required: true, defaultValue: "", options: [], min: 1, max: 5, step: 1, headingText: "", headingLevel: "h2" as const },
      { id: "l5", type: "toggle", label: "Medical Examination Completed", placeholder: "", required: true, defaultValue: "", options: [], min: 1, max: 5, step: 1, headingText: "", headingLevel: "h2" as const },
    ]
  }
];

export default function Entities() {
  const [records, setRecords] = useState<SavedRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const getNextSchemaId = (type: "Policy" | "Claim" | "Institution" | "Person") => {
    const prefix = {
      Policy: "POL",
      Claim: "CLM",
      Institution: "INS",
      Person: "PER",
    }[type];
    const matching = records.filter((r) => r._businessEntityTypeName === type);
    let maxSeq = 0;
    matching.forEach((r) => {
      const parts = r._id.split("-");
      if (parts.length === 2 && parts[0] === prefix) {
        const seq = parseInt(parts[1], 10);
        if (!isNaN(seq) && seq > maxSeq) {
          maxSeq = seq;
        }
      }
    });
    const nextSeq = maxSeq + 1;
    const formattedSeq = nextSeq < 10 ? `0${nextSeq}` : `${nextSeq}`;
    return `${prefix}-${formattedSeq}`;
  };

  // Fetch Form Submissions (Records) from Postgres Database on Component mount
  useEffect(() => {
    fetch("/api/formrecords")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load records");
        return res.json();
      })
      .then((data: any[]) => {
        const prefixes = {
          Policy: "POL",
          Claim: "CLM",
          Institution: "INS",
          Person: "PER",
        };

        const mapped = data.map((item) => {
          // Since the whole record payload is in FormDataPayload, we unpack it
          const payload = item.formDataPayload || {};
          let bTypeName = payload._businessEntityTypeName || "Policy";
          if (bTypeName === "Policies") bTypeName = "Policy";
          if (bTypeName === "Claims") bTypeName = "Claim";

          // Format timestamp from database cleanly: DD/MM/YYYY, HH:MM
          let formattedTime = payload._timestamp || new Date().toLocaleString();
          if (item.timestamp) {
            const d = new Date(item.timestamp);
            if (!isNaN(d.getTime())) {
              const day = String(d.getDate()).padStart(2, "0");
              const month = String(d.getMonth() + 1).padStart(2, "0");
              const year = d.getFullYear();
              const hours = String(d.getHours()).padStart(2, "0");
              const minutes = String(d.getMinutes()).padStart(2, "0");
              formattedTime = `${day}/${month}/${year}, ${hours}:${minutes}`;
            }
          }

          // Resolve display ID
          let displayId = payload._displayId;
          if (!displayId) {
            const prefix = prefixes[bTypeName as keyof typeof prefixes];
            if (payload._id && payload._id.startsWith(prefix + "-")) {
              displayId = payload._id;
            }
          }

          return {
            _id: item.id, // Keep the Guid as the ID
            dbGuid: item.id,
            _elements: payload._elements || [],
            _categoryId: payload._categoryId || "CAT-BUSINESS-ENTITY",
            _categoryName: payload._categoryName || "BusinessEntity",
            _businessEntityTypeId: payload._businessEntityTypeId || "TYPE-POLICY",
            _businessEntityTypeName: bTypeName,
            ...payload,
            _displayId: displayId,
            _timestamp: formattedTime,
            timestamp: item.timestamp || payload.timestamp,
          } as SavedRecord;
        });

        // Chronologically assign sequence IDs to those missing a displayId
        const sorted = [...mapped].sort((a, b) => {
          const tA = a.timestamp || a._timestamp || "";
          const tB = b.timestamp || b._timestamp || "";
          return new Date(tA).getTime() - new Date(tB).getTime();
        });

        const counters = {
          Policy: 0,
          Claim: 0,
          Institution: 0,
          Person: 0,
        };

        sorted.forEach((rec) => {
          const type = rec._businessEntityTypeName as keyof typeof counters;
          const prefix = prefixes[rec._businessEntityTypeName as keyof typeof prefixes] || "SCH";
          if (!rec._displayId) {
            if (counters[type] !== undefined) {
              counters[type]++;
              const seq = counters[type] < 10 ? `0${counters[type]}` : `${counters[type]}`;
              rec._displayId = `${prefix}-${seq}`;
            } else {
              rec._displayId = rec._id;
            }
          } else {
            // Update counter to max sequence parsed
            const parts = rec._displayId.split("-");
            if (parts.length === 2 && parts[0] === prefix) {
              const seqNum = parseInt(parts[1], 10);
              if (!isNaN(seqNum) && seqNum > counters[type]) {
                counters[type] = seqNum;
              }
            }
          }
        });

        setRecords(sorted);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Could not fetch entity records from the server.");
      })
      .finally(() => setLoading(false));
  }, []);
  const [viewMode, setViewMode] = useState<"list" | "edit">("list");
  const [editingRecordId, setEditingRecordId] = useState<string | null>(null);

  // Creation dialog metadata state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createStep, setCreateStep] = useState<"options" | "templates" | "copy" | "upload">("options");
  const [newFormName, setNewFormName] = useState("");
  const [newFormDesc, setNewFormDesc] = useState("");
  const [newStartDate, setNewStartDate] = useState("");
  const [newEndDate, setNewEndDate] = useState("");
  const [newBusinessType, setNewBusinessType] = useState<"Policy" | "Claim" | "Institution" | "Person">("Policy");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");

  const handleOpenCreateDialog = () => {
    setIsCreateOpen(true);
    setCreateStep("options");
    setNewFormName("");
    setNewFormDesc("");
    setNewStartDate("");
    setNewEndDate("");
  };

  const handleCancelWithConfirm = (action: () => void) => {
    const hasUnsavedChanges = !!(formName || elements.length > 0);
    if (hasUnsavedChanges) {
      if (confirm("You have some unchanged changes you want to go back")) {
        action();
      }
    } else {
      action();
    }
  };

  const filteredRecords = useMemo(() => {
    return records.filter((rec) => {
      if (typeFilter === "ALL") return true;
      return rec._businessEntityTypeName === typeFilter;
    });
  }, [records, typeFilter]);

  // Sub-dialogs states
  const [isCopySelectOpen, setIsCopySelectOpen] = useState(false);
  const [copySourceRecordId, setCopySourceRecordId] = useState("");
  const [isUploadSelectOpen, setIsUploadSelectOpen] = useState(false);
  const [uploadedElements, setUploadedElements] = useState<FormElement[]>([]);

  // Canvas builder states
  const [formName, setFormName] = useState("");
  const [elements, setElements] = useState<FormElement[]>([]);
  const [formValues, setFormValues] = useState<Record<string, any>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"builder" | "preview">("builder");

  const [activeRecordJson, setActiveRecordJson] = useState<any | null>(null);

  // Drag states
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [isDragOverCanvas, setIsDragOverCanvas] = useState(false);

  const selectedElement = useMemo(() => {
    return elements.find((el) => el.id === selectedId) || null;
  }, [elements, selectedId]);

  const activeRecord = useMemo(() => {
    return records.find((r) => r._id === editingRecordId) || null;
  }, [records, editingRecordId]);

  const [optionsText, setOptionsText] = useState("");

  useEffect(() => {
    if (selectedElement) {
      setOptionsText(selectedElement.options.join(", "));
    } else {
      setOptionsText("");
    }
  }, [selectedId]);

  // Clean JSON logic to only show non-metadata submitted fields
  const jsonToDisplay = useMemo(() => {
    if (!activeRecordJson) return null;
    const clean: Record<string, any> = {};
    Object.keys(activeRecordJson).forEach((key) => {
      if (!key.startsWith("_")) {
        clean[key] = activeRecordJson[key];
      }
    });
    return clean;
  }, [activeRecordJson]);

  // Actions for Records Master list
  const handleStartEdit = (record: SavedRecord) => {
    setEditingRecordId(record._id);
    setFormName(record._formName);
    setElements(record._elements || []);
    setSelectedId(null);
    setActiveTab("builder");

    // Fetch values back to form builder inputs
    const values: Record<string, any> = {};
    Object.keys(record).forEach((key) => {
      if (!key.startsWith("_")) {
        values[key] = record[key];
      }
    });
    setFormValues(values);

    setViewMode("edit");
  };

  const createRecordOnBackend = async (newRec: SavedRecord) => {
    try {
      const backendPayload = {
        formDataPayload: newRec
      };
      const res = await fetch("/api/formrecords", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(backendPayload)
      });
      if (!res.ok) throw new Error("Failed to save to database");
      const created = await res.json();
      
      const dbRec = {
        ...newRec,
        _id: created.id,
        dbGuid: created.id,
        _displayId: newRec._displayId || newRec._id,
      };

      setRecords((prev) => [dbRec, ...prev]);
      toast.success(`Record "${newRec._formName}" saved to database!`);
      handleStartEdit(dbRec);
    } catch (err) {
      console.error(err);
      toast.error("Failed to save record to database.");
      // Fallback
      setRecords((prev) => [newRec, ...prev]);
      handleStartEdit(newRec);
    }
  };

  const handleToggleStatus = async (id: string, newStatus: "Active" | "Terminated") => {
    const rec = records.find((r) => r._id === id);
    if (!rec) return;

    const dbGuid = rec.dbGuid || id;
    const updatedRec = {
      ...rec,
      _status: newStatus
    };

    const backendPayload = {
      formDataPayload: updatedRec
    };

    try {
      const res = await fetch(`/api/formrecords/${dbGuid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(backendPayload)
      });
      if (!res.ok) throw new Error("Status update failed");

      setRecords((prev) =>
        prev.map((r) => (r._id === id ? { ...r, _status: newStatus } : r))
      );
      toast.success(`Record status changed to ${newStatus}`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status on server.");
    }
  };

  const handleDeleteRecord = async (id: string) => {
    if (confirm("Are you sure you want to delete this record?")) {
      const rec = records.find((r) => r._id === id);
      const dbGuid = rec?.dbGuid || id;

      try {
        const res = await fetch(`/api/formrecords/${dbGuid}`, {
          method: "DELETE"
        });
        if (!res.ok) throw new Error("Delete failed");

        setRecords((prev) => prev.filter((r) => r._id !== id));
        toast.success("Record deleted from database.");
      } catch (err) {
        console.error(err);
        toast.error("Failed to delete record from database.");
      }
    }
  };

  // Dialog-based metadata options trigger
  const handleCreateOptionClick = (method: "blank" | "template" | "copy" | "upload") => {
    if (!newFormName.trim()) {
      toast.error("Form Name is required");
      return;
    }
    if (!newStartDate) {
      toast.error("Start Date is required");
      return;
    }
    if (!newEndDate) {
      toast.error("End Date is required");
      return;
    }
    if (newStartDate > newEndDate) {
      toast.error("Start Date cannot be later than End Date");
      return;
    }

    if (method === "blank") {
      executeCreateRecord(newFormName, newBusinessType, []);
    } else if (method === "template") {
      executeCreateRecord(newFormName, newBusinessType, templateElements);
    } else if (method === "copy") {
      if (records.length === 0) {
        toast.error("No existing records to copy from");
        return;
      }
      setCopySourceRecordId(records[0]._id);
      setIsCreateOpen(false);
      setIsCopySelectOpen(true);
    } else if (method === "upload") {
      setUploadedElements([]);
      setIsCreateOpen(false);
      setIsUploadSelectOpen(true);
    }
  };

  const executeCreateRecord = (
    name: string,
    businessType: "Policy" | "Claim" | "Institution" | "Person",
    elementsToUse: FormElement[],
    description = "New entity metadata schema.",
    copyOfId?: string
  ) => {
    const newId = getNextSchemaId(businessType);
    const businessTypeIds = {
      Policy: "TYPE-POLICY",
      Claim: "TYPE-CLAIM",
      Institution: "TYPE-INSTITUTION",
      Person: "TYPE-PERSON",
    };
    const newRec: SavedRecord = {
      _id: newId,
      _displayId: newId,
      _timestamp: new Date().toLocaleString(),
      _formName: name.trim(),
      _description: description.trim(),
      _startDate: new Date().toISOString().split("T")[0],
      _endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      _status: "Active",
      _elements: elementsToUse,
      _categoryId: "CAT-BUSINESS-ENTITY",
      _categoryName: "BusinessEntity",
      _businessEntityTypeId: businessTypeIds[businessType],
      _businessEntityTypeName: businessType,
      _copyOfSchemaId: copyOfId,
    };

    createRecordOnBackend(newRec);

    setIsCreateOpen(false);
    setIsCopySelectOpen(false);
    setIsUploadSelectOpen(false);
    setNewFormName("");
    setNewFormDesc("");
    setNewStartDate("");
    setNewEndDate("");
    setNewBusinessType("Policy");
  };

  const handleConfirmCopyCreate = (sourceRecId: string) => {
    const source = records.find((r) => r._id === sourceRecId);
    if (!source) {
      toast.error("Source record not found");
      return;
    }
    executeCreateRecord(
      "",
      source._businessEntityTypeName as any,
      source._elements,
      source._description,
      source._displayId || source._id
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (Array.isArray(json)) {
          setUploadedElements(json);
          toast.success(`Successfully parsed ${json.length} attributes from file!`);
        } else if (json && Array.isArray(json.elements)) {
          setUploadedElements(json.elements);
          toast.success(`Successfully parsed ${json.elements.length} attributes from file!`);
        } else {
          toast.error("JSON must contain an array of fields.");
        }
      } catch (err) {
        toast.error("Failed to parse JSON file.");
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmUploadCreate = (fileName: string) => {
    if (uploadedElements.length === 0) {
      toast.error("Please upload a valid JSON schema file first.");
      return;
    }
    executeCreateRecord(
      fileName.replace(/\.[^/.]+$/, "") || "Imported Form Layout",
      newBusinessType,
      uploadedElements,
      "Uploaded layout template."
    );
  };

  // Drag and Drop Helpers
  const handleDragStartPalette = (e: React.DragEvent, type: string) => {
    e.dataTransfer.setData("source", "palette");
    e.dataTransfer.setData("type", type);
  };

  const handleDragStartCanvas = (e: React.DragEvent, index: number) => {
    e.dataTransfer.setData("source", "canvas");
    e.dataTransfer.setData("index", String(index));
    setDraggedIndex(index);
  };

  const handleDragOverCanvas = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOverCanvas(true);
  };

  const handleDragLeaveCanvas = () => {
    setIsDragOverCanvas(false);
  };

  const handleDropCanvas = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOverCanvas(false);
    const source = e.dataTransfer.getData("source");

    if (source === "palette") {
      const type = e.dataTransfer.getData("type");
      const defaultLabels: Record<string, string> = {
        text: "Full Name",
        number: "Age",
        email: "Email Address",
        date: "Start Date",
        textarea: "Description",
        select: "Plan Choice",
        radio: "Coverage Level",
        checkbox: "Add-ons Selection",
        slider: "Urgency Slider",
        rating: "Rating Feedback",
        toggle: "Accept Terms",
        color: "Brand Theme Color",
        file: "Attachment",
        divider: "Divider",
        heading: "Primary Details Section",
      };

      const defaultPlaceholders: Record<string, string> = {
        text: "e.g. John Doe",
        number: "e.g. 25",
        email: "e.g. email@domain.com",
        textarea: "Provide details...",
        select: "Choose coverage plan",
      };

      const newElement: FormElement = {
        id: String(Date.now()),
        type,
        label: defaultLabels[type] || "New Field",
        placeholder: defaultPlaceholders[type] || "",
        required: false,
        defaultValue: "",
        options:
          type === "select" || type === "radio" || type === "checkbox"
            ? ["Option 1", "Option 2", "Option 3"]
            : [],
        min: type === "slider" ? 0 : 1,
        max: type === "slider" ? 100 : 5,
        step: 1,
        headingText: type === "heading" ? "Primary Details Section" : "",
        headingLevel: "h2",
        gridWidth: 12,
      };

      const updated = [...elements, newElement];
      setElements(updated);
      setSelectedId(newElement.id);

      // Instantly sync to records
      if (editingRecordId) {
        setRecords((prev) =>
          prev.map((rec) =>
            rec._id === editingRecordId ? { ...rec, _elements: updated } : rec
          )
        );
      }
      toast.success(`Added ${newElement.label} to canvas.`);
    } else if (source === "canvas" && draggedIndex !== null) {
      const targetIndex = elements.length - 1;
      reorderElements(draggedIndex, targetIndex);
    }
    setDraggedIndex(null);
  };

  const handleDropCanvasItem = (e: React.DragEvent, targetIndex: number) => {
    e.stopPropagation();
    e.preventDefault();
    const source = e.dataTransfer.getData("source");

    if (source === "canvas" && draggedIndex !== null) {
      reorderElements(draggedIndex, targetIndex);
    }
    setDraggedIndex(null);
  };

  const reorderElements = (from: number, to: number) => {
    const list = [...elements];
    const [removed] = list.splice(from, 1);
    list.splice(to, 0, removed);
    setElements(list);

    if (editingRecordId) {
      setRecords((prev) =>
        prev.map((rec) =>
          rec._id === editingRecordId ? { ...rec, _elements: list } : rec
        )
      );
    }
  };

  // Canvas Actions
  const handleDuplicate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const el = elements.find((e) => e.id === id);
    if (!el) return;

    const dup: FormElement = {
      ...el,
      id: String(Date.now() + Math.random()),
      label: `${el.label} (Copy)`,
    };

    const idx = elements.findIndex((e) => e.id === id);
    const list = [...elements];
    list.splice(idx + 1, 0, dup);
    setElements(list);

    if (editingRecordId) {
      setRecords((prev) =>
        prev.map((rec) =>
          rec._id === editingRecordId ? { ...rec, _elements: list } : rec
        )
      );
    }
    toast.success("Element duplicated.");
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const list = elements.filter((el) => el.id !== id);
    setElements(list);
    if (selectedId === id) setSelectedId(null);

    if (editingRecordId) {
      setRecords((prev) =>
        prev.map((rec) =>
          rec._id === editingRecordId ? { ...rec, _elements: list } : rec
        )
      );
    }
    toast.error("Element removed from form.");
  };

  const updateSelectedElement = (key: keyof FormElement, val: any) => {
    if (!selectedId) return;
    const list = elements.map((el) => (el.id === selectedId ? { ...el, [key]: val } : el));
    setElements(list);

    if (editingRecordId) {
      setRecords((prev) =>
        prev.map((rec) =>
          rec._id === editingRecordId ? { ...rec, _elements: list } : rec
        )
      );
    }
  };

  const clearCanvas = () => {
    if (confirm("Are you sure you want to clear the form builder canvas?")) {
      setElements([]);
      setSelectedId(null);
      if (editingRecordId) {
        setRecords((prev) =>
          prev.map((rec) =>
            rec._id === editingRecordId ? { ...rec, _elements: [] } : rec
          )
        );
      }
      toast.info("Canvas cleared.");
    }
  };

  const handleFormNameChange = (nameStr: string) => {
    setFormName(nameStr);
    if (editingRecordId) {
      setRecords((prev) =>
        prev.map((rec) =>
          rec._id === editingRecordId ? { ...rec, _formName: nameStr } : rec
        )
      );
    }
  };

  const handleEntityTypeChange = (typeVal: "Policy" | "Claim" | "Institution" | "Person") => {
    if (editingRecordId) {
      const businessTypeIds = {
        Policy: "TYPE-POLICY",
        Claim: "TYPE-CLAIM",
        Institution: "TYPE-INSTITUTION",
        Person: "TYPE-PERSON",
      };
      setRecords((prev) =>
        prev.map((rec) =>
          rec._id === editingRecordId
            ? {
                ...rec,
                _businessEntityTypeName: typeVal,
                _businessEntityTypeId: businessTypeIds[typeVal],
              }
            : rec
        )
      );
    }
  };

  const handleValueChange = (label: string, val: any) => {
    const updated = { ...formValues, [label]: val };
    setFormValues(updated);

    if (editingRecordId) {
      setRecords((prev) =>
        prev.map((rec) =>
          rec._id === editingRecordId ? { ...rec, ...updated } : rec
        )
      );
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRecordId) return;

    const rec = records.find((r) => r._id === editingRecordId);
    if (!rec) return;

    const timestamp = new Date().toLocaleString();
    const updatedRec = {
      ...rec,
      _timestamp: timestamp,
      ...formValues,
      _elements: elements // Sync current elements from the builder canvas
    };

    const dbGuid = rec.dbGuid || editingRecordId;
    const backendPayload = {
      formDataPayload: updatedRec
    };

    try {
      const res = await fetch(`/api/formrecords/${dbGuid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(backendPayload)
      });
      if (!res.ok) throw new Error("Form submission failed");

      setRecords((prev) =>
        prev.map((r) =>
          r._id === editingRecordId ? updatedRec : r
        )
      );

      toast.success("Record submitted and saved successfully to database!");
      setViewMode("list");
    } catch (err) {
      console.error(err);
      toast.error("Failed to save submission to database.");
    }
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:gap-8 text-left">
      {/* -------------------- 1. MASTER SAVED RECORDS VIEW (LANDING PAGE) -------------------- */}
      {viewMode === "list" && (
        <div className="flex flex-col gap-6 align-start">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-4">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl flex items-center gap-2">
                <Database className="h-7 w-7 text-primary" />
                Business Entities Schemas
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Manage and design schema attributes for Policies, Claims, Institutions, and Persons.
              </p>
            </div>

            <Button
              onClick={handleOpenCreateDialog}
              className="gap-2 self-start sm:self-auto bg-primary hover:bg-primary/95 text-primary-foreground font-bold shadow-md transition-all duration-200"
            >
              <Plus className="h-4 w-4" />
              Create New Record
            </Button>
          </div>

          {/* Filtering tabs */}
          <div className="flex flex-wrap gap-2 border-b pb-2">
            {["ALL", "Policy", "Claim", "Institution", "Person"].map((type) => (
              <Button
                key={type}
                variant={typeFilter === type ? "default" : "outline"}
                onClick={() => setTypeFilter(type)}
                className="text-xs font-bold rounded-lg h-9 px-4 transition-all duration-200"
              >
                {type === "ALL" ? "All Business Types" : type}
              </Button>
            ))}
          </div>

          <Card className="shadow-sm overflow-hidden border">
            <CardContent className="p-0">
              <div className="overflow-x-auto w-full">
                <Table className="min-w-[900px] w-full table-fixed">
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-b">
                      <TableHead className="font-bold text-xs uppercase text-foreground w-[110px] pl-6 py-3">Schema ID</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-foreground w-[180px] py-3">Schema Name</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-foreground w-[160px] py-3">Business Type</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-foreground w-[140px] py-3">Saved Date</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-foreground w-[100px] text-center py-3 whitespace-nowrap">Attributes</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-foreground w-[90px] text-center py-3">Status</TableHead>
                      <TableHead className="font-bold text-xs uppercase text-foreground w-[320px] text-right pr-6 py-3">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRecords.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                          No schemas found matching selected criteria.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredRecords.map((rec) => (
                        <TableRow key={rec._id} className="hover:bg-muted/5 group border-b">
                          <TableCell className="align-middle pl-6 py-3 font-mono text-xs">
                            <button
                              type="button"
                              onClick={() => handleStartEdit(rec)}
                              className="font-bold text-primary hover:underline hover:text-primary/90 text-left transition-colors"
                            >
                              #{rec._displayId || rec._id}
                            </button>
                          </TableCell>
                          <TableCell className="align-middle py-3">
                            <button
                              type="button"
                              onClick={() => handleStartEdit(rec)}
                              className="font-bold text-sm text-foreground hover:text-primary hover:underline text-left transition-colors"
                            >
                              {rec._formName}
                            </button>
                          </TableCell>
                          <TableCell className="align-middle py-3">
                            <div className="flex flex-col text-left">
                              <span className="font-bold text-sm text-foreground">
                                {rec._businessEntityTypeName}
                              </span>
                              <span className="text-[10px] font-mono text-muted-foreground mt-0.5">
                                {rec._businessEntityTypeId}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground align-middle py-3">
                            {rec._timestamp}
                          </TableCell>
                          <TableCell className="text-center align-middle py-3">
                            <Badge variant="secondary" className="font-semibold text-[10px] bg-muted border-border">
                              {(rec._elements || []).length} attributes
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center align-middle py-3">
                            <Badge
                              className={cn(
                                "font-bold uppercase tracking-wider text-[9px] px-1.5 py-0.5 leading-none",
                                rec._status === "Active"
                                  ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                                  : "bg-neutral-500/10 text-neutral-600 border-neutral-500/20"
                              )}
                            >
                              {rec._status}
                            </Badge>
                          </TableCell>
                          <TableCell className="align-middle text-right pr-6 py-3">
                            <div className="flex items-center justify-end gap-1.5">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setActiveRecordJson(rec)}
                                className="h-8 rounded-lg text-xs gap-1 font-semibold hover:border-primary/20 hover:bg-primary/5 hover:text-primary"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                View JSON Data
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleStartEdit(rec)}
                                className="h-8 rounded-lg text-xs gap-1 font-semibold hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                                Edit
                              </Button>

                              {rec._status === "Active" ? (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleToggleStatus(rec._id, "Terminated")}
                                  className="h-8 rounded-lg text-xs gap-1 font-semibold hover:border-destructive/30 hover:bg-destructive/5 hover:text-destructive text-neutral-600 border-border"
                                >
                                  <Ban className="h-3.5 w-3.5 text-neutral-500" />
                                  Terminate
                                </Button>
                              ) : (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleToggleStatus(rec._id, "Active")}
                                  className="h-8 rounded-lg text-xs gap-1 font-semibold hover:border-emerald-300 hover:bg-emerald-50/40 hover:text-emerald-600 text-neutral-500 border-border"
                                >
                                  <Play className="h-3.5 w-3.5 text-emerald-500" />
                                  Activate
                                </Button>
                              )}

                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDeleteRecord(rec._id)}
                                className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive rounded-lg"
                                title="Delete Record"
                              >
                                <Trash2 className="h-4 w-4" />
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
        </div>
      )}

      {/* -------------------- 2. FORM BUILDER & LIVE PREVIEW SCREEN -------------------- */}
      {viewMode === "edit" && editingRecordId && (
        <div className="flex flex-col gap-6 sm:gap-8 animate-fade-in">
          {/* Top Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-4">
            <div className="flex flex-col gap-1 align-start text-left">
              <div className="flex items-center gap-2.5 flex-wrap">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCancelWithConfirm(() => setViewMode("list"))}
                  className="rounded-lg h-8 px-2 text-xs font-semibold gap-1"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to List
                </Button>
                <div className="h-4 w-px bg-border" />
                <h1 className="text-xl font-extrabold tracking-tight text-foreground flex items-center gap-1.5">
                  {formName || "Untitled Template"}
                </h1>
                <Badge className="font-mono text-[9px] font-bold px-1.5 py-0.5 uppercase tracking-wider bg-primary/10 text-primary border-primary/20">
                  #{editingRecordId}
                </Badge>
                {activeRecord?._copyOfSchemaId && (
                  <Badge variant="outline" className="font-mono text-[9px] font-semibold px-1.5 py-0.5 uppercase tracking-wider bg-neutral-100 text-neutral-600 border-neutral-200">
                    Ref: #{activeRecord._copyOfSchemaId}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground sm:ml-12 mt-1">
                Configure attributes and submit entries directly on the Form Canvas.
              </p>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              {/* Tab Selector buttons */}
              <div className="flex bg-muted/60 p-1 rounded-xl gap-0.5 border">
                <Button
                  variant={activeTab === "builder" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab("builder")}
                  className="rounded-lg font-bold gap-1.5 text-xs h-8"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Builder Canvas
                </Button>
                <Button
                  variant={activeTab === "preview" ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab("preview")}
                  className="rounded-lg font-bold gap-1.5 text-xs h-8"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview Form
                </Button>
              </div>
            </div>
          </div>

          {/* Schema Metadata config section (Image 3) */}
          {activeTab === "builder" && (
            <Card className="shadow-sm border border-border/80 bg-card">
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                  {/* Schema Template Name */}
                  <div className="flex flex-col gap-2.5">
                    <Label htmlFor="builderFormName" className="font-extrabold text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                      Schema Template Name <span className="text-destructive font-bold">*</span>
                    </Label>
                    <Input
                      id="builderFormName"
                      value={formName}
                      onChange={(e) => handleFormNameChange(e.target.value)}
                      placeholder="Enter template name..."
                      required
                      className="font-semibold text-sm h-10 rounded-lg border-input bg-background"
                    />
                  </div>

                  {/* Entity Type */}
                  <div className="flex flex-col gap-2.5">
                    <Label htmlFor="builderEntityType" className="font-extrabold text-xs text-muted-foreground uppercase tracking-wider">
                      Entity Type
                    </Label>
                    <Select
                      value={activeRecord?._businessEntityTypeName || "Policy"}
                      onValueChange={(val) => handleEntityTypeChange(val as any)}
                    >
                      <SelectTrigger id="builderEntityType" className="rounded-lg h-10 border-input bg-background font-semibold text-sm">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover text-popover-foreground border shadow-md rounded-lg">
                        <SelectItem value="Policy">Policy</SelectItem>
                        <SelectItem value="Claim">Claim</SelectItem>
                        <SelectItem value="Institution">Institution</SelectItem>
                        <SelectItem value="Person">Person</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Version */}
                  <div className="flex flex-col gap-2.5">
                    <Label htmlFor="builderVersion" className="font-extrabold text-xs text-muted-foreground uppercase tracking-wider">
                      Version
                    </Label>
                    <Input
                      id="builderVersion"
                      value="1.0.0"
                      readOnly
                      disabled
                      className="font-mono text-sm h-10 rounded-lg border-input bg-muted/50 cursor-not-allowed select-none text-muted-foreground"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Builder Tab */}
          {activeTab === "builder" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Controls Palette - 3 cols */}
              <Card className="lg:col-span-3 shadow-sm h-[calc(100vh-16rem)] overflow-y-auto sticky top-24">
                <CardHeader className="py-4 border-b">
                  <CardTitle className="text-sm font-extrabold text-foreground uppercase tracking-wider">
                    Controls Palette
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-3 flex flex-col gap-4 text-left">
                  {/* Input elements group */}
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
                      Inputs
                    </p>
                    <div className="grid grid-cols-1 gap-1.5">
                      {controls
                        .filter((c) => c.category === "input")
                        .map((item) => (
                          <div
                            key={item.type}
                            draggable
                            onDragStart={(e) =>
                              handleDragStartPalette(e, item.type)
                            }
                            className="flex items-center gap-3 rounded-lg border border-border bg-card/60 px-3 py-2 text-xs font-semibold text-foreground/80 cursor-grab hover:bg-muted hover:border-muted-foreground/30 active:cursor-grabbing transition-all select-none group"
                          >
                            <div className="text-muted-foreground group-hover:text-primary transition-colors">
                              <item.icon className="h-4 w-4" />
                            </div>
                            <span className="truncate">{item.label}</span>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Layout Elements group */}
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
                      Layout
                    </p>
                    <div className="grid grid-cols-1 gap-1.5">
                      {controls
                        .filter((c) => c.category === "layout")
                        .map((item) => (
                          <div
                            key={item.type}
                            draggable
                            onDragStart={(e) =>
                              handleDragStartPalette(e, item.type)
                            }
                            className="flex items-center gap-3 rounded-lg border border-border bg-card/60 px-3 py-2 text-xs font-semibold text-foreground/80 cursor-grab hover:bg-muted hover:border-muted-foreground/30 active:cursor-grabbing transition-all select-none group"
                          >
                            <div className="text-muted-foreground group-hover:text-primary transition-colors">
                              <item.icon className="h-4 w-4" />
                            </div>
                            <span className="truncate">{item.label}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Form Canvas Area - 6 cols */}
              <div className="lg:col-span-6 flex flex-col gap-4">

                <div className="flex items-center justify-between mt-1">
                  <h2 className="text-md font-bold text-foreground flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Form Canvas & Live Preview Layout
                  </h2>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={clearCanvas}
                      disabled={elements.length === 0}
                      type="button"
                    >
                      Clear Canvas
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab("preview")}
                      type="button"
                      className="gap-1.5"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Preview Form
                    </Button>
                  </div>
                </div>

                {/* Drop canvas container containing live inputs and submit buttons */}
                <form onSubmit={handleFormSubmit}>
                  <div
                    onDragOver={handleDragOverCanvas}
                    onDragLeave={handleDragLeaveCanvas}
                    onDrop={handleDropCanvas}
                    className={cn(
                      "border-2 border-dashed rounded-2xl p-6 min-h-[50vh] grid grid-cols-12 gap-5 transition-all duration-200 items-start content-start",
                      isDragOverCanvas
                        ? "border-primary bg-primary/5 ring-4 ring-primary/5"
                        : "border-border bg-card/40"
                    )}
                  >
                    {elements.length === 0 ? (
                      <div className="flex flex-col items-center justify-center flex-1 py-12 text-center text-muted-foreground col-span-12">
                        <div className="mb-4 rounded-full bg-muted p-4">
                          <Database className="h-8 w-8 text-muted-foreground/60" />
                        </div>
                        <h3 className="font-bold text-foreground">Canvas is empty</h3>
                        <p className="text-xs max-w-[280px] mt-1">
                          Drag and drop controls from the left palette to build the layout.
                        </p>
                      </div>
                    ) : (
                      elements.map((el, index) => {
                        const itemControl = controls.find((c) => c.type === el.type);
                        const Icon = itemControl ? itemControl.icon : TextCursorInput;

                        return (
                          <div
                            key={el.id}
                            draggable
                            onDragStart={(e) => handleDragStartCanvas(e, index)}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => handleDropCanvasItem(e, index)}
                            onClick={() => setSelectedId(el.id)}
                            className={cn(
                              "group relative border rounded-xl p-4 bg-card cursor-grab hover:shadow-md transition-all select-none flex flex-col gap-2 text-left",
                              el.gridWidth === 6
                                ? "col-span-12 lg:col-span-6"
                                : el.gridWidth === 4
                                ? "col-span-12 lg:col-span-4"
                                : el.gridWidth === 3
                                ? "col-span-12 lg:col-span-3"
                                : "col-span-12",
                              selectedId === el.id
                                ? "border-primary ring-2 ring-primary/10 shadow"
                                : "border-border hover:border-muted-foreground/30"
                            )}
                          >
                            {/* Combined Drag, Label, and Type Row */}
                            {el.type === "heading" || el.type === "divider" ? (
                              <div className="flex items-center justify-between w-full gap-2 border-b pb-2 mb-1">
                                <div className="flex items-center gap-2">
                                  <GripVertical className="h-3.5 w-3.5 text-muted-foreground/35 cursor-grab shrink-0" />
                                  <Icon className="h-4 w-4 text-muted-foreground/60 shrink-0" />
                                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                                    {itemControl?.label || el.type}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                  <button
                                    type="button"
                                    onClick={(e) => handleDuplicate(el.id, e)}
                                    className="text-muted-foreground hover:text-foreground p-1 animate-fade-in"
                                    title="Duplicate"
                                  >
                                    <Copy className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={(e) => handleDelete(el.id, e)}
                                    className="text-destructive hover:text-destructive p-1 animate-fade-in"
                                    title="Delete"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between w-full gap-2 mb-1.5">
                                <div className="flex items-center gap-2 flex-1 min-w-0">
                                  <GripVertical className="h-3.5 w-3.5 text-muted-foreground/35 cursor-grab shrink-0" />
                                  <Icon className="h-4 w-4 text-muted-foreground/60 shrink-0" />
                                  <Label className="font-semibold text-foreground text-xs truncate">
                                    {el.label}
                                    {el.required && <span className="text-destructive ml-0.5">*</span>}
                                  </Label>
                                </div>
                                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                  <button
                                    type="button"
                                    onClick={(e) => handleDuplicate(el.id, e)}
                                    className="text-muted-foreground hover:text-foreground p-1"
                                    title="Duplicate"
                                  >
                                    <Copy className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={(e) => handleDelete(el.id, e)}
                                    className="text-destructive hover:text-destructive p-1"
                                    title="Delete"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            )}

                            {/* Display of layout element vs standard form input elements */}
                            {el.type === "heading" ? (
                              <div className="py-2">
                                {el.headingLevel === "h1" && (
                                  <h1 className="text-xl font-extrabold text-foreground">
                                    {el.headingText || "Heading 1"}
                                  </h1>
                                )}
                                {el.headingLevel === "h2" && (
                                  <h2 className="text-lg font-bold text-foreground border-b pb-1">
                                    {el.headingText || "Heading 2"}
                                  </h2>
                                )}
                                {el.headingLevel === "h3" && (
                                  <h3 className="text-base font-bold text-foreground">
                                    {el.headingText || "Heading 3"}
                                  </h3>
                                )}
                              </div>
                            ) : el.type === "divider" ? (
                              <div className="h-px bg-border my-2 w-full" />
                            ) : (
                              <div className="flex flex-col gap-1.5">
                                {/* LIVE INTERACTIVE INPUTS ON BUILDER CANVAS */}
                                {el.type === "textarea" ? (
                                  <textarea
                                    placeholder={el.placeholder}
                                    required={el.required}
                                    value={formValues[el.label] || ""}
                                    onChange={(e) => handleValueChange(el.label, e.target.value)}
                                    className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                  />
                                ) : el.type === "select" ? (
                                  <Select
                                    value={formValues[el.label] || ""}
                                    onValueChange={(val) => handleValueChange(el.label, val)}
                                  >
                                    <SelectTrigger className="rounded-lg h-10 bg-background text-foreground">
                                      <SelectValue placeholder={el.placeholder || "Select option..."} />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {el.options.map((opt) => (
                                        <SelectItem key={opt} value={opt}>
                                          {opt}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                ) : el.type === "radio" ? (
                                  <div className="flex flex-col gap-2 mt-1">
                                    {el.options.map((opt) => (
                                      <label
                                        key={opt}
                                        className="flex items-center gap-2.5 text-sm cursor-pointer select-none"
                                      >
                                        <input
                                          type="radio"
                                          name={el.label}
                                          value={opt}
                                          checked={formValues[el.label] === opt}
                                          onChange={() => handleValueChange(el.label, opt)}
                                          className="h-4 w-4 text-primary focus:ring-primary border-muted"
                                        />
                                        <span className="text-foreground">{opt}</span>
                                      </label>
                                    ))}
                                  </div>
                                ) : el.type === "checkbox" ? (
                                  <div className="flex flex-col gap-2 mt-1">
                                    {el.options.map((opt) => {
                                      const checkedList = Array.isArray(formValues[el.label]) ? formValues[el.label] : [];
                                      const isChecked = checkedList.includes(opt);
                                      return (
                                        <label
                                          key={opt}
                                          className="flex items-center gap-2.5 text-sm cursor-pointer select-none"
                                        >
                                          <input
                                            type="checkbox"
                                            name={el.label}
                                            value={opt}
                                            checked={isChecked}
                                            onChange={(e) => {
                                              const nextChecked = e.target.checked
                                                ? [...checkedList, opt]
                                                : checkedList.filter((item: string) => item !== opt);
                                              handleValueChange(el.label, nextChecked);
                                            }}
                                            className="h-4 w-4 rounded text-primary focus:ring-primary border-muted"
                                          />
                                          <span className="text-foreground">{opt}</span>
                                        </label>
                                      );
                                    })}
                                  </div>
                                ) : el.type === "slider" ? (
                                  <div className="flex items-center gap-3 py-2">
                                    <span className="text-xs text-muted-foreground font-semibold">
                                      {el.min}
                                    </span>
                                    <input
                                      type="range"
                                      min={el.min}
                                      max={el.max}
                                      step={el.step}
                                      value={formValues[el.label] ?? el.min}
                                      onChange={(e) => handleValueChange(el.label, Number(e.target.value))}
                                      className="flex-1 accent-primary h-1 bg-muted rounded cursor-pointer"
                                    />
                                    <span className="text-xs text-muted-foreground font-semibold">
                                      {el.max}
                                    </span>
                                  </div>
                                ) : el.type === "rating" ? (
                                  <div className="flex gap-2 py-1">
                                    {Array.from({ length: el.max }).map((_, i) => {
                                      const ratingVal = i + 1;
                                      const isSelected = formValues[el.label] >= ratingVal;
                                      return (
                                        <button
                                          key={i}
                                          type="button"
                                          onClick={() => handleValueChange(el.label, ratingVal)}
                                          className="cursor-pointer select-none focus:outline-none"
                                        >
                                          <Star
                                            className={cn(
                                              "h-6 w-6 transition-all",
                                              isSelected
                                                ? "text-warning fill-warning"
                                                : "text-muted-foreground/35 fill-muted-foreground/10"
                                            )}
                                          />
                                        </button>
                                      );
                                    })}
                                  </div>
                                ) : el.type === "toggle" ? (
                                  <div className="py-1">
                                    <Switch
                                      checked={!!formValues[el.label]}
                                      onCheckedChange={(checked) => handleValueChange(el.label, checked)}
                                    />
                                  </div>
                                ) : el.type === "color" ? (
                                  <input
                                    type="color"
                                    value={formValues[el.label] || "#3b82f6"}
                                    onChange={(e) => handleValueChange(el.label, e.target.value)}
                                    className="h-10 w-20 border rounded-lg p-0.5 cursor-pointer bg-card"
                                  />
                                ) : el.type === "file" ? (
                                  <input
                                    type="file"
                                    required={el.required}
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      handleValueChange(el.label, file ? file.name : "");
                                    }}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm file:border-0 file:bg-transparent file:text-xs file:font-semibold text-foreground text-left"
                                  />
                                ) : (
                                  <Input
                                    type={el.type}
                                    placeholder={el.placeholder}
                                    required={el.required}
                                    value={formValues[el.label] || ""}
                                    onChange={(e) => handleValueChange(el.label, e.target.value)}
                                    className="rounded-lg h-10 bg-background text-foreground"
                                  />
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}

                  </div>
                </form>
              </div>

              {/* Properties Editor Panel - 3 cols */}
              <Card className="lg:col-span-3 shadow-sm h-[calc(100vh-16rem)] overflow-y-auto sticky top-24">
                <CardHeader className="py-4 border-b">
                  <CardTitle className="text-sm font-extrabold text-foreground uppercase tracking-wider">
                    PROPERTIES INSPECTOR
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 text-left">
                  {!selectedElement ? (
                    <div className="flex flex-col items-center justify-center text-center py-12 text-muted-foreground">
                      <Settings className="h-8 w-8 text-muted-foreground/40 mb-3" />
                      <p className="text-xs font-semibold">
                        Select a canvas element to configure its properties.
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-4">
                      {/* Attribute ID display */}
                      <div className="bg-muted/40 p-2 rounded-lg border text-left font-mono">
                        <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                          Attribute ID
                        </p>
                        <p className="text-[10px] font-bold text-foreground mt-0.5 truncate">
                          {selectedElement.id}
                        </p>
                      </div>

                      {/* Config based on element type */}
                      {selectedElement.type === "heading" ? (
                        <>
                          <div className="flex flex-col gap-1.5">
                            <Label htmlFor="headingText" className="font-bold text-xs">
                              Heading Text
                            </Label>
                            <Input
                              id="headingText"
                              value={selectedElement.headingText}
                              onChange={(e) =>
                                updateSelectedElement("headingText", e.target.value)
                              }
                              className="rounded-lg h-9 text-xs"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <Label htmlFor="headingLevel" className="font-bold text-xs">
                              Heading Level
                            </Label>
                            <Select
                              value={selectedElement.headingLevel}
                              onValueChange={(val) =>
                                updateSelectedElement("headingLevel", val)
                              }
                            >
                              <SelectTrigger className="rounded-lg h-9 text-xs">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="h1">H1 - Largest</SelectItem>
                                <SelectItem value="h2">H2 - Medium Header</SelectItem>
                                <SelectItem value="h3">H3 - Sub Heading</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </>
                      ) : selectedElement.type === "divider" ? (
                        <p className="text-xs text-muted-foreground text-center py-4">
                          No attributes available for divider.
                        </p>
                      ) : (
                        <>
                          {/* Label Input */}
                          <div className="flex flex-col gap-1.5">
                            <Label htmlFor="propLabel" className="font-bold text-xs">
                              Attribute Name
                            </Label>
                            <Input
                              id="propLabel"
                              value={selectedElement.label}
                              onChange={(e) =>
                                updateSelectedElement("label", e.target.value)
                              }
                              className="rounded-lg h-9 text-xs"
                            />
                          </div>

                          {/* Placeholder Input */}
                          {["text", "number", "email", "textarea", "select"].includes(
                            selectedElement.type
                          ) && (
                            <div className="flex flex-col gap-1.5">
                              <Label htmlFor="propPlaceholder" className="font-bold text-xs">
                                Placeholder Text
                              </Label>
                              <Input
                                id="propPlaceholder"
                                value={selectedElement.placeholder}
                                onChange={(e) =>
                                  updateSelectedElement("placeholder", e.target.value)
                                }
                                className="rounded-lg h-9 text-xs"
                              />
                            </div>
                          )}

                          {/* Options Config list */}
                          {["select", "radio", "checkbox"].includes(
                            selectedElement.type
                          ) && (
                            <div className="flex flex-col gap-1.5">
                              <Label htmlFor="propOptions" className="font-bold text-xs">
                                Options (Comma Separated)
                              </Label>
                              <textarea
                                id="propOptions"
                                rows={3}
                                value={optionsText}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setOptionsText(val);
                                  updateSelectedElement(
                                    "options",
                                    val
                                      .split(",")
                                      .map((s) => s.trim())
                                      .filter(Boolean)
                                  );
                                }}
                                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-xs ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              />
                            </div>
                          )}

                          {/* Numeric Limits min/max */}
                          {["number", "slider"].includes(selectedElement.type) && (
                            <div className="grid grid-cols-2 gap-3">
                              <div className="flex flex-col gap-1.5">
                                <Label htmlFor="propMin" className="font-bold text-xs">
                                  Min
                                </Label>
                                <Input
                                  id="propMin"
                                  type="number"
                                  value={selectedElement.min}
                                  onChange={(e) =>
                                    updateSelectedElement("min", Number(e.target.value))
                                  }
                                  className="rounded-lg h-9 text-xs"
                                />
                              </div>
                              <div className="flex flex-col gap-1.5">
                                <Label htmlFor="propMax" className="font-bold text-xs">
                                  Max
                                </Label>
                                <Input
                                  id="propMax"
                                  type="number"
                                  value={selectedElement.max}
                                  onChange={(e) =>
                                    updateSelectedElement("max", Number(e.target.value))
                                  }
                                  className="rounded-lg h-9 text-xs"
                                />
                              </div>
                            </div>
                          )}

                          {/* Rating Limit Max Stars */}
                          {selectedElement.type === "rating" && (
                            <div className="flex flex-col gap-1.5">
                              <Label htmlFor="propStars" className="font-bold text-xs">
                                Star Rating Max Scale
                              </Label>
                              <Select
                                value={String(selectedElement.max)}
                                onValueChange={(val) =>
                                  updateSelectedElement("max", Number(val))
                                }
                              >
                                <SelectTrigger className="rounded-lg h-9 text-xs">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="5">5 Stars</SelectItem>
                                  <SelectItem value="10">10 Stars</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          )}

                          {/* Required validation toggle */}
                          <div className="flex items-center justify-between border-t pt-3 mt-1">
                            <Label
                              htmlFor="propRequired"
                              className="font-bold text-xs cursor-pointer"
                            >
                              Required Validation
                            </Label>
                            <Switch
                              id="propRequired"
                              checked={selectedElement.required}
                              onCheckedChange={(checked) =>
                                updateSelectedElement("required", checked)
                              }
                            />
                          </div>
                        </>
                      )}
                      {/* Appearance & Layout Accordion Section */}
                      <div className="border border-border rounded-xl overflow-hidden bg-card mt-2 animate-fade-in">
                        <div className="flex items-center justify-between px-3 py-2.5 bg-muted/40 cursor-pointer select-none border-b border-border">
                          <div className="flex items-center gap-2">
                            <Eye className="h-4 w-4 text-emerald-500" />
                            <span className="text-xs font-bold text-foreground">Appearance & Layout</span>
                          </div>
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="p-3.5 flex flex-col gap-3.5 text-left">
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="gridWidthSelect" className="font-extrabold text-[10px] text-muted-foreground uppercase tracking-wider">
                              Grid Column Span Width
                            </Label>
                            <Select
                              value={String(selectedElement.gridWidth || 12)}
                              onValueChange={(val) => updateSelectedElement("gridWidth", Number(val))}
                            >
                              <SelectTrigger id="gridWidthSelect" className="rounded-lg h-10 border-input bg-background font-semibold text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-popover text-popover-foreground border shadow-md rounded-lg">
                                <SelectItem value="12">Full Width (12/12 Columns)</SelectItem>
                                <SelectItem value="6">Half Width (6/12 Columns)</SelectItem>
                                <SelectItem value="4">Third Width (4/12 Columns)</SelectItem>
                                <SelectItem value="3">Quarter Width (3/12 Columns)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Preview Tab */}
          {activeTab === "preview" && (
            <Card className="max-w-2xl mx-auto shadow-md">
              <CardHeader className="border-b bg-muted/20 text-left">
                <CardTitle className="text-lg font-bold text-foreground">
                  Interactive Form Preview
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Fill out the form fields below to test submissions and validations.
                </p>
              </CardHeader>
              <CardContent className="p-6">
                {elements.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
                    <Database className="h-10 w-10 text-muted-foreground/30 mb-3" />
                    <h3 className="font-bold text-foreground">No attributes configured</h3>
                    <p className="text-xs max-w-[280px] mt-1">
                      Go to the <strong>Builder Canvas</strong> tab to drag and drop elements.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="flex flex-col gap-5 text-left">
                    {elements.map((el) => {
                      if (el.type === "heading") {
                        return (
                          <div key={el.id} className="pt-2">
                            {el.headingLevel === "h1" && (
                              <h1 className="text-xl font-extrabold text-foreground">
                                {el.headingText}
                              </h1>
                            )}
                            {el.headingLevel === "h2" && (
                              <h2 className="text-lg font-bold text-foreground border-b pb-1">
                                {el.headingText}
                              </h2>
                            )}
                            {el.headingLevel === "h3" && (
                              <h3 className="text-base font-bold text-foreground border-b pb-1">
                                {el.headingText}
                              </h3>
                            )}
                          </div>
                        );
                      }

                      if (el.type === "divider") {
                        return <div key={el.id} className="h-px bg-border my-1 w-full" />;
                      }

                      return (
                        <div key={el.id} className="flex flex-col gap-2 align-start text-left">
                          <Label htmlFor={`prev-${el.id}`} className="font-semibold text-foreground text-sm">
                            {el.label}
                            {el.required && <span className="text-destructive ml-0.5">*</span>}
                          </Label>

                          {el.type === "textarea" ? (
                            <textarea
                              id={`prev-${el.id}`}
                              placeholder={el.placeholder}
                              required={el.required}
                              value={formValues[el.label] || ""}
                              onChange={(e) => handleValueChange(el.label, e.target.value)}
                              className="flex min-h-[80px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            />
                          ) : el.type === "select" ? (
                            <Select
                              value={formValues[el.label] || ""}
                              onValueChange={(val) => handleValueChange(el.label, val)}
                            >
                              <SelectTrigger className="rounded-lg h-10 bg-background text-foreground border-input">
                                <SelectValue placeholder={el.placeholder || "Select choice..."} />
                              </SelectTrigger>
                              <SelectContent>
                                {el.options.map((opt) => (
                                  <SelectItem key={opt} value={opt}>
                                    {opt}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          ) : el.type === "radio" ? (
                            <div className="flex flex-col gap-2 mt-1">
                              {el.options.map((opt) => (
                                <label
                                  key={opt}
                                  className="flex items-center gap-2.5 text-sm cursor-pointer select-none"
                                >
                                  <input
                                    type="radio"
                                    name={`prev-${el.label}`}
                                    value={opt}
                                    checked={formValues[el.label] === opt}
                                    onChange={() => handleValueChange(el.label, opt)}
                                    className="h-4 w-4 text-primary focus:ring-primary border-muted"
                                  />
                                  <span className="text-foreground">{opt}</span>
                                </label>
                              ))}
                            </div>
                          ) : el.type === "checkbox" ? (
                            <div className="flex flex-col gap-2 mt-1">
                              {el.options.map((opt) => {
                                const checkedList = Array.isArray(formValues[el.label]) ? formValues[el.label] : [];
                                const isChecked = checkedList.includes(opt);
                                return (
                                  <label
                                    key={opt}
                                    className="flex items-center gap-2.5 text-sm cursor-pointer select-none"
                                  >
                                    <input
                                      type="checkbox"
                                      name={`prev-${el.label}`}
                                      value={opt}
                                      checked={isChecked}
                                      onChange={(e) => {
                                        const nextChecked = e.target.checked
                                          ? [...checkedList, opt]
                                          : checkedList.filter((item: string) => item !== opt);
                                        handleValueChange(el.label, nextChecked);
                                      }}
                                      className="h-4 w-4 rounded text-primary focus:ring-primary border-muted"
                                    />
                                    <span className="text-foreground">{opt}</span>
                                  </label>
                                );
                              })}
                            </div>
                          ) : el.type === "slider" ? (
                            <div className="flex items-center gap-3">
                              <span className="text-xs text-muted-foreground font-semibold">
                                {el.min}
                              </span>
                              <input
                                type="range"
                                min={el.min}
                                max={el.max}
                                step={el.step}
                                value={formValues[el.label] ?? el.min}
                                onChange={(e) => handleValueChange(el.label, Number(e.target.value))}
                                className="flex-1 accent-primary h-1 bg-muted rounded cursor-pointer"
                              />
                              <span className="text-xs text-muted-foreground font-semibold">
                                {el.max}
                              </span>
                            </div>
                          ) : el.type === "rating" ? (
                            <div className="flex gap-2.5 items-center py-1">
                              {Array.from({ length: el.max }).map((_, i) => {
                                const ratingVal = i + 1;
                                const isSelected = formValues[el.label] >= ratingVal;
                                return (
                                  <button
                                    key={i}
                                    type="button"
                                    onClick={() => handleValueChange(el.label, ratingVal)}
                                    className="cursor-pointer select-none focus:outline-none"
                                  >
                                    <Star
                                      className={cn(
                                        "h-6 w-6 transition-all",
                                        isSelected
                                          ? "text-warning fill-warning"
                                          : "text-muted-foreground/35 fill-muted-foreground/10"
                                      )}
                                    />
                                  </button>
                                );
                              })}
                            </div>
                          ) : el.type === "toggle" ? (
                            <div className="py-1">
                              <Switch
                                checked={!!formValues[el.label]}
                                onCheckedChange={(checked) => handleValueChange(el.label, checked)}
                              />
                            </div>
                          ) : el.type === "color" ? (
                            <input
                              type="color"
                              value={formValues[el.label] || "#3b82f6"}
                              onChange={(e) => handleValueChange(el.label, e.target.value)}
                              className="h-10 w-20 border rounded-lg p-0.5 cursor-pointer bg-card"
                            />
                          ) : el.type === "file" ? (
                            <input
                              type="file"
                              required={el.required}
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                handleValueChange(el.label, file ? file.name : "");
                              }}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm file:border-0 file:bg-transparent file:text-xs file:font-semibold text-foreground text-left"
                            />
                          ) : (
                            <Input
                              id={`prev-${el.id}`}
                              placeholder={el.placeholder}
                              required={el.required}
                              value={formValues[el.label] || ""}
                              onChange={(e) => handleValueChange(el.label, e.target.value)}
                              className="rounded-lg h-10 bg-background text-foreground border-input"
                            />
                          )}
                        </div>
                      );
                    })}

                    <div className="border-t pt-5 flex justify-end gap-3 mt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleCancelWithConfirm(() => setViewMode("list"))}
                        className="rounded-lg px-6 h-10 border-border"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        className="rounded-lg bg-primary hover:bg-primary/95 text-primary-foreground font-bold shadow-md px-6 h-10"
                      >
                        Submit Mock Data
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* -------------------- 3. COMMON DIALOGS -------------------- */}

      {/* unified step-based initialization flow modal */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className={cn("rounded-2xl transition-all duration-300 text-left", createStep === "options" ? "sm:max-w-[680px]" : "sm:max-w-[480px]")}>
          <div className="text-left">
            {createStep === "options" && (
              <>
                <DialogHeader className="text-left pb-2">
                  <DialogTitle className="text-xl font-bold">Create New Entity Design</DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground mt-1.5">
                    Select how you would like to initialize your new entity metadata schema structure:
                  </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 mt-2">
                  {/* Blank Design Card */}
                  <button
                    onClick={() => executeCreateRecord("", "Policy", [])}
                    type="button"
                    className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 cursor-pointer shadow-sm group w-full"
                  >
                    <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-500 shrink-0 group-hover:bg-blue-500/20 transition-colors">
                      <LayoutGrid className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="block font-bold text-sm text-foreground leading-tight">Blank Design</span>
                      <span className="block text-xs text-muted-foreground mt-1.5 leading-snug">
                        Start fresh. Define names, types, and model custom fields from scratch.
                      </span>
                    </div>
                  </button>

                  {/* Use Pre-Defined Templates Card */}
                  <button
                    onClick={() => setCreateStep("templates")}
                    type="button"
                    className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 cursor-pointer shadow-sm group w-full"
                  >
                    <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                      <FileSpreadsheet className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="block font-bold text-sm text-foreground leading-tight">Use Pre-Defined Templates</span>
                      <span className="block text-xs text-muted-foreground mt-1.5 leading-snug">
                        Deploy verified default configurations for Claims, Auto, and Life policies.
                      </span>
                    </div>
                  </button>

                  {/* Copy From Existing Design Card */}
                  <button
                    onClick={() => {
                      if (records.length > 0) {
                        setCopySourceRecordId(records[0]._id);
                      }
                      setCreateStep("copy");
                    }}
                    type="button"
                    className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 cursor-pointer shadow-sm group w-full"
                  >
                    <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500 shrink-0 group-hover:bg-amber-500/20 transition-colors">
                      <Copy className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="block font-bold text-sm text-foreground leading-tight">Copy From Existing Design</span>
                      <span className="block text-xs text-muted-foreground mt-1.5 leading-snug">
                        Clone an active metadata schema to use as a starting framework.
                      </span>
                    </div>
                  </button>

                  {/* Upload & Create New Card */}
                  <button
                    onClick={() => setCreateStep("upload")}
                    type="button"
                    className="flex items-start gap-4 p-4 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 cursor-pointer shadow-sm group w-full"
                  >
                    <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-500 shrink-0 group-hover:bg-purple-500/20 transition-colors">
                      <Upload className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                      <span className="block font-bold text-sm text-foreground leading-tight">Upload & Create New</span>
                      <span className="block text-xs text-muted-foreground mt-1.5 leading-snug">
                        Import an existing schema directly into the studio.
                      </span>
                    </div>
                  </button>
                </div>

                <DialogFooter className="border-t pt-4 mt-2">
                  <Button variant="outline" onClick={() => handleCancelWithConfirm(() => setIsCreateOpen(false))} className="rounded-lg">
                    Close Window
                  </Button>
                </DialogFooter>
              </>
            )}

            {createStep === "templates" && (
              <>
                <button
                  onClick={() => setCreateStep("options")}
                  className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline mb-3"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to Initialization Options
                </button>
                <DialogHeader className="text-left pb-2">
                  <DialogTitle className="text-lg font-bold">Use Pre-Defined Templates</DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground">
                    Select one of our pre-configured layouts to initialize your entity structure:
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-3 py-4">
                  {predefinedTemplates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => executeCreateRecord(template.name, template.type, template.elements, template.desc)}
                      type="button"
                      className="flex flex-col items-start p-3.5 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 w-full group text-left"
                    >
                      <span className="font-bold text-sm text-foreground flex items-center gap-2 group-hover:text-primary transition-colors">
                        {template.name}
                        <Badge variant="outline" className="text-[9px] font-extrabold uppercase bg-muted py-0.5 px-1.5 border-border shrink-0">
                          {template.type}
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

            {createStep === "copy" && (
              <>
                <button
                  onClick={() => setCreateStep("options")}
                  className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline mb-3"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to Initialization Options
                </button>
                <DialogHeader className="text-left pb-2">
                  <DialogTitle className="text-lg font-bold">Copy From Existing Design</DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground">
                    Clone the layout schema fields from an existing active design:
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-2 py-4 max-h-[300px] overflow-y-auto pr-1">
                  {records.length === 0 ? (
                    <div className="text-center py-8 text-xs text-muted-foreground">
                      No active schemas in the studio to clone.
                    </div>
                  ) : (
                    records.map((rec) => (
                      <button
                        key={rec._id}
                        onClick={() => handleConfirmCopyCreate(rec._id)}
                        type="button"
                        className="flex items-center justify-between p-3 border border-border bg-card rounded-xl hover:border-primary/50 hover:bg-primary/[0.02] text-left transition-all duration-200 w-full group text-left"
                      >
                        <div className="flex flex-col text-left">
                          <span className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                            {rec._formName}
                          </span>
                          <span className="text-[10px] text-muted-foreground font-mono mt-0.5">
                            #{rec._displayId || rec._id} - {rec._businessEntityTypeName}
                          </span>
                        </div>
                        <Badge className="text-[9px] font-bold bg-muted text-muted-foreground border-border hover:bg-muted shrink-0">
                          {rec._elements.length} attributes
                        </Badge>
                      </button>
                    ))
                  )}
                </div>
              </>
            )}

            {createStep === "upload" && (
              <>
                <button
                  onClick={() => setCreateStep("options")}
                  className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline mb-3"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to Initialization Options
                </button>
                <DialogHeader className="text-left pb-2">
                  <DialogTitle className="text-lg font-bold">Upload & Create New</DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground">
                    Choose a schema metadata layout file to parse and open:
                  </DialogDescription>
                </DialogHeader>

                <div className="py-4 mt-2">
                  <div className="border-2 border-dashed border-border rounded-2xl p-8 flex flex-col items-center justify-center text-center bg-card hover:bg-primary/[0.01] hover:border-primary/50 transition-all duration-200 relative cursor-pointer group">
                    <Upload className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors mb-3" />
                    <span className="text-xs font-bold text-foreground">Choose Schema File</span>
                    <span className="text-[10px] text-muted-foreground mt-1.5 leading-normal max-w-[220px]">
                      Select a locally saved file to instantly import field attributes.
                    </span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            try {
                              const json = JSON.parse(event.target?.result as string);
                              const elements = Array.isArray(json) ? json : json.elements;
                              if (Array.isArray(elements)) {
                                executeCreateRecord(
                                  file.name.replace(/\.[^/.]+$/, "") || "Imported Layout",
                                  "Policy",
                                  elements,
                                  "Uploaded schema layout."
                                );
                                toast.success(`Successfully parsed ${elements.length} attributes!`);
                              } else {
                                toast.error("Layout structure must contain an array of fields.");
                              }
                            } catch {
                              toast.error("Failed to parse file layout.");
                            }
                          };
                          reader.readAsText(file);
                        }
                      }}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* JSON DATA MODAL */}
      {activeRecordJson && (
        <Dialog
          open={!!activeRecordJson}
          onOpenChange={(open) => !open && setActiveRecordJson(null)}
        >
          <DialogContent className="rounded-2xl sm:max-w-[480px]">
            <DialogHeader className="text-left">
              <DialogTitle className="text-lg font-bold">Submission JSON Schema</DialogTitle>
              <DialogDescription className="sr-only">Raw JSON payload description</DialogDescription>
            </DialogHeader>

            <div className="my-2 border rounded-xl overflow-hidden bg-muted/30">
              <pre className="p-4 text-xs font-mono overflow-auto max-h-[300px] text-foreground text-left leading-relaxed">
                {JSON.stringify(jsonToDisplay, null, 2)}
              </pre>
            </div>

            <DialogFooter>
              <Button
                type="button"
                onClick={() => setActiveRecordJson(null)}
                className="rounded-lg w-full font-bold bg-primary hover:bg-primary/95 text-primary-foreground"
              >
                Close Inspector
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
