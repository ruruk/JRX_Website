import { createClient } from "@/lib/supabase/server";
import { PrintJobsTable } from "@/components/admin/print-jobs-table";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export default async function PrintJobsPage() {
  const supabase = await createClient();

  const { data: printJobs, error } = await supabase
    .from("print_jobs")
    .select("*, profiles(full_name, email)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching print jobs:", error);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Print Jobs</h1>
          <p className="text-muted-foreground">
            Manage 3D printing requests and quotes
          </p>
        </div>
      </div>

      <PrintJobsTable printJobs={printJobs || []} />
    </div>
  );
}
