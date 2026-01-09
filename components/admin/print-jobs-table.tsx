"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, Send, Check, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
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
  notes: string | null;
  quoted_price: number | null;
  final_price: number | null;
  profiles: { full_name: string | null; email: string } | null;
  created_at: string;
}

export function PrintJobsTable({ printJobs }: { printJobs: PrintJob[] }) {
  const [selectedJob, setSelectedJob] = useState<PrintJob | null>(null);
  const [quotePrice, setQuotePrice] = useState("");
  const [quoteNotes, setQuoteNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const supabase = createClient();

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
      cancelled: "bg-gray-500/10 text-gray-600",
    };
    return colors[status] || "bg-gray-500/10 text-gray-600";
  };

  const handleSendQuote = async () => {
    if (!selectedJob || !quotePrice) {
      toast.error("Please enter a quote price");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from("print_jobs")
        .update({
          status: "quote_sent",
          quoted_price: parseFloat(quotePrice),
          admin_notes: quoteNotes,
          quote_expires_at: new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000
          ).toISOString(), // 7 days
        })
        .eq("id", selectedJob.id);

      if (error) throw error;

      toast.success("Quote sent successfully");
      setSelectedJob(null);
      setQuotePrice("");
      setQuoteNotes("");
      window.location.reload();
    } catch (error: any) {
      toast.error(error.message || "Failed to send quote");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStatus = async (jobId: string, newStatus: string) => {
    try {
      const updates: any = { status: newStatus };

      if (newStatus === "in_progress") {
        updates.started_at = new Date().toISOString();
      } else if (newStatus === "completed") {
        updates.completed_at = new Date().toISOString();
      } else if (newStatus === "shipped") {
        updates.shipped_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from("print_jobs")
        .update(updates)
        .eq("id", jobId);

      if (error) throw error;

      toast.success("Status updated");
      window.location.reload();
    } catch (error: any) {
      toast.error(error.message || "Failed to update status");
    }
  };

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Job Number</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Files</TableHead>
            <TableHead>Material</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {printJobs.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={8}
                className="text-center text-muted-foreground"
              >
                No print jobs found
              </TableCell>
            </TableRow>
          ) : (
            printJobs.map((job) => (
              <TableRow key={job.id}>
                <TableCell className="font-mono">{job.job_number}</TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">
                      {job.profiles?.full_name || "Guest"}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {job.profiles?.email}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    {job.file_names?.length || 0} file(s)
                  </div>
                </TableCell>
                <TableCell>{job.material_type || "-"}</TableCell>
                <TableCell>{job.quantity}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(job.status)}>
                    {job.status.replace("_", " ")}
                  </Badge>
                </TableCell>
                <TableCell>
                  {job.quoted_price
                    ? `R${parseFloat(job.quoted_price.toString()).toFixed(2)}`
                    : "-"}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedJob(job)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Print Job Details</DialogTitle>
                          <DialogDescription>
                            Job Number: {job.job_number}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label>Customer</Label>
                            <p>
                              {job.profiles?.full_name || "Guest"} (
                              {job.profiles?.email})
                            </p>
                          </div>
                          <div>
                            <Label>Files</Label>
                            <div className="space-y-1">
                              {job.file_names?.map((name, idx) => (
                                <a
                                  key={idx}
                                  href={job.file_urls?.[idx]}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sm text-primary hover:underline block"
                                >
                                  {name}
                                </a>
                              ))}
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Material</Label>
                              <p>{job.material_type || "-"}</p>
                            </div>
                            <div>
                              <Label>Color</Label>
                              <p>{job.color_preference || "-"}</p>
                            </div>
                            <div>
                              <Label>Quantity</Label>
                              <p>{job.quantity}</p>
                            </div>
                            <div>
                              <Label>Status</Label>
                              <Badge className={getStatusColor(job.status)}>
                                {job.status.replace("_", " ")}
                              </Badge>
                            </div>
                          </div>
                          {job.notes && (
                            <div>
                              <Label>Customer Notes</Label>
                              <p className="text-sm">{job.notes}</p>
                            </div>
                          )}
                          {job.status === "pending" && (
                            <div className="space-y-4 border-t pt-4">
                              <div>
                                <Label htmlFor="quote-price">
                                  Quote Price (R)
                                </Label>
                                <Input
                                  id="quote-price"
                                  type="number"
                                  step="0.01"
                                  value={quotePrice}
                                  onChange={(e) =>
                                    setQuotePrice(e.target.value)
                                  }
                                  placeholder="0.00"
                                />
                              </div>
                              <div>
                                <Label htmlFor="quote-notes">Admin Notes</Label>
                                <Textarea
                                  id="quote-notes"
                                  value={quoteNotes}
                                  onChange={(e) =>
                                    setQuoteNotes(e.target.value)
                                  }
                                  placeholder="Internal notes..."
                                />
                              </div>
                              <Button
                                onClick={handleSendQuote}
                                disabled={isSubmitting}
                              >
                                <Send className="h-4 w-4 mr-2" />
                                Send Quote
                              </Button>
                            </div>
                          )}
                          {job.status === "quote_sent" && (
                            <div className="space-y-2">
                              <Label>Update Status</Label>
                              <Select
                                onValueChange={(value) =>
                                  handleUpdateStatus(job.id, value)
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="quote_accepted">
                                    Quote Accepted
                                  </SelectItem>
                                  <SelectItem value="quote_declined">
                                    Quote Declined
                                  </SelectItem>
                                  <SelectItem value="in_progress">
                                    Start Production
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          )}
                          {job.status === "quote_accepted" && (
                            <div className="space-y-2">
                              <Label>Update Status</Label>
                              <Select
                                onValueChange={(value) =>
                                  handleUpdateStatus(job.id, value)
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="in_progress">
                                    Start Production
                                  </SelectItem>
                                  <SelectItem value="printing">
                                    Printing
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          )}
                          {[
                            "in_progress",
                            "printing",
                            "post_processing",
                          ].includes(job.status) && (
                            <div className="space-y-2">
                              <Label>Update Status</Label>
                              <Select
                                onValueChange={(value) =>
                                  handleUpdateStatus(job.id, value)
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="printing">
                                    Printing
                                  </SelectItem>
                                  <SelectItem value="post_processing">
                                    Post Processing
                                  </SelectItem>
                                  <SelectItem value="quality_check">
                                    Quality Check
                                  </SelectItem>
                                  <SelectItem value="completed">
                                    Completed
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          )}
                          {job.status === "completed" && (
                            <div className="space-y-2">
                              <Label>Update Status</Label>
                              <Select
                                onValueChange={(value) =>
                                  handleUpdateStatus(job.id, value)
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="shipped">
                                    Mark as Shipped
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
