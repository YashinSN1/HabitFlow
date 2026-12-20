import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { DateTime } from "luxon";
import { Check, Clock, Edit3, Plus, RefreshCw, Sparkles, X } from "lucide-react";
import api from "../../api/api";
import Habit, { PRIORITY_TIERS } from "./Habit.jsx";
import { demoStorage } from "../../utils/demoStorage.js";

function getHabitCues(habit) {
  const list = [];
  if (habit?.cueText) list.push(habit.cueText);
  if (Array.isArray(habit?.extraCues)) {
    for (const c of habit.extraCues) {
      if (c && c.trim() && !list.includes(c.trim())) list.push(c.trim());
    }
  }
  return list;
}

function getDefaultFrequency() {
  return {
    Daily: { default: true },
    SpecificDays: { default: false, days: [] },
    WeeklyGoal: { default: false, timesPerWeek: null },
    MonthlyGoal: { default: false, timesPerMonth: null },
  };
}

function Hero() {
  const { demoMode, handleExitDemo } = useOutletContext() || {
    demoMode: false,
    handleExitDemo: () => {},
  };

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const todayIso = DateTime.now().setZone(timezone).toISODate();
  const todayRef = useRef(null);

  const [HabitMode, SetHabitMode] = useState("");
  const [AllHabits, SetAllHabits] = useState([]);
  const [HabitId, SetHabitId] = useState("");
  const [selectedDay, setSelectedDay] = useState(todayIso);
  const [HabitTrackData, SetHabitTrackData] = useState({});
  const [isLoading, SetIsLoading] = useState({});
  const [IsCreateOrEdit, SetIsCreateOrEdit] = useState(false);
  const [notice, setNotice] = useState(null);
  const [cueIndexByHabit, setCueIndexByHabit] = useState({});
  const [cueDrafts, setCueDrafts] = useState({});

  const [HabitData, SetHabitData] = useState({
    title: "",
    description: "",
    priority: "growth",
    cueText: "",
    extraCues: [],
    isCuePermanent: true,
    habitType: "Time Based",
    frequency: getDefaultFrequency(),
    duration: { value: 30, unit: "minutes" },
    reminder: false,
  });

  const showToast = (text, tone = "sage") => {
    setNotice({ text, tone });
    setTimeout(() => setNotice(null), 3200);
  };

  
  const allDays = useMemo(() => {
    const currentDate = DateTime.now().setZone(timezone);
    const pastDays = [];
    for (let i = 14; i >= 0; i--) {
      const d = currentDate.minus({ days: i });
      pastDays.push({
        date: d.toISODate(),
        dayNumber: d.day,
        weekday: d.toFormat("ccc"),
        locked: false,
      });
    }

    const futureDays = [];
    for (let i = 1; i <= 6; i++) {
      const d = currentDate.plus({ days: i });
      futureDays.push({
        date: d.toISODate(),
        dayNumber: d.day,
        weekday: d.toFormat("ccc"),
        locked: true,
      });
    }

    return [...pastDays, ...futureDays];
  }, [timezone]);

  useEffect(() => {
    todayRef.current?.scrollIntoView({
      behavior: "auto",
      inline: "center",
      block: "nearest",
    });
  }, []);

  const fetchTrackDataForDay = useCallback(
    async (dayIso) => {
      if (demoMode) {
        SetHabitTrackData(demoStorage.getDayTracking(dayIso));
        return;
      }

      try {
        const response = await api.get("/api/app/habit/tracking", {
          params: { selectedDay: dayIso, timezone },
        });

        if (response.data.success) {
          const trackDataMap = {};
          response.data.TrackData.forEach((item) => {
            const hId = item?.habitId?._id || item?.habitId;
            if (!hId) return;
            trackDataMap[hId] = item;
          });
          SetHabitTrackData(trackDataMap);
        }
      } catch (error) {
        if (error.response?.status === 401) return;
        console.error("Error fetching tracking data:", error.response?.data || error.message);
      }
    },
    [timezone, demoMode]
  );

  const fetchHabits = useCallback(async () => {
    if (demoMode) {
      SetAllHabits(demoStorage.getHabits());
      return;
    }

    try {
      const GetHabit = await api.get("/api/app/habits");
      SetAllHabits(Array.isArray(GetHabit.data?.habits) ? GetHabit.data.habits : []);
    } catch (error) {
      if (error.response?.status === 401) {
        SetAllHabits([]);
        return;
      }
      console.error("Error fetching habits:", error.message);
      SetAllHabits([]);
    }
  }, [demoMode]);

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  useEffect(() => {
    fetchTrackDataForDay(selectedDay);
  }, [selectedDay, fetchTrackDataForDay]);

  const ResetHabitData = () => {
    SetHabitData({
      title: "",
      description: "",
      priority: "growth",
      cueText: "",
      extraCues: [],
      isCuePermanent: true,
      habitType: "Time Based",
      frequency: getDefaultFrequency(),
      duration: { value: 30, unit: "minutes" },
      reminder: false,
    });
  };

  const CancelMode = () => {
    SetHabitMode("");
    ResetHabitData();
    SetHabitId("");
  };

  const handleHabitClick = (habitId) => {
    const getHabit = AllHabits.find((habit) => habit._id === habitId);
    if (getHabit) {
      SetHabitId(habitId);
      SetHabitData({
        ...getHabit,
        priority: getHabit.priority || "growth",
        cueText: getHabit.cueText || "",
        extraCues: Array.isArray(getHabit.extraCues) ? getHabit.extraCues : [],
        isCuePermanent: getHabit.isCuePermanent !== false,
        duration: getHabit.duration || { value: 30, unit: "minutes" },
        frequency: getHabit.frequency || getDefaultFrequency(),
      });
      SetHabitMode("Edit");
    }
  };

  const toggleStatus = async (habitId) => {
    if (isLoading[habitId]) return;

    const currentStatus = HabitTrackData[habitId]?.status || "pending";
    const habitItem = AllHabits.find((h) => h._id === habitId);
    if (!habitItem) return;

    const newStatus = currentStatus === "completed" ? "pending" : "completed";

    if (demoMode) {
      demoStorage.setDayStatus(selectedDay, habitItem, newStatus);
      SetHabitTrackData(demoStorage.getDayTracking(selectedDay));
      return;
    }

    SetIsLoading((prev) => ({ ...prev, [habitId]: true }));

    const trackHabitPayload = {
      status: newStatus,
      date: selectedDay,
      timezone,
      type: "log",
      habitType: habitItem.habitType || "Time Based",
      duration: habitItem.duration || { value: 30, unit: "minutes" },
    };

    try {
      const response = await api.patch(
        `/api/app/habit/updateTracking/${habitId}`,
        trackHabitPayload,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        SetHabitTrackData((prev) => ({
          ...prev,
          [habitId]: {
            ...prev[habitId],
            status: newStatus,
          },
        }));
      }
    } catch (error) {
      console.error("Error updating tracking data:", error.response?.data || error);
      showToast("Could not update habit status.", "amber");
    } finally {
      SetIsLoading((prev) => ({ ...prev, [habitId]: false }));
    }
  };

  const createTrackData = async (habitId, status, habitPayload) => {
    try {
      const response = await api.post(
        `/api/app/habit/createTracking/${habitId}`,
        {
          date: todayIso,
          type: "log",
          status,
          habitType: habitPayload.habitType || "Time Based",
          duration: habitPayload.duration || { value: 30, unit: "minutes" },
        },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        SetHabitTrackData((prev) => ({
          ...prev,
          [habitId]: response.data.TrackData,
        }));
        return true;
      }
    } catch (error) {
      console.error("Error creating tracking data:", error.response?.data || error);
    }
    return false;
  };

  const createHabit = async () => {
    if (!HabitData.title.trim()) {
      showToast("Title is required.", "amber");
      return;
    }

    const habitType = HabitData.habitType || "Time Based";
    const habitPayload = {
      title: HabitData.title.trim(),
      description: HabitData.description || "",
      priority: String(HabitData.priority || "growth"),
      cueText: (HabitData.cueText || "").trim(),
      extraCues: Array.isArray(HabitData.extraCues) ? HabitData.extraCues : [],
      isCuePermanent: HabitData.isCuePermanent !== false,
      habitType,
      frequency: HabitData.frequency || getDefaultFrequency(),
      reminder: false,
      ...(habitType === "Time Based" && {
        duration: {
          value: Math.max(20, Number(HabitData.duration?.value) || 30),
          unit: "minutes",
        },
      }),
    };

    if (demoMode) {
      const created = { ...habitPayload, _id: `demo-${Date.now()}` };
      const next = [...AllHabits, created];
      demoStorage.saveHabits(next);
      demoStorage.setDayStatus(selectedDay, created, "pending");
      SetAllHabits(next);
      SetHabitTrackData(demoStorage.getDayTracking(selectedDay));
      CancelMode();
      showToast("Habit created (Local Demo).");
      return;
    }

    try {
      const response = await api.post("/api/app/newhabit", habitPayload, {
        headers: { "Content-Type": "application/json" },
      });

      if (response.data.success) {
        const created = response.data.Habit;
        await createTrackData(created._id, "pending", habitPayload);
        SetAllHabits((prev) => [...prev, created]);
        CancelMode();
        showToast("Habit created in MongoDB.");
      }
    } catch (error) {
      console.error("Error creating habit:", error.response?.data || error);
      showToast(
        error.response?.data?.message || "Sign in to save habits to MongoDB.",
        "amber"
      );
    }
  };

  const editHabit = async () => {
    if (!HabitId) return;

    const habitType = HabitData.habitType || "Time Based";
    const payload = {
      title: HabitData.title.trim(),
      description: HabitData.description || "",
      priority: String(HabitData.priority || "growth"),
      cueText: (HabitData.cueText || "").trim(),
      extraCues: Array.isArray(HabitData.extraCues) ? HabitData.extraCues : [],
      isCuePermanent: HabitData.isCuePermanent !== false,
      habitType,
      frequency: HabitData.frequency || getDefaultFrequency(),
      reminder: false,
      ...(habitType === "Time Based" && {
        duration: {
          value: Math.max(20, Number(HabitData.duration?.value) || 30),
          unit: "minutes",
        },
      }),
    };

    if (demoMode) {
      const next = AllHabits.map((h) => (h._id === HabitId ? { ...h, ...payload } : h));
      demoStorage.saveHabits(next);
      SetAllHabits(next);
      SetHabitTrackData(demoStorage.getDayTracking(selectedDay));
      CancelMode();
      showToast("Habit updated (Local Demo).");
      return;
    }

    try {
      const response = await api.patch(`/api/app/habits/${HabitId}`, payload);
      if (response.data.success) {
        const updated = response.data.Habit || { ...HabitData, ...payload, _id: HabitId };
        SetAllHabits((prev) => prev.map((h) => (h._id === HabitId ? updated : h)));
        CancelMode();
        showToast("Habit updated.");
      }
    } catch (error) {
      console.error("Error updating habit:", error.response?.data || error);
      showToast("Error updating habit.", "amber");
    }
  };

  const deleteHabit = async (DeleteHabitId) => {
    const idToDelete = DeleteHabitId || HabitId;
    if (!idToDelete) return;

    if (demoMode) {
      const next = AllHabits.filter((h) => h._id !== idToDelete);
      demoStorage.saveHabits(next);
      SetAllHabits(next);
      SetHabitTrackData(demoStorage.getDayTracking(selectedDay));
      CancelMode();
      showToast("Habit deleted (Local Demo).");
      return;
    }

    try {
      await api.delete(`/api/app/habits/${idToDelete}`);
      SetAllHabits((prev) => prev.filter((habit) => habit._id !== idToDelete));
      CancelMode();
      showToast("Habit deleted.");
    } catch (error) {
      console.error("Error deleting habit:", error.response?.data || error);
      showToast("Error deleting habit.", "amber");
    }
  };

  const handleSaveInlineCue = async (habit, nextCue) => {
    if (!nextCue.trim() || nextCue.trim() === habit.cueText) return;
    if (demoMode) {
      const next = AllHabits.map((h) =>
        h._id === habit._id ? { ...h, cueText: nextCue.trim() } : h
      );
      demoStorage.saveHabits(next);
      SetAllHabits(next);
      return;
    }

    try {
      await api.patch(`/api/app/habits/${habit._id}`, {
        title: habit.title,
        description: habit.description || "",
        priority: String(habit.priority || "growth"),
        cueText: nextCue.trim(),
        extraCues: habit.extraCues || [],
        isCuePermanent: habit.isCuePermanent !== false,
        frequency: habit.frequency || getDefaultFrequency(),
        habitType: habit.habitType || "Time Based",
        duration: habit.duration || { value: 30, unit: "minutes" },
      });
      SetAllHabits((prev) =>
        prev.map((h) => (h._id === habit._id ? { ...h, cueText: nextCue.trim() } : h))
      );
    } catch {
      
    }
  };

  const selectedDateObj = DateTime.fromISO(selectedDay);
  const isToday = selectedDay === todayIso;
  const formattedDayHeader = isToday
    ? `Today · ${selectedDateObj.toFormat("LLL d")}`
    : selectedDateObj.toFormat("ccc, LLL d");

  return (
    <div className="space-y-6">
      <Habit
        CancelMode={CancelMode}
        CurrentMode={HabitMode}
        HabitData={HabitData}
        SetHabitData={SetHabitData}
        createHabit={createHabit}
        editHabit={editHabit}
        deleteHabit={deleteHabit}
        IsCreateOrEdit={IsCreateOrEdit}
        SetIsCreateOrEdit={SetIsCreateOrEdit}
      />

      {demoMode && (
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl border text-xs"
          style={{
            backgroundColor: "var(--accent-amber-soft)",
            borderColor: "color-mix(in srgb, var(--accent-amber) 45%, var(--border-subtle))",
            color: "var(--accent-amber)",
          }}
        >
          <span className="font-medium">
            Local Demo Mode active (stored in browser localStorage)
          </span>
          <button
            type="button"
            onClick={handleExitDemo}
            className="inline-flex items-center gap-1 font-semibold underline cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Exit Demo</span>
          </button>
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="px-4 py-2.5 rounded-xl text-xs font-medium border"
          style={{
            backgroundColor:
              notice.tone === "amber" ? "var(--accent-amber-soft)" : "var(--accent-sage-soft)",
            borderColor: notice.tone === "amber" ? "var(--accent-amber)" : "var(--accent-sage)",
            color: notice.tone === "amber" ? "var(--accent-amber)" : "var(--accent-sage)",
          }}
        >
          {notice.text}
        </div>
      )}

      
      <section
        aria-label="Date selector"
        className="p-4 rounded-2xl border space-y-3"
        style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold">{selectedDateObj.toFormat("LLLL")}</span>
            <span className="text-xs font-medium" style={{ color: "var(--accent-sage)" }}>
              {formattedDayHeader}
            </span>
          </div>
          {!isToday && (
            <button
              type="button"
              onClick={() => setSelectedDay(todayIso)}
              className="text-xs font-medium px-2.5 py-1 rounded-full cursor-pointer"
              style={{ backgroundColor: "var(--accent-sage-soft)", color: "var(--accent-sage)" }}
            >
              Back to Today
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
          {allDays.map((day) => {
            const selected = day.date === selectedDay;
            return (
              <button
                key={day.date}
                ref={day.date === todayIso ? todayRef : null}
                type="button"
                disabled={day.locked}
                onClick={() => !day.locked && setSelectedDay(day.date)}
                className="flex flex-col items-center justify-center min-w-[46px] py-2 px-2 rounded-xl border shrink-0 transition-colors cursor-pointer disabled:opacity-25 disabled:cursor-default"
                style={{
                  backgroundColor: selected ? "var(--accent-sage-soft)" : "var(--bg-elevated)",
                  borderColor: selected ? "var(--accent-sage)" : "var(--border-subtle)",
                }}
              >
                <span className="text-[10px] uppercase" style={{ color: "var(--text-secondary)" }}>
                  {day.weekday}
                </span>
                <span className="text-sm font-semibold tabular-nums">{day.dayNumber}</span>
              </button>
            );
          })}
        </div>
      </section>

      
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-semibold tracking-tight">
            {isToday ? "Your Habits Today" : `Habits · ${selectedDateObj.toFormat("ccc, LLL d")}`}
          </h1>

          <button
            type="button"
            onClick={() => {
              ResetHabitData();
              SetHabitMode("Create");
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold min-h-[42px] cursor-pointer"
            style={{ backgroundColor: "var(--accent-sage)", color: "#111518" }}
          >
            <Plus className="w-4 h-4" />
            <span>Create Habit</span>
          </button>
        </div>

        {Array.isArray(AllHabits) && AllHabits.length > 0 ? (
          <div className="space-y-3">
            {AllHabits.map((habit) => {
              const status = HabitTrackData[habit._id]?.status === "completed" ? "completed" : "pending";
              const isCompleted = status === "completed";
              const pct = isCompleted ? 100 : 0;
              const tier = PRIORITY_TIERS.find((t) => t.id === habit.priority);
              const cues = getHabitCues(habit);
              const activeCueIdx = (cueIndexByHabit[habit._id] || 0) % Math.max(1, cues.length);
              const displayedCue = cueDrafts[habit._id] ?? (cues[activeCueIdx] || "");

              return (
                <article
                  key={habit._id}
                  className="p-5 rounded-2xl border space-y-3.5 transition-colors"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: isCompleted
                      ? "color-mix(in srgb, var(--accent-sage) 45%, var(--border-subtle))"
                      : "var(--border-subtle)",
                    boxShadow: "var(--shadow-card)",
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0 flex-1">
                      <button
                        type="button"
                        disabled={!!isLoading[habit._id]}
                        onClick={() => toggleStatus(habit._id)}
                        aria-label={isCompleted ? `Mark ${habit.title} pending` : `Complete ${habit.title}`}
                        className="mt-0.5 w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:opacity-50"
                        style={{
                          backgroundColor: isCompleted ? "var(--accent-sage)" : "var(--bg-elevated)",
                          borderColor: isCompleted ? "var(--accent-sage)" : "var(--border-subtle)",
                          color: isCompleted ? "#111518" : "transparent",
                        }}
                      >
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      </button>

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2
                            className="text-base sm:text-lg font-semibold truncate"
                            style={{
                              textDecoration: isCompleted ? "line-through" : "none",
                              opacity: isCompleted ? 0.78 : 1,
                            }}
                          >
                            {habit.title}
                          </h2>
                          {tier && (
                            <span
                              className="text-[11px] font-medium px-2.5 py-0.5 rounded-full"
                              style={{ backgroundColor: "var(--bg-elevated)", color: "var(--text-secondary)" }}
                            >
                              {tier.label}
                            </span>
                          )}
                          <span
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-full capitalize"
                            style={{
                              backgroundColor: isCompleted ? "var(--accent-sage-soft)" : "var(--bg-elevated)",
                              color: isCompleted ? "var(--accent-sage)" : "var(--text-secondary)",
                            }}
                          >
                            {status}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums" style={{ color: "var(--text-secondary)" }}>
                          <span>Progress: {pct}%</span>
                          {habit.duration?.value && (
                            <>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {habit.duration.value} {habit.duration.unit || "minutes"}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleHabitClick(habit._id)}
                      aria-label={`Edit ${habit.title}`}
                      className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer"
                      style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>

                  
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "var(--bg-elevated)" }}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: "var(--accent-sage)" }}
                    />
                  </div>

                  
                  {cues.length > 0 && (
                    <div
                      className="px-3.5 py-2.5 rounded-xl border space-y-1"
                      style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--accent-sage)" }}>
                          Step 1 — Ignition Cue {cues.length > 1 ? `(${activeCueIdx + 1}/${cues.length})` : ""}
                        </span>
                        {cues.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              setCueDrafts((prev) => {
                                const copy = { ...prev };
                                delete copy[habit._id];
                                return copy;
                              });
                              setCueIndexByHabit((prev) => ({
                                ...prev,
                                [habit._id]: ((prev[habit._id] || 0) + 1) % cues.length,
                              }));
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-medium cursor-pointer"
                            style={{ color: "var(--accent-amber)" }}
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>Try backup cue</span>
                          </button>
                        )}
                      </div>

                      {habit.isCuePermanent !== false || activeCueIdx > 0 ? (
                        <p className="text-sm font-medium leading-snug">{displayedCue}</p>
                      ) : (
                        <input
                          type="text"
                          aria-label={`Step 1 cue for ${habit.title}`}
                          value={displayedCue}
                          onChange={(e) =>
                            setCueDrafts((prev) => ({ ...prev, [habit._id]: e.target.value }))
                          }
                          onBlur={() => handleSaveInlineCue(habit, displayedCue)}
                          className="w-full bg-transparent border-b pb-1 text-sm font-medium focus:outline-none"
                          style={{ borderColor: "var(--border-subtle)" }}
                        />
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div
            className="p-8 rounded-2xl border text-center space-y-4"
            style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
          >
            <div
              className="w-11 h-11 rounded-xl mx-auto flex items-center justify-center"
              style={{ backgroundColor: "var(--accent-sage-soft)", color: "var(--accent-sage)" }}
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-semibold">No habits yet</h2>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                Start by creating your first habit above.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default Hero;
