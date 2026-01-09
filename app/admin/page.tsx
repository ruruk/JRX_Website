import { createClient } from "@/lib/supabase/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Package,
  Printer,
  ShoppingCart,
  TrendingUp,
  Clock,
  CheckCircle,
} from "lucide-react";

export default async function AdminDashboard() {
  const supabase = await createClient();

  // Fetch statistics
  const [
    { count: productsCount } = { count: 0 },
    { count: printJobsCount } = { count: 0 },
    { count: ordersCount } = { count: 0 },
    { count: pendingPrintJobs } = { count: 0 },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("print_jobs").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase
      .from("print_jobs")
      .select("*", { count: "exact", head: true })
      .in("status", ["pending", "quote_sent"]),
  ]);

  // Fetch recent print jobs
  const { data: recentPrintJobs } = await supabase
    .from("print_jobs")
    .select("*, profiles(full_name, email)")
    .order("created_at", { ascending: false })
    .limit(5);

  // Fetch recent orders
  const { data: recentOrders } = await supabase
    .from("orders")
    .select("*, profiles(full_name, email)")
    .order("created_at", { ascending: false })
    .limit(5);

  const stats = [
    {
      title: "Total Products",
      value: productsCount || 0,
      icon: Package,
      description: "Active products",
    },
    {
      title: "Print Jobs",
      value: printJobsCount || 0,
      icon: Printer,
      description: "All time",
    },
    {
      title: "Orders",
      value: ordersCount || 0,
      icon: ShoppingCart,
      description: "Total orders",
    },
    {
      title: "Pending Quotes",
      value: pendingPrintJobs || 0,
      icon: Clock,
      description: "Awaiting response",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your 3D printing business
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Print Jobs</CardTitle>
            <CardDescription>Latest 3D printing requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPrintJobs && recentPrintJobs.length > 0 ? (
                recentPrintJobs.map((job: any) => (
                  <div
                    key={job.id}
                    className="flex items-center justify-between border-b pb-2"
                  >
                    <div>
                      <p className="font-medium">{job.job_number}</p>
                      <p className="text-sm text-muted-foreground">
                        {job.profiles?.full_name ||
                          job.profiles?.email ||
                          "Guest"}
                      </p>
                    </div>
                    <span className="text-sm font-mono">{job.status}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  No print jobs yet
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest customer orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders && recentOrders.length > 0 ? (
                recentOrders.map((order: any) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between border-b pb-2"
                  >
                    <div>
                      <p className="font-medium">{order.order_number}</p>
                      <p className="text-sm text-muted-foreground">
                        R{parseFloat(order.total_amount || 0).toFixed(2)}
                      </p>
                    </div>
                    <span className="text-sm font-mono">{order.status}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No orders yet</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
