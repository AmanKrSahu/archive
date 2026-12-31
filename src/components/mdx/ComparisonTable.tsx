import type { ComparisonTableProps } from '@/types';

export function ComparisonTable({ title, headers = [], rows = [] }: ComparisonTableProps) {
  return (
    <div className="my-10 bg-background">
      {title ? <div className="mb-3 text-sm font-medium text-foreground">{title}</div> : null}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-(--border-strong)">
              {headers.map(header => (
                <th
                  key={header}
                  className="bg-background py-2.5 pr-4 text-xs font-medium text-subtle last:pr-0"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={`${idx}-${row[0] ?? 'row'}`}
                className="border-b border-rule last:border-b-0"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={`${idx}-${cIdx}`}
                    className={`py-3 pr-4 align-top last:pr-0 ${
                      cIdx === 0 ? 'font-medium text-ink' : 'text-muted-ink'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
