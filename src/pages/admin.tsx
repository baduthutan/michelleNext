import { useState, useEffect } from "react";
import { supabase } from '@/utils/supabaseClient';

export type Guest = {
  id: number;
  name: string;
  valid_for: number;
};

export default function AdminDashboard() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [name, setName] = useState("");
  const [validFor, setValidFor] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch guests from Supabase
  const fetchGuests = async () => {
    setLoading(true);
    setError("");
    const { data, error } = await supabase
      .from("guests")
      .select("*");
    if (error) setError(error.message);
    setGuests((data as Guest[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchGuests();
  }, []);

  // Add guest to Supabase
  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !validFor) return;
    setLoading(true);
    setError("");
    const { error } = await supabase.from("guests").insert({
      name,
      valid_for: Number(validFor),
    });
    if (error) setError(error.message);
    else {
      setSuccess("Guest added successfully!");
      setName("");
      setValidFor("");
      fetchGuests();
      setTimeout(() => setSuccess(""), 2000);
    }
    setLoading(false);
  };

  // Delete guest from Supabase
  const handleDelete = async (id: number) => {
    setLoading(true);
    setError("");
    const { error } = await supabase.from("guests").delete().eq("id", id);
    if (error) setError(error.message);
    else fetchGuests();
    setLoading(false);
  };

  // Copy greeting to clipboard
  const handleCopy = (guest: Guest) => {
    const greeting = `Hello ! Dear my beloved friends, you are cordially invited to my 17th Birthday.\nFor further information, please kindly check my 17th Birthday invitation in link below:\nhttps://aurel.17birthdayparty.my.id/?Guest=${guest.id}\n\nIt would not have been the same without you! Sincerely, Aurel.\n\nPlease confirm your attendance by clicking the attend button on the website.\n\nNote : pastikan browser tidak night mode agar warna tema sesuai (tidak jadi gelap semua)`;
    navigator.clipboard.writeText(greeting);
    setSuccess("Greeting copied!");
    setTimeout(() => setSuccess(""), 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between">
          <div className="font-bold text-lg">Admin Dashboard</div>
          <div className="flex gap-4 text-sm mt-2 sm:mt-0">
            <a href="#" className="font-semibold underline underline-offset-4">Guests</a>
            <a href="#" className="hover:underline">Wishes</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto mt-8 px-2">
        {success && (
          <div className="mb-4 p-3 rounded bg-green-100 text-green-800 text-center text-sm font-medium">
            {success}
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-800 text-center text-sm font-medium">
            {error}
          </div>
        )}
        {/* Add Guest Card */}
        <div className="bg-white rounded shadow p-6 mb-8 text-black">
          <h2 className="text-xl font-semibold mb-4">Add New Guest</h2>
          <form onSubmit={handleAddGuest} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Guest Name</label>
              <input
                type="text"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Valid For</label>
              <input
                type="number"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={validFor}
                onChange={e => setValidFor(e.target.value)}
                required
                min={1}
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition disabled:opacity-60"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Guest"}
            </button>
          </form>
        </div>

        {/* Guest List Card */}
        <div className="bg-white rounded shadow p-6 overflow-x-auto text-black">
          <h2 className="text-xl font-semibold mb-4">Guest List</h2>
          {loading ? (
            <div className="text-center text-gray-500 py-8">Loading...</div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="min-w-full border text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-2 border">Name</th>
                    <th className="p-2 border">Greeting</th>
                    <th className="p-2 border">Valid For</th>
                    <th className="p-2 border">Link</th>
                    <th className="p-2 border">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {guests.map(guest => (
                    <tr key={guest.id} className="align-top">
                      <td className="p-2 border font-medium whitespace-nowrap">{guest.name}</td>
                      <td className="p-2 border">
                        <button
                          className="w-full text-left bg-gray-50 rounded p-2 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
                          onClick={() => handleCopy(guest)}
                          title="Copy greeting"
                        >
                          {`Hello ! Dear my beloved friends, you are cordially invited to my 17th Birthday.\nFor further information, please kindly check my 17th Birthday invitation in link below:\nhttps://aurel.17birthdayparty.my.id/?Guest=${guest.id}\n\nIt would not have been the same without you! Sincerely, Aurel.\n\nPlease confirm your attendance by clicking the attend button on the website.\n\nNote : pastikan browser tidak night mode agar warna tema sesuai (tidak jadi gelap semua)`
                            .split("\n").map((line, i) => (
                              <span key={i}>{line}<br /></span>
                            ))}
                        </button>
                      </td>
                      <td className="p-2 border text-center">{guest.valid_for}</td>
                      <td className="p-2 border">
                        <a
                          href={`http://localhost:3000/?g=${guest.id}`}
                          className="text-blue-600 underline break-all"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {`http://localhost:3000/?g=${guest.id}`}
                        </a>
                      </td>
                      <td className="p-2 border text-center">
                        <button
                          onClick={() => handleDelete(guest.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-xs"
                          disabled={loading}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {guests.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center p-4 text-gray-400">No guests found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 