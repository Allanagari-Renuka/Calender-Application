import React, { createContext, useContext, useEffect, useState } from 'react'

const NotificationsContext = createContext(null)

export function useNotifications() {
  return useContext(NotificationsContext)
}

export function NotificationsProvider({ children }) {
  const [notifications, setNotifications] = useState(() => {
    try {
      const raw = localStorage.getItem('notifications')
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('notifications', JSON.stringify(notifications))
    } catch (e) {}
  }, [notifications])

  const addNotification = (notif) => {
    const n = {
      id: Date.now().toString(),
      title: notif.title || 'Notification',
      description: notif.description || '',
      time: notif.time || 'Just now',
      unread: notif.unread ?? true,
      meta: notif.meta ?? null,
    }
    setNotifications((prev) => [n, ...prev])
    return n
  }

  const markRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)))
  }

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
  }

  return (
    <NotificationsContext.Provider value={{ notifications, addNotification, markRead, deleteNotification, markAllRead }}>
      {children}
    </NotificationsContext.Provider>
  )
}

export default NotificationsContext
