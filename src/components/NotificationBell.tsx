import { BellIcon } from '@heroicons/react/24/outline'
import { useNotifications } from '../hooks/useNotifications'

export default function NotificationBell() {
  const { notifications, markAllRead } = useNotifications()
  const unreadCount = notifications.filter(n => !n.read).length
  return (
    <div className="relative">
      <BellIcon className="w-7 h-7 text-gray-600 dark:text-gray-300" />
      {unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs px-2">{unreadCount}</span>
      )}
      {/* Dropdown for notifications */}
    </div>
  )
}