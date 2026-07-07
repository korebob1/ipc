import type { CategoryConfig, Product } from "@/lib/products";

// 한 제품군의 제품들을 소분류(group)별 표로 렌더링.
// 컬럼 구성은 제품군 설정(category.columns)을 따르고, 값은 product.specs에서 읽는다.
export default function ProductTable({
  category,
  products,
}: {
  category: CategoryConfig;
  products: Product[];
}) {
  if (products.length === 0) {
    return (
      <p className="rounded-2xl border border-border-line bg-surface p-8 text-center text-sm text-muted">
        제품 정보를 준비 중입니다.
      </p>
    );
  }

  const groups = category.groups?.length
    ? category.groups
    : [{ key: "__all__", label: "" }];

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
                    <th className="whitespace-nowrap px-4 py-3">제품명</th>
                    {category.columns.map((col) => (
                      <th key={col.key} className="whitespace-nowrap px-4 py-3">
                        {col.label}
                      </th>
                    ))}
                    <th className="px-4 py-3">특성 및 용도</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <tr
                      key={p.id}
                      className="border-t border-border-line align-top"
                    >
                      <td className="whitespace-nowrap px-4 py-3 font-semibold">
                        {p.name}
                      </td>
                      {category.columns.map((col) => (
                        <td
                          key={col.key}
                          className="whitespace-nowrap px-4 py-3 text-foreground/80"
                        >
                          {p.specs?.[col.key] ?? "-"}
                        </td>
                      ))}
                      <td className="px-4 py-3 leading-relaxed text-muted">
                        {p.features ?? "-"}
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
