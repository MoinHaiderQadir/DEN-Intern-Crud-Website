// client/src/components/ItemList.jsx
import ItemCard from "./ItemCard.jsx";
import ItemForm from "./ItemForm.jsx";

export default function ItemList({
  items = [],
  editingId,
  onEdit,
  onCancelEdit,
  onUpdate,
  onDelete,
}) {
  if (items.length === 0) {
    return <p className="text-gray-600">No items yet. Add your first one.</p>;
  }

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item._id || item.id}>
          {editingId === (item._id || item.id) ? (
            <ItemForm
              initial={{
                title: item.title,
                description: item.description || "",
              }}
              submitLabel="Update"
              onSubmit={(payload) => onUpdate(item._id || item.id, payload)}
              onCancel={onCancelEdit}
            />
          ) : (
            <ItemCard
              item={item}
              onEdit={() => onEdit(item._id || item.id)}
              onDelete={() => onDelete(item._id || item.id)}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
