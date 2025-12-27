import React from "react";
import { Bell, Info, CheckCircle, AlertCircle, X } from "lucide-react";
import { useNotifications } from "./NotificationContext";
import { Base_Url } from "../Utils/APIServices";

const NotificationPanel = ({ onClose }) => {
  const { notifications, setNotifications, markAsRead } = useNotifications();

  const formatTimeAgo = (timestamp) => {
    const time = new Date(timestamp);
    const now = new Date();
    const diff = Math.floor((now - time) / 1000);
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  // Delete all read notifications
  const handlePanelClose = async () => {
    try {
      await Promise.all(
        notifications
          .filter((note) => note.read)
          .map((note) =>
            fetch(`${Base_Url}/notifications/${note.id}`, { method: "DELETE" })
          )
      );

      setNotifications((prev) => prev.filter((note) => !note.read));
    } catch (err) {
      console.error("Error deleting notifications", err);
    }
    onClose();
  };

  const getBadge = (category) => {
    const base = "text-[10px] px-2 py-0.5 rounded-full font-semibold";
    switch (category.toLowerCase()) {
      case "task":
        return <span className={`${base} bg-yellow-100 text-yellow-800`}>Task</span>;
      case "leave":
        return <span className={`${base} bg-blue-100 text-blue-800`}>Leave</span>;
      case "alert":
        return <span className={`${base} bg-red-100 text-red-700`}>Alert</span>;
      default:
        return <span className={`${base} bg-gray-200 text-gray-600 capitalize`}>{category}</span>;
    }
  };

  return (
    <div className="absolute right-6 top-14 w-72 bg-white rounded-lg shadow-xl border border-gray-200 z-50 overflow-hidden text-sm animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-1 bg-primary/60 text-white">
        <div className="flex items-center gap-2 font-semibold text-xs">
          <Bell size={14} /> Notifications
        </div>
        <button
          onClick={handlePanelClose}
          className="flex items-center gap-1 text-xs hover:underline text-white"
          title="Clear all read notifications"
        >
          <X size={14} /> Clear All
        </button>
      </div>

      {/* Notification List */}
      <ul className="max-h-72 overflow-y-auto divide-y">
        {notifications.length === 0 ? (
          <li className="p-6 text-center text-gray-500 text-sm">You're all caught up ✨</li>
        ) : (
          notifications.map((note) => (
            <li
              key={note.id}
              className={`px-4 py-3 flex gap-3 transition-all duration-200 ${
                note.read ? "bg-white" : "bg-[#f0f6ff]"
              } hover:bg-gray-50 cursor-pointer`}
              onClick={() => markAsRead(note.id)} // <-- Mark as read on click
            >
              <div className="pt-0.5">
                {note.category.toLowerCase() === "task" ? (
                  <CheckCircle className="text-green-500" size={18} />
                ) : note.category.toLowerCase() === "alert" ? (
                  <AlertCircle className="text-red-500" size={18} />
                ) : (
                  <Info className="text-primary" size={18} />
                )}
              </div>

              <div className="flex-1">
                <p className="text-[13px] text-gray-800">{note.message}</p>
                <div className="flex justify-between items-center mt-1 text-gray-500 text-[11px]">
                  {getBadge(note.category)}
                  <span>{formatTimeAgo(note.created_at)}</span>
                </div>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default NotificationPanel;
