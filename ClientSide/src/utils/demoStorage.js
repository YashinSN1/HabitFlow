import { DateTime } from "luxon";

const DEMO_MODE_KEY = "habitflow_demo_mode";
const DEMO_HABITS_KEY = "habitflow_demo_habits";
const DEMO_TRACKING_KEY = "habitflow_demo_tracking";

export const demoStorage = {
  isEnabled() {
    try {
      return localStorage.getItem(DEMO_MODE_KEY) === "1";
    } catch {
      return false;
    }
  },

  seed(timezone = Intl.DateTimeFormat().resolvedOptions().timeZone) {
    const now = DateTime.now().setZone(timezone);
    const habits = [
      {
        _id: "demo-1",
        title: "Deep Coding Practice",
        description: "Build fullstack projects cleanly every day",
        priority: "core",
        cueText: "Open editor to one file and close extra tabs",
        extraCues: ["Put on headphones and open terminal"],
        isCuePermanent: true,
        frequency: { frequencyType: "Daily", days: [], months: { DaysInMonths: [] } },
        habitType: "Time Bound",
        duration: { value: 45, unit: "minutes" },
        reminder: false,
      },
      {
        _id: "demo-2",
        title: "Strength & Mobility",
        description: "Keep posture and energy high",
        priority: "growth",
        cueText: "Put on training shoes and unroll the mat",
        extraCues: [],
        isCuePermanent: true,
        frequency: { frequencyType: "Daily", days: [], months: { DaysInMonths: [] } },
        habitType: "Time Bound",
        duration: { value: 30, unit: "minutes" },
        reminder: false,
      },
      {
        _id: "demo-3",
        title: "Evening Reading",
        description: "Unwind away from screens before sleep",
        priority: "nice",
        cueText: "Place book on pillow and brew tea",
        extraCues: [],
        isCuePermanent: false,
        frequency: { frequencyType: "Daily", days: [], months: { DaysInMonths: [] } },
        habitType: "Time Bound",
        duration: { value: 25, unit: "minutes" },
        reminder: false,
      },
    ];

    const tracking = {};
    for (let offset = 0; offset < 14; offset++) {
      const dateIso = now.minus({ days: offset }).toISODate();
      tracking[dateIso] = {
        "demo-1": {
          _id: `trk-demo-1-${dateIso}`,
          habitId: { _id: "demo-1", title: "Deep Coding Practice", priority: "core" },
          status: offset === 0 ? "pending" : offset % 3 === 0 ? "pending" : "completed",
          habitType: "Time Bound",
          duration: { value: 45, unit: "minutes" },
        },
        "demo-2": {
          _id: `trk-demo-2-${dateIso}`,
          habitId: { _id: "demo-2", title: "Strength & Mobility", priority: "growth" },
          status: offset === 0 ? "completed" : offset % 4 === 0 ? "pending" : "completed",
          habitType: "Time Bound",
          duration: { value: 30, unit: "minutes" },
        },
        "demo-3": {
          _id: `trk-demo-3-${dateIso}`,
          habitId: { _id: "demo-3", title: "Evening Reading", priority: "nice" },
          status: offset === 0 ? "pending" : offset % 2 === 0 ? "completed" : "pending",
          habitType: "Time Bound",
          duration: { value: 25, unit: "minutes" },
        },
      };
    }

    try {
      localStorage.setItem(DEMO_MODE_KEY, "1");
      localStorage.setItem(DEMO_HABITS_KEY, JSON.stringify(habits));
      localStorage.setItem(DEMO_TRACKING_KEY, JSON.stringify(tracking));
    } catch {
      
    }

    return { habits, tracking };
  },

  clear() {
    try {
      localStorage.removeItem(DEMO_MODE_KEY);
      localStorage.removeItem(DEMO_HABITS_KEY);
      localStorage.removeItem(DEMO_TRACKING_KEY);
    } catch {
      
    }
  },

  getHabits() {
    try {
      return JSON.parse(localStorage.getItem(DEMO_HABITS_KEY) || "[]");
    } catch {
      return [];
    }
  },

  saveHabits(habits) {
    try {
      localStorage.setItem(DEMO_HABITS_KEY, JSON.stringify(habits));
    } catch {
      
    }
  },

  getDayTracking(dateIso) {
    try {
      const all = JSON.parse(localStorage.getItem(DEMO_TRACKING_KEY) || "{}");
      const dayMap = all[dateIso] || {};
      const habits = this.getHabits();

      const merged = {};
      for (const h of habits) {
        const stored = dayMap[h._id];
        merged[h._id] = stored
          ? { ...stored, status: stored.status === "completed" ? "completed" : "pending" }
          : {
              _id: `trk-${h._id}-${dateIso}`,
              habitId: { _id: h._id, title: h.title, priority: h.priority },
              status: "pending",
              habitType: h.habitType || "Time Bound",
              duration: h.duration || { value: 30, unit: "minutes" },
            };
      }
      return merged;
    } catch {
      return {};
    }
  },

  setDayStatus(dateIso, habit, status) {
    try {
      const all = JSON.parse(localStorage.getItem(DEMO_TRACKING_KEY) || "{}");
      if (!all[dateIso]) all[dateIso] = {};
      all[dateIso][habit._id] = {
        _id: `trk-${habit._id}-${dateIso}`,
        habitId: { _id: habit._id, title: habit.title, priority: habit.priority },
        status: status === "completed" ? "completed" : "pending",
        habitType: habit.habitType || "Time Bound",
        duration: habit.duration || { value: 30, unit: "minutes" },
      };
      localStorage.setItem(DEMO_TRACKING_KEY, JSON.stringify(all));
    } catch {
      
    }
  },
};
