// client/src/pages/Home.jsx
import { useEffect, useState } from "react";
import ItemForm from "../components/ItemForm.jsx";
import ItemList from "../components/ItemList.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// tiny helper for fetch
async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    let msg = "Request failed";
    try {
      const err = await res.json();
      msg = err.error || msg;
    } catch {}
    throw new Error(msg);
  }
  if (res.status === 204) return null;
  return res.json();
}

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  // initial load
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError("");
      try {
        const data = await request("/items");
        setItems(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // CREATE
  async function handleCreate(payload) {
    setError("");
    try {
      const created = await request("/items", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setItems((prev) => [created, ...prev]);
    } catch (e) {
      setError(e.message);
    }
  }

  // UPDATE
  async function handleUpdate(id, payload) {
    setError("");
    try {
      const updated = await request(`/items/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      setItems((prev) => prev.map((it) => (it._id === id ? updated : it)));
      setEditingId(null);
    } catch (e) {
      setError(e.message);
    }
  }

  // DELETE
  async function handleDelete(id) {
    setError("");
    try {
      await request(`/items/${id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((it) => it._id !== id));
    } catch (e) {
      setError(e.message);
    }
  }

  // REFRESH
  async function handleRefresh() {
    setLoading(true);
    setError("");
    try {
      const data = await request("/items");
      setItems(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          MERN CRUD — Items
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          add • view • edit • delete — like clockwork.
        </p>
      </header>

      <section className="bg-white shadow rounded-2xl p-5 mb-8">
        <h2 className="text-xl font-semibold mb-3">Add item</h2>
        <ItemForm submitLabel="Save" onSubmit={handleCreate} />
      </section>

      <section className="bg-white shadow rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Items</h2>
          <button
            className="text-sm underline"
            onClick={handleRefresh}
            disabled={loading}
          >
            refresh
          </button>
        </div>

        {loading && <p>Loading…</p>}
        {error && <p className="text-red-600">{error}</p>}

        {!loading && (
          <ItemList
            items={items}
            editingId={editingId}
            onEdit={(id) => setEditingId(id)}
            onCancelEdit={() => setEditingId(null)}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}
      </section>
    </div>
  );
}
