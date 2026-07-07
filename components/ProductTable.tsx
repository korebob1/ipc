import type { CategoryMeta, Product } from "@/lib/products";
import { translateType } from "@/lib/products";
import type { Locale } from "@/lib/i18n";

type Copy = {
  columnLabels: Record<string, string>;
  groupLabels: Record<string, string>;
};

export default function ProductTable({
  locale,
  meta,
  copy,
  headerName,
  headerFeatures,
  preparing,
  products,
}: {
  locale: Locale;
  meta: CategoryMeta;
  copy: Copy;
  headerName: string;
  headerFeatures: string;
  preparing: string;
  products: Product[];
}) {
  if (products.length === 0) {
    return (
      <p className="rounded-2xl border border-border-line bg-surface p-8 text-center text-sm text-muted">
        {preparing}
      </p>
    );
  }

  const groups = meta.groupKeys.length
    ? meta.groupKeys.map((k) => ({ key: k, label: copy.groupLabels[k] ?? "" }))
    : [{ key: "__all__", label: "" }];

  const cell = (p: Product, key: string) => {
    const raw = p.specs?.[key];
    if (!raw) return "-";
    return locale === "en" && key === "type" ? translateType(raw) : raw;
  };

  const feature = (p: Product) =>
    (locale === "en" ? p.features_en ?? p.features : p.features) ?? "-";

  return (
    <div className="space-y-14">
      {groups.map((g) => {
        const rows =
          g.key === "__all__"
            ? products
            : products.filter((p) => p.subgroup === g.key);
        if (rows.length === 0) return null;
        return (
          <div key={g.key}>
            {g.label && (
              <h3 className="mb-4 text-lg font-bold tracking-tight">{g.label}</h3>
            )}
            <div className="overflow-x-auto rounded-2xl border border-border-line">
              <table className="w-full min-w-[640px] border-collapse text-sm">
                <thead>
                  <tr className="bg-surface text-left text-xs font-semibold text-muted">
                    <th className="whitespace-nowrap px-4 py-3">{headerName}</th>
                    {meta.columnKeys.map((key) => (
                      <th key={key} className="whitespace-nowrap px-4 py-3">
                        {copy.columnLabels[key] ?? key}
                      </th>
                    ))}
                    <th className="px-4 py-3">{headerFeatures}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={p.id} className="border-t border-border-line align-top">
                      <td className="whitespace-nowrap px-4 py-3 font-semibold">
                        {p.name}
                      </td>
                      {meta.columnKeys.map((key) => (
                        <td
                          key={key}
                          className="whitespace-nowrap px-4 py-3 text-foreground/80"
                        >
                          {cell(p, key)}
                        </td>
                      ))}
                      <td className="px-4 py-3 leading-relaxed text-muted">
                        {feature(p)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
