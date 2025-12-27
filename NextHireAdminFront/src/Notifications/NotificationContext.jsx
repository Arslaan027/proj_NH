import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { Base_Url } from "../Utils/APIServices";

const NotificationContext = createContext();
export const useNotifications = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [socket, setSocket] = useState(null);

  // Fetch all notifications
  useEffect(() => {
    axios.get(`${Base_Url}/notifications`)
      .then((res) => {
        const mapped = res.data.data.map(n => ({
          ...n,
          read: n.is_read === 1,
        }));
        setNotifications(mapped);
      })
      .catch((err) => console.error("Error fetching notifications", err));
  }, []);

  // Setup Socket.IO for real-time notifications
  useEffect(() => {
    const newSocket = io("https://api.nexthirerecruitment.co.uk");
    setSocket(newSocket);

    newSocket.on("new-notification", (notification) => {
      // Convert is_read to boolean
      const mapped = { ...notification, read: notification.is_read === 1 };
      setNotifications((prev) => [mapped, ...prev]);
    });

    return () => newSocket.disconnect();
  }, []);

  // Mark all unread as read
  const markAllAsRead = () => {
    const unread = notifications.filter((n) => !n.read);
    Promise.all(
      unread.map((n) =>
        axios.put(`${Base_Url}/notifications/read/${n.id}`)
      )
    )
      .then(() =>
        setNotifications((prev) =>
          prev.map((note) => ({ ...note, read: true }))
        )
      )
      .catch((err) => console.error("Failed to mark as read", err));
  };

  // Mark a single notification as read
  const markAsRead = async (id) => {
    try {
      await axios.put(`${Base_Url}/notifications/read/${id}`);
      setNotifications((prev) =>
        prev.map((note) =>
          note.id === id ? { ...note, read: true } : note
        )
      );
    } catch (err) {
      console.error("Failed to mark notification as read", err);
    }
  };

  // Add new notification
  const addNotification = async ({ category, message }) => {
    try {
      await axios.post(`${Base_Url}/notifications/`, { category, message });
    } catch (err) {
      console.error("Error adding notification", err);
    }
  };

  return (
    <NotificationContext.Provider
      value={{ notifications, markAllAsRead, addNotification, setNotifications, markAsRead }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
