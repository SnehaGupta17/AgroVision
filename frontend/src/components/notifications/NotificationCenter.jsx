import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  Check,
  CheckCheck,
  CloudSun,
  FileText,
  HelpCircle,
  LineChart,
  Loader2,
  RefreshCw,
  Sprout,
  Trash2,
  User,
  X,
} from "lucide-react";

import { useNotifications } from "../../hooks/useNotifications";

const categoryConfig = {
  weather: { label: "Weather", icon: CloudSun, className: "bg-sky-50 text-sky-600" },
  market: { label: "Market", icon: LineChart, className: "bg-amber-50 text-amber-600" },
  recommendation: { label: "Recommendation", icon: Sprout, className: "bg-green-50 text-green-600" },
  government_schemes: { label: "Government Schemes", icon: FileText, className: "bg-violet-50 text-violet-600" },
  support: { label: "Support", icon: HelpCircle, className: "bg-rose-50 text-rose-600" },
  profile: { label: "Profile", icon: User, className: "bg-indigo-50 text-indigo-600" },
  analytics: { label: "Analytics", icon: BarChart3, className: "bg-teal-50 text-teal-600" },
  system: { label: "System", icon: Bell, className: "bg-gray-100 text-gray-600" },
};

const priorityStyles = {
  high: "bg-red-50 text-red-600 border-red-100",
  medium: "bg-amber-50 text-amber-700 border-amber-100",
  low: "bg-emerald-50 text-emerald-700 border-emerald-100",
};

const normalizeCategory = (category) => (category || "system").toLowerCase().replaceAll(" ", "_");
const normalizePriority = (priority) => (priority || "medium").toLowerCase();

const getNotificationDate = (notification) =>
  new Date(notification.created_at || notification.timestamp || Date.now());

const isSameDate = (left, right) =>
  left.getFullYear() === right.getFullYear() &&
  left.getMonth() === right.getMonth() &&
  left.getDate() === right.getDate();

const groupNotifications = (notifications) => {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  return notifications.reduce(
    (groups, notification) => {
      const notificationDate = getNotificationDate(notification);
      if (isSameDate(notificationDate, today)) {
        groups.Today.push(notification);
      } else if (isSameDate(notificationDate, yesterday)) {
        groups.Yesterday.push(notification);
      } else {
        groups.Earlier.push(notification);
      }

      return groups;
    },
    { Today: [], Yesterday: [], Earlier: [] }
  );
};

const formatTimestamp = (notification) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(getNotificationDate(notification));

