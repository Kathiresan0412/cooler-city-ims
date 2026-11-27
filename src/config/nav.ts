import type { LucideIcon } from "lucide-react";
import { Activity, BarChart3, Box, CalendarDays, ChefHat, Home, Package, Settings, Truck, Users, Warehouse } from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  permission?: {
    resource: string;
    action: string;
  };
};

export const navItems: NavItem[] = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/products", label: "Products", icon: Package, permission: { resource: "products", action: "read" } },
  // { href: "/sales", label: "Sales", icon: BarChart3 },
  // { href: "/purchase-orders", label: "Purchase Orders", icon: FileText },
  // { href: "/grn", label: "GRN", icon: PackageCheck },
  // { href: "/returns", label: "Returns", icon: PackagePlus },
  // { href: "/transfers", label: "Transfers", icon: ArrowLeftRight },
  { href: "/stock", label: "Stock", icon: Warehouse, permission: { resource: "stock", action: "read" } },
  { href: "/kitchen-inventory", label: "Kitchen Inventory", icon: ChefHat, permission: { resource: "kitchen_inventory", action: "manage" } },
  // { href: "/stock-take", label: "Stock Take", icon: ClipboardList },
  // { href: "/locations", label: "Locations", icon: Building2 },
  // { href: "/brands", label: "Brands", icon: FolderOpen },
  { href: "/categories", label: "Categories", icon: Box, permission: { resource: "categories", action: "read" } },
  { href: "/units", label: "Units", icon: Settings, permission: { resource: "units", action: "read" } },
  { href: "/reports", label: "Reports", icon: BarChart3, permission: { resource: "reports", action: "read" } },
  { href: "/audit-logs", label: "Activity Log", icon: Activity, permission: { resource: "audit_logs", action: "read" } },
  // { href: "/notifications", label: "Notifications", icon: BellRing },
  // { href: "/barcode", label: "Barcode", icon: ScanLine },
  { href: "/admin/users", label: "Users", icon: Users, permission: { resource: "users", action: "read" } },
  { href: "/admin/schedule", label: "Shift Schedule", icon: CalendarDays },
  { href: "/admin/roles", label: "Roles", icon: Truck, permission: { resource: "roles", action: "read" } },
];
