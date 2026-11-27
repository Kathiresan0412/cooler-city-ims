import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { formatDate } from "@/lib/format";

interface ActivityEntry {
  id: string;
  action: string;
  resource: string;
  resourceId: string | null;
  oldData: unknown;
  newData: unknown;
  createdAt: Date;
  user: { name: string | null; email: string } | null;
  product: { name: string; sku: string } | null;
}

function asObject(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  return value as Record<string, unknown>;
}

function displayValue(value: unknown) {
  if (value === null || value === undefined) return "—";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return JSON.stringify(value);
}

const fieldLabels: Record<string, string> = {
  quantity: "Quantity",
  movement: "Movement",
  name: "Name",
  email: "Email",
  costPrice: "Cost price",
  returnedQuantity: "Returned quantity",
  receiverName: "Received by",
  passwordChanged: "Password changed",
  excludeFromLowStock: "Excluded from low stock",
};

const hiddenFields = new Set([
  "categoryId",
  "imageUrl",
  "locationId",
  "productId",
  "productName",
  "sku",
  "unitId",
]);

export function RecentActivity({
  entries,
  title = "Recent activity",
  showAllLink = true,
}: {
  entries: ActivityEntry[];
  title?: string;
  showAllLink?: boolean;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-semibold">{title}</CardTitle>
        {showAllLink && (
          <Link href="/audit-logs" className="text-xs text-primary hover:underline">
            View activity log
          </Link>
        )}
      </CardHeader>
      <CardContent>
        {entries.length === 0 ? (
          <p className="text-sm text-muted-foreground">No activity has been recorded yet.</p>
        ) : (
          <div className="divide-y divide-border">
            {entries.map((entry) => {
              const oldValues = asObject(entry.oldData);
              const newValues = asObject(entry.newData);
              const subject = String(
                newValues.productName
                  ?? oldValues.productName
                  ?? newValues.name
                  ?? oldValues.name
                  ?? entry.product?.name
                  ?? entry.resource.toLowerCase(),
              );
              const sku = String(newValues.sku ?? oldValues.sku ?? entry.product?.sku ?? "");
              const changes = Array.from(new Set([...Object.keys(oldValues), ...Object.keys(newValues)]))
                .filter((key) => !hiddenFields.has(key) && displayValue(oldValues[key]) !== displayValue(newValues[key]))
                .map((key) => ({
                  label: fieldLabels[key] ?? key,
                  previous: displayValue(oldValues[key]),
                  next: displayValue(newValues[key]),
                }));
              const locationName = newValues.locationName ?? oldValues.locationName;

              return (
                <div key={entry.id} className="space-y-1.5 py-3 first:pt-0 last:pb-0">
                  <p className="text-sm">
                    <span className="font-medium">{entry.user?.name ?? entry.user?.email ?? "System"}</span>{" "}
                    <span className="text-muted-foreground">
                      {entry.action.toLowerCase()} {entry.resource.toLowerCase()}:
                    </span>{" "}
                    <span className="font-medium">{subject}</span>
                    {/* {sku && <span className="ml-1 text-xs text-muted-foreground">({sku})</span>} */}
                  </p>
                  {changes.length > 0 && (
                    <div className="space-y-1 pl-0.5 text-xs text-muted-foreground">
                      {changes.map((change) => (
                        <p key={change.label}>
                          <span className="font-medium text-foreground">{change.label}:</span>{" "}
                          {change.previous} <span aria-label="changed to">→</span> {change.next}
                        </p>
                      ))}
                    </div>
                  )}
                  {locationName !== undefined && locationName !== null && (
                    <p className="text-xs text-muted-foreground">Location: {String(locationName)}</p>
                  )}
                  <time dateTime={entry.createdAt.toISOString()} className="block text-xs text-muted-foreground">
                    {formatDate(entry.createdAt, { hour: "numeric", minute: "2-digit", second: "2-digit" })}
                  </time>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
