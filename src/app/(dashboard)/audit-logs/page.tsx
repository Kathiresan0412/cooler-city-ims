import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { requirePermission } from "@/lib/permissions";
import { getActivityLogFilterOptions, getActivityLogPage } from "@/server/queries/dashboard.queries";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { LogPagination } from "@/components/dashboard/log-pagination";
import { ActivityLogFilters } from "@/components/dashboard/activity-log-filters";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Activity Log" };

const PAGE_SIZE = 10;

function parsePage(value?: string) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export default function AuditLogsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; userId?: string; categoryId?: string; productId?: string; action?: string; resource?: string }>;
}) {
  return (
    <Suspense fallback={<ActivityLogSkeleton />}>
      <ActivityLogContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ActivityLogContent({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; userId?: string; categoryId?: string; productId?: string; action?: string; resource?: string }>;
}) {
  await requirePermission("audit_logs", "read");
  const params = await searchParams;
  const filters = {
    userId: params.userId || undefined,
    categoryId: params.categoryId || undefined,
    productId: params.productId || undefined,
    action: params.action || undefined,
    resource: params.resource || undefined,
  };
  const [activity, options] = await Promise.all([
    getActivityLogPage(parsePage(params.page), PAGE_SIZE, filters),
    getActivityLogFilterOptions(filters.categoryId),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader title="Activity Log" description="Track changes by user, category, or product" />
      <ActivityLogFilters
        users={options.users}
        categories={options.categories}
        products={options.products}
        actions={options.actions}
        resources={options.resources}
        userId={filters.userId}
        categoryId={filters.categoryId}
        productId={filters.productId}
        action={filters.action}
        resource={filters.resource}
      />
      <div className="space-y-3">
        <RecentActivity entries={activity.entries} showAllLink={false} title="Activity" />
        <LogPagination
          page={activity.page}
          pageSize={PAGE_SIZE}
          total={activity.total}
          totalPages={activity.totalPages}
          filters={filters}
        />
      </div>
    </div>
  );
}

function ActivityLogSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-4 w-72" />
      </div>
      <div className="grid gap-4 rounded-lg border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-10 w-full" />
        ))}
      </div>
      <div className="space-y-4 rounded-lg border bg-card p-6">
        <Skeleton className="h-5 w-32" />
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index} className="space-y-2 border-t pt-4">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-3 w-40" />
          </div>
        ))}
      </div>
    </div>
  );
}
