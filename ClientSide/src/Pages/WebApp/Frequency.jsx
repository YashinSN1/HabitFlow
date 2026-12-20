import { useState } from "react";

const TABS = [
  { id: "Daily", label: "Daily", desc: "Show up every day" },
  { id: "Specific Days", label: "Specific Days", desc: "Choose exact days of the week" },
  { id: "Weekly", label: "Weekly Goal", desc: "Flexible X times per week" },
  { id: "Monthly", label: "Monthly Goal", desc: "Flexible X times per month" },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WEEKLY_NUMS = [1, 2, 3, 4, 5, 6];
const MONTHLY_NUMS = [1, 2, 4, 8, 12, 15];

function Frequency({ HabitData, SetHabitData }) {
  const [tab, setTab] = useState("Daily");
  const freq = HabitData.frequency;

  function chooseTab(id) {
    setTab(id);
    SetHabitData({
      ...HabitData,
      frequency: {
        Daily: { default: id === "Daily" },
        SpecificDays: { ...freq.SpecificDays, default: id === "Specific Days" },
        WeeklyGoal: { ...freq.WeeklyGoal, default: id === "Weekly" },
        MonthlyGoal: { ...freq.MonthlyGoal, default: id === "Monthly" },
      },
    });
  }

  function toggleDay(day) {
    const oldDays = freq.SpecificDays.days || [];
    const newDays = oldDays.includes(day)
      ? oldDays.filter((d) => d !== day)
      : [...oldDays, day];

    SetHabitData({
      ...HabitData,
      frequency: { ...freq, SpecificDays: { ...freq.SpecificDays, days: newDays } },
    });
  }

  function setGoal(num) {
    if (tab === "Weekly") {
      SetHabitData({
        ...HabitData,
        frequency: { ...freq, WeeklyGoal: { ...freq.WeeklyGoal, timesPerWeek: num } },
      });
    } else {
      SetHabitData({
        ...HabitData,
        frequency: { ...freq, MonthlyGoal: { ...freq.MonthlyGoal, timesPerMonth: num } },
      });
    }
  }

  const nums = tab === "Weekly" ? WEEKLY_NUMS : MONTHLY_NUMS;
  const max = tab === "Weekly" ? 7 : 31;
  const count = tab === "Weekly" ? freq.WeeklyGoal.timesPerWeek : freq.MonthlyGoal.timesPerMonth;

  return (
    <div className="space-y-3">
      <span className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
        Frequency &amp; Schedule
      </span>

      <div className="grid grid-cols-2 gap-2">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => chooseTab(t.id)}
              className="p-2.5 rounded-xl border text-left cursor-pointer"
              style={{
                backgroundColor: active ? "var(--accent-sage-soft)" : "var(--bg-elevated)",
                borderColor: active ? "var(--accent-sage)" : "var(--border-subtle)",
              }}
            >
              <p className="text-xs font-semibold" style={{ color: active ? "var(--accent-sage)" : "var(--text-primary)" }}>
                {t.label}
              </p>
              <p className="text-[11px]" style={{ color: "var(--text-secondary)" }}>{t.desc}</p>
            </button>
          );
        })}
      </div>

      {tab === "Specific Days" && (
        <div className="p-3 rounded-xl border space-y-2.5" style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}>
          <span className="block text-[11px] font-medium" style={{ color: "var(--text-secondary)" }}>
            Choose days of week (unscheduled days are protected Rest Days)
          </span>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {DAYS.map((day) => {
              const active = freq.SpecificDays.days.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className="w-full min-h-[38px] py-2.5 px-2.5 rounded-lg text-xs font-semibold border cursor-pointer"
                  style={{
                    backgroundColor: active ? "var(--accent-sage)" : "var(--bg-surface)",
                    borderColor: active ? "var(--accent-sage)" : "var(--border-subtle)",
                    color: active ? "#111518" : "var(--text-secondary)",
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {(tab === "Weekly" || tab === "Monthly") && (
        <div className="p-3 rounded-xl border space-y-2" style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}>
          <span className="block text-[11px] font-medium" style={{ color: "var(--text-secondary)" }}>
            {tab === "Weekly" ? "How many days per week?" : "How many days per month?"}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {nums.map((n) => {
              const active = Number(count) === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => setGoal(n)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer"
                  style={{
                    backgroundColor: active ? "var(--accent-sage)" : "var(--bg-surface)",
                    borderColor: active ? "var(--accent-sage)" : "var(--border-subtle)",
                    color: active ? "#111518" : "var(--text-primary)",
                  }}
                >
                  {n}x
                </button>
              );
            })}
            <input
              type="number"
              min={1}
              max={max}
              value={count || ""}
              onChange={(e) => setGoal(e.target.value ? Math.min(max, Math.max(1, Number(e.target.value))) : null)}
              placeholder="Custom"
              className="w-20 px-2.5 py-1.5 rounded-lg border text-xs"
              style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Frequency;
