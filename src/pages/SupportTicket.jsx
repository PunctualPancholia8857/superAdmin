import { useState } from "react";

const STATUS_OPTIONS = ["Open", "In Progress", "Resolved", "Closed"];

const SupportTickets = () => {
  const today = new Date();

  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedTicket, setSelectedTicket] = useState(null);

  const [tickets, setTickets] = useState([
    {
      id: crypto.randomUUID(),
      title: "Unable to login",
      company: "TechNova Pvt Ltd",
      priority: "High",
      status: "Open",
      assignedTo: "Agent 1",
      createdAt: "2026-02-10",
      comments: ["User cannot login since morning."],
    },
    {
      id: crypto.randomUUID(),
      title: "Menu not updating",
      company: "RoshanRest",
      priority: "Medium",
      status: "Resolved",
      assignedTo: "Agent 2",
      createdAt: "2026-02-05",
      comments: ["Cache issue identified.", "Patch deployed."],
    },
  ]);

  // ---------------- AUTO CLOSE LOGIC ----------------
  const autoCloseTickets = () => {
    setTickets((prev) =>
      prev.map((ticket) => {
        if (ticket.status === "Resolved") {
          const resolvedDate = new Date(ticket.createdAt);
          const diffDays =
            (today - resolvedDate) / (1000 * 60 * 60 * 24);

          if (diffDays >= 7) {
            return { ...ticket, status: "Closed" };
          }
        }
        return ticket;
      })
    );
  };

  // Call once on render
  useState(() => {
    autoCloseTickets();
  }, []);

  // ---------------- STATUS UPDATE ----------------
  const updateStatus = (id, newStatus) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === id ? { ...ticket, status: newStatus } : ticket
      )
    );
  };

  // ---------------- FILTER ----------------
  const filteredTickets =
    activeFilter === "All"
      ? tickets
      : tickets.filter((t) => t.status === activeFilter);

  // ---------------- SLA CHECK ----------------
  const isOverdue = (createdAt, status) => {
    if (status === "Closed") return false;
    const created = new Date(createdAt);
    const diffDays =
      (today - created) / (1000 * 60 * 60 * 24);
    return diffDays > 5;
  };

  return (
    <div className="min-h-screen bg-[#f8f6f2] p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">
            Enterprise Support Monitoring
          </h1>
          <p className="text-sm text-gray-500">
            Super Admin Control Panel
          </p>
        </div>

        {/* FILTER TABS */}
        <div className="flex gap-3 mb-6">
          {["All", ...STATUS_OPTIONS].map((status) => (
            <button
              key={status}
              onClick={() => setActiveFilter(status)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${
                activeFilter === status
                  ? "bg-orange-500 text-white"
                  : "bg-orange-100 text-orange-700"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl shadow-sm border border-orange-100 overflow-x-auto">
          <table className="min-w-full text-xs text-left">
            <thead className="bg-orange-500 text-white uppercase">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Company</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Assigned</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3 text-center">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-orange-100">
              {filteredTickets.map((ticket, index) => (
                <tr
                  key={ticket.id}
                  className={`hover:bg-orange-50 ${
                    isOverdue(ticket.createdAt, ticket.status)
                      ? "bg-red-50"
                      : ""
                  }`}
                >
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3 font-medium">
                    {ticket.title}
                  </td>
                  <td className="px-4 py-3">
                    {ticket.company}
                  </td>
                  <td className="px-4 py-3">
                    {ticket.priority}
                  </td>

                  {/* STATUS SELECT */}
                  <td className="px-4 py-3">
                    <select
                      value={ticket.status}
                      onChange={(e) =>
                        updateStatus(ticket.id, e.target.value)
                      }
                      className="border border-gray-300 text-xs rounded px-2 py-1"
                    >
                      {STATUS_OPTIONS.map((option) => (
                        <option key={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-4 py-3">
                    {ticket.assignedTo}
                  </td>

                  <td className="px-4 py-3">
                    {ticket.createdAt}
                  </td>

                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => setSelectedTicket(ticket)}
                      className="bg-orange-500 text-white text-xs px-3 py-1 rounded-md"
                    >
                      View
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MODAL */}
        {selectedTicket && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-xl rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4">
                Ticket Details
              </h2>

              <p className="text-sm mb-2">
                <strong>Title:</strong> {selectedTicket.title}
              </p>

              <p className="text-sm mb-2">
                <strong>Company:</strong> {selectedTicket.company}
              </p>

              <p className="text-sm mb-4">
                <strong>Status:</strong> {selectedTicket.status}
              </p>

              <h3 className="text-sm font-semibold mb-2">
                Comment History
              </h3>

              <div className="space-y-2 max-h-40 overflow-y-auto border p-3 rounded">
                {selectedTicket.comments.map((c, i) => (
                  <div
                    key={i}
                    className="text-xs bg-gray-100 p-2 rounded"
                  >
                    {c}
                  </div>
                ))}
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="bg-orange-500 text-white text-sm px-4 py-2 rounded"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default SupportTickets;
