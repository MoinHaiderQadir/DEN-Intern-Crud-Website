// client/src/components/ItemCard.jsx
export default function ItemCard({ item, onEdit, onDelete }) {
    const created =
      item?.createdAt ? new Date(item.createdAt).toLocaleString() : null;
  
    return (
      <div className="border rounded-xl p-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{item.title}</h3>
          {item.description && (
            <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">
              {item.description}
            </p>
          )}
          {created && (
            <p className="text-xs text-gray-500 mt-2">Created {created}</p>
          )}
        </div>
        <div className="flex gap-2 shrink-0">
          <button onClick={onEdit} className="px-3 py-1 rounded-lg border">
            Edit
          </button>
          <button onClick={onDelete} className="px-3 py-1 rounded-lg border">
            Delete
          </button>
        </div>
      </div>
    );
  }
  