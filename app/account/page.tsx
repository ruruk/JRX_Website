"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import {
  LayoutGrid,
  Package,
  Printer,
  User,
  LogOut,
  Shield,
  Phone,
  Mail,
  Settings,
  CheckCircle,
  Clock,
  X,
} from "lucide-react"

interface Order {
  id: string
  orderNumber: string
  date: string
  total: string
  status: "pending" | "processing" | "completed"
  items: number
}

interface PrintJob {
  id: string
  fileName: string
  status: "queued" | "printing" | "completed" | "failed"
  progress: number
  filament: string
  color: string
  estimatedTime: string
}

const tabs = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "account", label: "Account", icon: User },
  { id: "print-jobs", label: "3D Print Jobs", icon: Printer },
  { id: "orders", label: "Orders", icon: Package },
]

type TabId = (typeof tabs)[number]["id"]

export default function AccountPage() {
  const { user, isAuthenticated, logout } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabId>("dashboard")
  const [activeOrder, setActiveOrder] = useState<Order | null>(null)
  const [modalType, setModalType] = useState<
    "invoice" | "order" | "tracking" | null
  >(null)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  const orders: Order[] = [
    {
      id: "1",
      orderNumber: "ORD-2025-001",
      date: "2025-01-15",
      total: "R450.00",
      status: "completed",
      items: 3,
    },
    {
      id: "2",
      orderNumber: "ORD-2025-002",
      date: "2025-01-16",
      total: "R890.00",
      status: "processing",
      items: 2,
    },
    {
      id: "3",
      orderNumber: "ORD-2025-003",
      date: "2025-01-16",
      total: "R320.00",
      status: "pending",
      items: 1,
    },
  ]

  const printJobs: PrintJob[] = [
    {
      id: "1",
      fileName: "custom-bracket.stl",
      status: "printing",
      progress: 65,
      filament: "PLA",
      color: "Black",
      estimatedTime: "2h 15m remaining",
    },
    {
      id: "2",
      fileName: "phone-case.stl",
      status: "queued",
      progress: 0,
      filament: "PETG",
      color: "White",
      estimatedTime: "Starts in 2h 15m",
    },
    {
      id: "3",
      fileName: "enclosure-lid.stl",
      status: "completed",
      progress: 100,
      filament: "ABS",
      color: "Black",
      estimatedTime: "Completed",
    },
  ]

  const orderSummary = useMemo(() => {
    const completed = orders.filter((order) => order.status === "completed")
    return {
      totalOrders: orders.length,
      totalCompleted: completed.length,
    }
  }, [orders])

  const activePrints = printJobs.filter(
    (job) => job.status === "printing" || job.status === "queued"
  ).length

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600 bg-green-50 border-green-200"
      case "processing":
      case "printing":
        return "text-blue-600 bg-blue-50 border-blue-200"
      case "pending":
      case "queued":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "failed":
        return "text-red-600 bg-red-50 border-red-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      case "processing":
      case "printing":
        return <Printer className="h-4 w-4" />
      case "pending":
      case "queued":
        return <Clock className="h-4 w-4" />
      default:
        return <Package className="h-4 w-4" />
    }
  }

  const parseTotal = (total: string) =>
    Number(total.replace(/[^0-9.]/g, "")) || 0

  const openModal = (
    type: "invoice" | "order" | "tracking",
    order: Order
  ) => {
    setActiveOrder(order)
    setModalType(type)
  }

  const closeModal = () => {
    setActiveOrder(null)
    setModalType(null)
  }

  return (
    <div className="min-h-screen bg-background pt-[104px] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      <div className="container mx-auto px-6 py-10 relative z-10">
        <div className="mb-10 flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
            Customer Portal
          </span>
          <h1 className="font-pixel text-4xl sm:text-5xl text-foreground">
            {user?.name}'s Account
          </h1>
          <p className="font-mono text-sm sm:text-lg text-muted-foreground">
            Manage orders, track prints, and keep your details up to date.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
          <aside className="space-y-6">
            <div className="rounded-2xl border-2 border-border bg-card/90 p-4 shadow-lg">
              <div className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 rounded-xl border-2 px-4 py-3 font-mono text-sm transition-all ${
                        isActive
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-border bg-card/90 p-4 shadow-lg space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-sm text-foreground">{user?.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">{user?.email}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border-2 border-border hover:border-primary transition-colors font-mono text-sm"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </aside>

          <section className="min-w-0">
            {activeTab === "dashboard" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-2xl border-2 border-border bg-card/90 p-5">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-xs text-muted-foreground">
                        Orders
                      </p>
                      <Package className="h-4 w-4 text-primary" />
                    </div>
                    <p className="font-pixel text-3xl text-foreground mt-2">
                      {orderSummary.totalOrders}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {orderSummary.totalCompleted} completed
                    </p>
                  </div>
                  <div className="rounded-2xl border-2 border-border bg-card/90 p-5">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-xs text-muted-foreground">
                        Active Prints
                      </p>
                      <Printer className="h-4 w-4 text-secondary" />
                    </div>
                    <p className="font-pixel text-3xl text-foreground mt-2">
                      {activePrints}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      in queue or printing
                    </p>
                  </div>
                  <div className="rounded-2xl border-2 border-border bg-card/90 p-5">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-xs text-muted-foreground">
                        Support
                      </p>
                      <Shield className="h-4 w-4 text-primary" />
                    </div>
                    <p className="font-pixel text-3xl text-foreground mt-2">
                      24-48h
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      turnaround
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  <div className="rounded-2xl border-2 border-border bg-card/90 p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-pixel text-2xl text-foreground">
                        Recent Orders
                      </h2>
                      <span className="font-mono text-xs text-muted-foreground">
                        Last 30 days
                      </span>
                    </div>
                    <div className="space-y-3">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="border-2 border-border rounded-xl p-4 hover:border-primary transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-mono text-sm text-foreground">
                                {order.orderNumber}
                              </p>
                              <p className="font-mono text-xs text-muted-foreground">
                                {order.items} items • {order.date}
                              </p>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full border font-mono text-xs flex items-center gap-1 ${getStatusColor(order.status)}`}
                            >
                              {getStatusIcon(order.status)}
                              {order.status}
                            </span>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2 text-xs">
                            <button
                              onClick={() => openModal("order", order)}
                              className="px-3 py-1 rounded-full border-2 border-border font-mono text-muted-foreground hover:border-primary hover:text-primary transition-all"
                            >
                              View details
                            </button>
                            <button
                              onClick={() => openModal("tracking", order)}
                              className="px-3 py-1 rounded-full border-2 border-border font-mono text-muted-foreground hover:border-primary hover:text-primary transition-all"
                            >
                              Track order
                            </button>
                            <button
                              onClick={() => openModal("invoice", order)}
                              className="px-3 py-1 rounded-full border-2 border-border font-mono text-muted-foreground hover:border-primary hover:text-primary transition-all"
                            >
                              View invoice
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border-2 border-border bg-card/90 p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-pixel text-2xl text-foreground">
                        Print Progress
                      </h2>
                      <span className="font-mono text-xs text-muted-foreground">
                        Live tracking
                      </span>
                    </div>
                    <div className="space-y-4">
                      {printJobs.map((job) => (
                        <div key={job.id} className="border-2 border-border rounded-xl p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <p className="font-mono text-sm text-foreground">
                                {job.fileName}
                              </p>
                              <p className="font-mono text-xs text-muted-foreground">
                                {job.filament} • {job.color}
                              </p>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full border font-mono text-xs flex items-center gap-1 ${getStatusColor(job.status)}`}
                            >
                              {getStatusIcon(job.status)}
                              {job.status}
                            </span>
                          </div>
                          {job.status !== "completed" && (
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-mono text-xs text-muted-foreground">
                                  Progress
                                </span>
                                <span className="font-mono text-xs text-foreground">
                                  {job.progress}%
                                </span>
                              </div>
                              <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-primary to-secondary"
                                  style={{ width: `${job.progress}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "account" && (
              <div className="rounded-2xl border-2 border-border bg-card/90 p-6 shadow-lg space-y-6">
                <div>
                  <h2 className="font-pixel text-2xl text-foreground mb-2">
                    Account Details
                  </h2>
                  <p className="font-mono text-sm text-muted-foreground">
                    Keep your details current for delivery updates and support.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-xs text-muted-foreground">
                      Full name
                    </label>
                    <div className="mt-2 flex items-center gap-2 rounded-xl border-2 border-border bg-background px-3 py-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <input
                        type="text"
                        defaultValue={user?.name}
                        className="w-full bg-transparent font-mono text-sm text-foreground focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-mono text-xs text-muted-foreground">
                      Email
                    </label>
                    <div className="mt-2 flex items-center gap-2 rounded-xl border-2 border-border bg-background px-3 py-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <input
                        type="email"
                        defaultValue={user?.email}
                        className="w-full bg-transparent font-mono text-sm text-foreground focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-mono text-xs text-muted-foreground">
                      Phone number
                    </label>
                    <div className="mt-2 flex items-center gap-2 rounded-xl border-2 border-border bg-background px-3 py-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <input
                        type="tel"
                        placeholder="+27"
                        className="w-full bg-transparent font-mono text-sm text-foreground focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-mono text-xs text-muted-foreground">
                      WhatsApp number
                    </label>
                    <div className="mt-2 flex items-center gap-2 rounded-xl border-2 border-border bg-background px-3 py-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <input
                        type="tel"
                        placeholder="+27"
                        className="w-full bg-transparent font-mono text-sm text-foreground focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-border bg-background p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Settings className="h-4 w-4 text-muted-foreground" />
                    <p className="font-mono text-sm text-foreground">
                      Update password
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="password"
                      placeholder="New password"
                      className="rounded-xl border-2 border-border bg-background px-3 py-2 font-mono text-sm text-foreground focus:outline-none"
                    />
                    <input
                      type="password"
                      placeholder="Confirm password"
                      className="rounded-xl border-2 border-border bg-background px-3 py-2 font-mono text-sm text-foreground focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button className="px-5 py-2 rounded-full bg-primary text-background font-pixel text-sm">
                    Save Changes
                  </button>
                  <button className="px-5 py-2 rounded-full border-2 border-border font-pixel text-sm text-muted-foreground hover:text-foreground">
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {activeTab === "print-jobs" && (
              <div className="rounded-2xl border-2 border-border bg-card/90 p-6 shadow-lg space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-pixel text-2xl text-foreground">
                    Current 3D Print Jobs
                  </h2>
                  <button className="px-4 py-2 rounded-full border-2 border-primary text-primary font-pixel text-xs hover:bg-primary hover:text-background transition-all">
                    Upload New Job
                  </button>
                </div>
                {printJobs.map((job) => (
                  <div
                    key={job.id}
                    className="border-2 border-border rounded-xl p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-mono text-sm text-foreground">
                          {job.fileName}
                        </p>
                        <p className="font-mono text-xs text-muted-foreground">
                          {job.filament} • {job.color}
                        </p>
                        <p className="font-mono text-xs text-muted-foreground">
                          {job.estimatedTime}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full border font-mono text-xs flex items-center gap-1 ${getStatusColor(job.status)}`}
                      >
                        {getStatusIcon(job.status)}
                        {job.status}
                      </span>
                    </div>
                    {job.status !== "completed" && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-xs text-muted-foreground">
                            Progress
                          </span>
                          <span className="font-mono text-xs text-foreground">
                            {job.progress}%
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-secondary"
                            style={{ width: `${job.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === "orders" && (
              <div className="rounded-2xl border-2 border-border bg-card/90 p-6 shadow-lg space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-pixel text-2xl text-foreground">
                    Orders
                  </h2>
                  <button
                    onClick={() => openModal("invoice", orders[0])}
                    className="px-4 py-2 rounded-full border-2 border-border text-muted-foreground font-pixel text-xs hover:border-primary hover:text-primary transition-all"
                  >
                    View Invoices
                  </button>
                </div>
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="border-2 border-border rounded-xl p-4 hover:border-primary transition-colors"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-mono text-sm text-foreground">
                            {order.orderNumber}
                          </p>
                          <p className="font-mono text-xs text-muted-foreground">
                            {order.date} • {order.items} items
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-pixel text-lg text-foreground">
                            {order.total}
                          </span>
                          <span
                            className={`px-3 py-1 rounded-full border font-mono text-xs flex items-center gap-1 ${getStatusColor(order.status)}`}
                          >
                            {getStatusIcon(order.status)}
                            {order.status}
                          </span>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2 text-xs">
                        <button
                          onClick={() => openModal("tracking", order)}
                          className="px-3 py-1 rounded-full border-2 border-border font-mono text-muted-foreground hover:border-primary hover:text-primary transition-all"
                        >
                          Track Order
                        </button>
                        <button
                          onClick={() => openModal("order", order)}
                          className="px-3 py-1 rounded-full border-2 border-border font-mono text-muted-foreground hover:border-primary hover:text-primary transition-all"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => openModal("invoice", order)}
                          className="px-3 py-1 rounded-full border-2 border-border font-mono text-muted-foreground hover:border-primary hover:text-primary transition-all"
                        >
                          View Invoice
                        </button>
                        <button className="px-3 py-1 rounded-full border-2 border-border font-mono text-muted-foreground hover:border-primary hover:text-primary transition-all">
                          Reorder
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {modalType && activeOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl rounded-2xl border-2 border-border bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div>
                <p className="font-mono text-xs text-muted-foreground">
                  {activeOrder.orderNumber}
                </p>
                <h3 className="font-pixel text-2xl text-foreground">
                  {modalType === "invoice" && "Invoice"}
                  {modalType === "order" && "Order details"}
                  {modalType === "tracking" && "Tracking"}
                </h3>
              </div>
              <button
                onClick={closeModal}
                className="rounded-full border-2 border-border p-2 text-muted-foreground hover:border-primary hover:text-primary transition-all"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4">
              {modalType === "invoice" && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-border bg-background/70 p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-muted-foreground">
                        Billed to
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {activeOrder.date}
                      </span>
                    </div>
                    <p className="font-mono text-sm text-foreground mt-2">
                      {user?.name}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-background/70 p-4 space-y-2">
                    <div className="flex items-center justify-between font-mono text-sm">
                      <span>Subtotal</span>
                      <span>{activeOrder.total}</span>
                    </div>
                    <div className="flex items-center justify-between font-mono text-sm">
                      <span>Shipping</span>
                      <span>R0.00</span>
                    </div>
                    <div className="flex items-center justify-between font-pixel text-lg">
                      <span>Total</span>
                      <span>{activeOrder.total}</span>
                    </div>
                  </div>
                  <button className="w-full rounded-full bg-primary py-3 font-pixel text-sm text-background">
                    Download PDF
                  </button>
                </div>
              )}

              {modalType === "order" && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-border bg-background/70 p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-muted-foreground">
                        Status
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full border font-mono text-xs flex items-center gap-1 ${getStatusColor(activeOrder.status)}`}
                      >
                        {getStatusIcon(activeOrder.status)}
                        {activeOrder.status}
                      </span>
                    </div>
                    <p className="font-mono text-sm text-foreground mt-3">
                      {activeOrder.items} items • {activeOrder.date}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-background/70 p-4 space-y-2">
                    {Array.from({ length: activeOrder.items }).map((_, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between font-mono text-sm"
                      >
                        <span>Item {index + 1}</span>
                        <span>
                          R{(parseTotal(activeOrder.total) / activeOrder.items).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {modalType === "tracking" && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-border bg-background/70 p-4">
                    <p className="font-mono text-xs text-muted-foreground">
                      Latest update
                    </p>
                    <p className="font-mono text-sm text-foreground mt-2">
                      Order is in production. Estimated delivery in 2 days.
                    </p>
                  </div>
                  <div className="grid gap-3">
                    {[
                      { label: "Order confirmed", done: true },
                      { label: "Printing in progress", done: true },
                      { label: "Quality check", done: false },
                      { label: "Ready for pickup", done: false },
                    ].map((step) => (
                      <div
                        key={step.label}
                        className={`flex items-center justify-between rounded-xl border p-3 font-mono text-sm ${
                          step.done
                            ? "border-primary/40 bg-primary/10 text-primary"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        <span>{step.label}</span>
                        <span>{step.done ? "Done" : "Pending"}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
