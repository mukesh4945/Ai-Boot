/**
 * Advanced Time Formatting Utilities
 */

export const formatTime = (date = new Date(), options = {}) => {
  const {
    format = "12",           // "12" or "24"
    showSeconds = false,
    showAmPm = true,
    locale = "en-IN",
  } = options;

  const dateObj = date instanceof Date ? date : new Date(date);

  if (isNaN(dateObj.getTime())) {
    return "Invalid Date";
  }

  return dateObj.toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
    second: showSeconds ? "2-digit" : undefined,
    hour12: format === "12",
  });
};

// Extra useful time utilities
export const timeUtils = {
  // Basic time
  formatTime,

  // With seconds
  formatTimeWithSeconds: (date) => formatTime(date, { showSeconds: true }),

  // 24-hour format
  formatTime24: (date) => formatTime(date, { format: "24", showAmPm: false }),

  // Relative time (e.g., "2 min ago", "just now")
  formatRelativeTime: (date) => {
    const now = new Date();
    const diffMs = now - new Date(date);
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return `${Math.floor(diffMins / 1440)}d ago`;
  },

  // Full datetime
  formatDateTime: (date) => {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  },

  // Only date
  formatDate: (date) => {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(date));
  },
};

export default formatTime;  