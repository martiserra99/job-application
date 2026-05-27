import { PencilIcon } from "lucide-react";

export interface Item {
  text: string;
  edit: string;
  rows: { label: string; value: string }[];
}

interface ItemViewProps {
  item: Item;
  onEdit: (edit: string) => void;
}

export function ItemView({ item, onEdit }: ItemViewProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-5 py-3">
        <p className="text-xs font-bold tracking-wider text-gray-500 uppercase">
          {item.text}
        </p>
        <button
          type="button"
          onClick={() => onEdit(item.edit)}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold text-gray-500 transition-colors outline-none hover:bg-gray-100 hover:text-gray-700 focus-visible:ring-2 focus-visible:ring-gray-400/50"
        >
          <PencilIcon className="size-3" />
          Edit
        </button>
      </div>
      <div className="divide-y divide-gray-100">
        {item.rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-8 px-5 py-3"
          >
            <span className="shrink-0 text-xs font-medium text-gray-500">
              {row.label}
            </span>
            <span className="text-right text-xs font-semibold text-gray-800">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