function NotificationSkeleton() {
  return (
    <div className="space-y-3 px-4 py-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="rounded-lg border border-gray-100 bg-white p-4">
          <div className="flex gap-3">
            <div className="h-10 w-10 shrink-0 animate-pulse rounded-lg bg-gray-100" />
            <div className="min-w-0 flex-1 space-y-3">
              <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100" />
              <div className="h-3 w-full animate-pulse rounded bg-gray-100" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-gray-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function NotificationCard({ notification, onMarkAsRead, onDelete }) {
  const category = normalizeCategory(notification.category);
  const priority = normalizePriority(notification.priority);
  const config = categoryConfig[category] ?? categoryConfig.system;
  const Icon = config.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 24 }}
      className={`rounded-lg border bg-white p-4 shadow-sm transition ${
        notification.is_read ? "border-gray-100" : "border-green-200 ring-1 ring-green-50"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${config.className}`}>
          <Icon size={19} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-semibold text-gray-900">{notification.title}</h4>
                {!notification.is_read && <span className="h-2 w-2 rounded-full bg-green-500" />}
              </div>
              <p className="mt-1 text-sm leading-5 text-gray-600">{notification.description}</p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-gray-500">{formatTimestamp(notification)}</span>
            <span className="rounded-full bg-gray-50 px-2 py-1 font-medium text-gray-600">{config.label}</span>
            <span className={`rounded-full border px-2 py-1 font-semibold capitalize ${priorityStyles[priority] ?? priorityStyles.medium}`}>
              {priority}
            </span>
            <span className={`rounded-full px-2 py-1 font-medium ${notification.is_read ? "bg-gray-50 text-gray-500" : "bg-green-50 text-green-700"}`}>
              {notification.is_read ? "Read" : "Unread"}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            {!notification.is_read && (
              <button
                type="button"
                onClick={() => onMarkAsRead(notification.id)}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-green-100 px-3 text-xs font-semibold text-green-700 transition hover:bg-green-50"
              >
                <Check size={14} />
                Mark as Read
              </button>
            )}
            <button
              type="button"
              onClick={() => onDelete(notification.id)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-red-100 px-3 text-xs font-semibold text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={14} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    notifications,
    fetchNotifications,
    refreshNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearNotifications,
    isFetching,
    isMutating,
    isError,
    error,
  } = useNotifications();

  const unreadCount = useMemo(
    () => notifications.filter((notification) => !notification.is_read).length,
    [notifications]
  );

  const groupedNotifications = useMemo(() => groupNotifications(notifications), [notifications]);

  useEffect(() => {
    if (isOpen) {
      fetchNotifications();
    }
  }, [fetchNotifications, isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="relative rounded-full p-2 text-gray-500 transition-colors hover:bg-green-50 hover:text-green-600"
        aria-label={`Open notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold leading-none text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close notifications"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-gray-900/30"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-gray-100 bg-gray-50 shadow-2xl"
            >
              <div className="border-b border-gray-100 bg-white px-4 py-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">Notifications</h3>
                    <p className="text-xs font-medium text-gray-500">{unreadCount} unread updates</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
                    aria-label="Close notifications"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => markAllAsRead()}
                    disabled={isMutating || !notifications.length || unreadCount === 0}
                    aria-label="Mark all notifications as read"
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-green-100 text-xs font-semibold text-green-700 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <CheckCheck size={14} />
                    Mark All
                  </button>
                  <button
                    type="button"
                    onClick={() => clearNotifications()}
                    disabled={isMutating || !notifications.length}
                    aria-label="Clear all notifications"
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-red-100 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                    Clear All
                  </button>
                  <button
                    type="button"
                    onClick={() => refreshNotifications()}
                    disabled={isFetching}
                    aria-label="Refresh notifications"
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
                  >
                    {isFetching ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
                    Refresh
                  </button>
                </div>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto">
                {isFetching && !notifications.length && <NotificationSkeleton />}

                {isError && !notifications.length && (
                  <div className="mx-4 mt-6 rounded-lg border border-red-100 bg-white p-5 text-center shadow-sm">
                    <p className="text-sm font-semibold text-gray-900">Unable to load notifications</p>
                    <p className="mt-1 text-sm text-gray-500">{error?.message || "Please try again."}</p>
                    <button
                      type="button"
                      onClick={() => refreshNotifications()}
                      className="mt-4 inline-flex h-9 items-center gap-2 rounded-lg bg-green-600 px-4 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                      <RefreshCw size={15} />
                      Retry
                    </button>
                  </div>
                )}

                {!isFetching && !isError && notifications.length === 0 && (
                  <div className="mx-4 mt-6 rounded-lg border border-gray-100 bg-white p-6 text-center shadow-sm">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
                      <Bell size={22} />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-gray-900">No notifications</p>
                    <p className="mt-1 text-sm text-gray-500">New farm updates will appear here.</p>
                  </div>
                )}

                {notifications.length > 0 && (
                  <div className="space-y-5 px-4 py-4">
                    {Object.entries(groupedNotifications).map(([groupName, groupItems]) => (
                      groupItems.length > 0 && (
                        <section key={groupName}>
                          <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-400">{groupName}</h4>
                          <div className="space-y-3">
                            <AnimatePresence initial={false}>
                              {groupItems.map((notification) => (
                                <NotificationCard
                                  key={notification.id}
                                  notification={notification}
                                  onMarkAsRead={markAsRead}
                                  onDelete={deleteNotification}
                                />
                              ))}
                            </AnimatePresence>
                          </div>
                        </section>
                      )
                    ))}
                  </div>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
