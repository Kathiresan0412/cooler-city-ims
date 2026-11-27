"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface ActivityLogFiltersProps {
  users: { id: string; name: string | null; email: string }[];
  categories: { id: string; name: string }[];
  products: { id: string; name: string; sku: string }[];
  actions: string[];
  resources: string[];
  userId?: string;
  categoryId?: string;
  productId?: string;
  action?: string;
  resource?: string;
}

const selectClassName =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-normal";

export function ActivityLogFilters({
  users,
  categories,
  products,
  actions,
  resources,
  userId,
  categoryId,
  productId,
  action,
  resource,
}: ActivityLogFiltersProps) {
  const router = useRouter();

  function updateFilters(select: HTMLSelectElement) {
    const form = select.form;
    if (!form) return;

    if (select.name === "categoryId") {
      const productSelect = form.querySelector<HTMLSelectElement>('select[name="productId"]');
      if (productSelect) productSelect.value = "";
    }

    const formData = new FormData(form);
    const params = new URLSearchParams();
    for (const name of ["userId", "categoryId", "productId", "action", "resource"]) {
      const value = formData.get(name);
      if (typeof value === "string" && value) params.set(name, value);
    }

    const query = params.toString();
    router.push(query ? `/audit-logs?${query}` : "/audit-logs");
  }

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="grid gap-4 rounded-lg border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      <label className="space-y-1.5 text-sm font-medium">
        User
        <select
          name="userId"
          defaultValue={userId ?? ""}
          className={selectClassName}
          onChange={(event) => updateFilters(event.currentTarget)}
        >
          <option value="">All users</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>{user.name ?? user.email}</option>
          ))}
        </select>
      </label>
      <label className="space-y-1.5 text-sm font-medium">
        Category
        <select
          name="categoryId"
          defaultValue={categoryId ?? ""}
          className={selectClassName}
          onChange={(event) => updateFilters(event.currentTarget)}
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
      </label>
      <label className="space-y-1.5 text-sm font-medium">
        Product
        <select
          name="productId"
          defaultValue={productId ?? ""}
          className={selectClassName}
          onChange={(event) => updateFilters(event.currentTarget)}
        >
          <option value="">All products</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>{product.name} </option>
          ))}
        </select>
      </label>
      <label className="space-y-1.5 text-sm font-medium">
        Action
        <select
          name="action"
          defaultValue={action ?? ""}
          className={selectClassName}
          onChange={(event) => updateFilters(event.currentTarget)}
        >
          <option value="">All actions</option>
          {actions.map((item) => (
            <option key={item} value={item}>{item.replaceAll("_", " ")}</option>
          ))}
        </select>
      </label>
      <label className="space-y-1.5 text-sm font-medium">
        Resource
        <select
          name="resource"
          defaultValue={resource ?? ""}
          className={selectClassName}
          onChange={(event) => updateFilters(event.currentTarget)}
        >
          <option value="">All resources</option>
          {resources.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </label>
      <div className="flex items-end">
        <Link
          href="/audit-logs"
          className="inline-flex h-10 items-center rounded-md border border-input bg-background px-4 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
        >
          Clear filters
        </Link>
      </div>
    </form>
  );
}
