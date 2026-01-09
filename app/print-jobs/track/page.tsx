"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/auth-context";
import { createClient } from "@/lib/supabase/client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Search,
  Download,
  Printer,
  Clock,
  CheckCircle,
  Package,
  Truck,
} from "lucide-react";
import { toast } from "sonner";

interface PrintJob {
  id: string;
  job_number: string;
  status: string;
  file_urls: string[];
  file_names: string[];
  material_type: string | null;
  color_preference: string | null;
  quantity: number;
  quoted_price: number | null;
  final_price: number | null;
  notes: string | null;
  created_at: string;
  quote_expires_at: string | null;
  started_at: string | null;
  completed_at: string | null;
  shipped_at: string | null;
  tracking_number: string | null;
}

const statusSteps = [
  { key: "pending", label: "Pending Review", icon: Clock },
  { key: "quote_sent", label: "Quote Sent", icon: CheckCircle },
  { key: "quote_accepted", label: "Quote Accepted", icon: CheckCircle },
  { key: "in_progress", label: "In Progress", icon: Printer },
  { key: "printing", label: "Printing", icon: Printer },
  { key: "post_processing", label: "Post Processing", icon: Package },
  { key: "quality_check", label: "Quality Check", icon: CheckCircle },
  { key: "completed", label: "Completed", icon: CheckCircle },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: CheckCircle },
];

export default function TrackPrintJobPage() {
  const { user, isAuthenticated } = useAuth();
  const [searchJobNumber, setSearchJobNumber] = useState("");
  const [printJobs, setPrintJobs] = useState<PrintJob[]>([]);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    if (isAuthenticated && user) {
      loadUserPrintJobs();
    }
  }, [isAuthenticated, user]);

  const loadUserPrintJobs = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("print_jobs")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPrintJobs(data || []);
    } catch (error: any) {
      toast.error("Failed to load print jobs");
    } finally {
      setLoading(false);
    }
  };

  const searchByJobNumber = async () => {
    if (!searchJobNumber.trim()) {
      toast.error("Please enter a job number");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("print_jobs")
        .select("*")
        .eq("job_number", searchJobNumber.trim().toUpperCase())
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setPrintJobs([data]);
      } else {
        toast.error("Print job not found");
        setPrintJobs([]);
      }
    } catch (error: any) {
      toast.error("Failed to search print job");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-500/10 text-yellow-600",
      quote_sent: "bg-blue-500/10 text-blue-600",
      quote_accepted: "bg-green-500/10 text-green-600",
      quote_declined: "bg-red-500/10 text-red-600",
      in_progress: "bg-purple-500/10 text-purple-600",
      printing: "bg-indigo-500/10 text-indigo-600",
      completed: "bg-green-500/10 text-green-600",
      shipped: "bg-teal-500/10 text-teal-600",
      delivered: "bg-emerald-500/10 text-emerald-600",
    };
    return colors[status] || "bg-gray-500/10 text-gray-600";
  };

  const getCurrentStepIndex = (status: string) => {
    return statusSteps.findIndex((step) => step.key === status);
  };

  return (
    <div className="min-h-screen bg-background pt-[104px]">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Track Your Print Job</h1>
          <p className="text-muted-foreground">
            Enter your job number to track the status of your 3D printing order
          </p>
        </div>

        {/* Search */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Search by Job Number</CardTitle>
            <CardDescription>
              Enter your print job number (e.g., JOB-20250101-0001)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                placeholder="JOB-20250101-0001"
                value={searchJobNumber}
                onChange={(e) => setSearchJobNumber(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && searchByJobNumber()}
                className="font-mono"
              />
              <Button onClick={searchByJobNumber} disabled={loading}>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Print Jobs List */}
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : printJobs.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              {isAuthenticated
                ? "No print jobs found. Upload files to get started."
                : "Please log in to view your print jobs or search by job number."}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {printJobs.map((job) => {
              const currentStepIndex = getCurrentStepIndex(job.status);
              return (
                <Card key={job.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="font-mono">
                          {job.job_number}
                        </CardTitle>
                        <CardDescription>
                          Created:{" "}
                          {new Date(job.created_at).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <Badge className={getStatusColor(job.status)}>
                        {job.status.replace("_", " ")}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Status Timeline */}
                    <div className="relative">
                      <div className="flex items-center justify-between mb-4">
                        {statusSteps
                          .slice(
                            0,
                            Math.min(currentStepIndex + 2, statusSteps.length)
                          )
                          .map((step, idx) => {
                            const StepIcon = step.icon;
                            const isActive = idx <= currentStepIndex;
                            return (
                              <div
                                key={step.key}
                                className="flex flex-col items-center flex-1"
                              >
                                <div
                                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                    isActive
                                      ? "bg-primary text-primary-foreground"
                                      : "bg-muted text-muted-foreground"
                                  }`}
                                >
                                  <StepIcon className="h-5 w-5" />
                                </div>
                                <p
                                  className={`text-xs mt-2 text-center ${
                                    isActive
                                      ? "font-medium"
                                      : "text-muted-foreground"
                                  }`}
                                >
                                  {step.label}
                                </p>
                              </div>
                            );
                          })}
                      </div>
                    </div>

                    {/* Job Details */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          Material
                        </p>
                        <p className="font-medium">
                          {job.material_type || "Not specified"}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          Color
                        </p>
                        <p className="font-medium">
                          {job.color_preference || "Not specified"}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          Quantity
                        </p>
                        <p className="font-medium">{job.quantity}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          Price
                        </p>
                        <p className="font-medium">
                          {job.quoted_price
                            ? `R${parseFloat(
                                job.quoted_price.toString()
                              ).toFixed(2)}`
                            : "Quote pending"}
                        </p>
                      </div>
                    </div>

                    {/* Files */}
                    {job.file_names && job.file_names.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">
                          Files
                        </p>
                        <div className="space-y-1">
                          {job.file_names.map((name, idx) => (
                            <a
                              key={idx}
                              href={job.file_urls[idx]}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 text-sm text-primary hover:underline"
                            >
                              <Download className="h-4 w-4" />
                              {name}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tracking */}
                    {job.tracking_number && (
                      <div className="border-t pt-4">
                        <p className="text-sm font-medium text-muted-foreground mb-2">
                          Tracking
                        </p>
                        <p className="font-mono">{job.tracking_number}</p>
                      </div>
                    )}

                    {/* Notes */}
                    {job.notes && (
                      <div className="border-t pt-4">
                        <p className="text-sm font-medium text-muted-foreground mb-2">
                          Your Notes
                        </p>
                        <p className="text-sm">{job.notes}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
