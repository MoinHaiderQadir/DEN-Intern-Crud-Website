// client/src/components/ItemForm.jsx
import { useEffect, useState } from "react";

export default function ItemForm({
  initial = { title: "", description: "" },
  submitLabel = "Save",
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState(initial);

  // keep form in sync when editing a different item
  useEffect(() => {
    setValues(initial || { title: "", description: "" });
  }, [initial?.title, initial?.description]);

  const canSubmit = (values.title || "").trim().length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit({
      title: values.title.trim(),
      description: values.description || "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-3">
      <input
        autoFocus
        required
        value={values.title}
        onChange={(e) => setValues((v) => ({ ...v, title: e.target.value }))}
        placeholder="Title"
        className="border rounded-xl p-3 outline-none focus:ring w-full"
      />
      <textarea
        value={values.description}
        onChange={(e) =>
          setValues((v) => ({ ...v, description: e.target.value }))
        }
        placeholder="Description (optional)"
        className="border rounded-xl p-3 outline-none focus:ring w-full"
        rows={3}
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={!canSubmit}
          className="px-4 py-2 rounded-2xl bg-black text-white font-medium hover:opacity-90 disabled:opacity-50"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl border"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
