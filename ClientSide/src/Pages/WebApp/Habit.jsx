import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Plus, Trash2, X } from "lucide-react";
import Frequency from "./Frequency";
const DAILY_PRESETS = [
  { label: "20m / day", minutes: 20 },
  { label: "30m / day", minutes: 30 },
  { label: "45m / day", minutes: 45 },
  { label: "60m / day", minutes: 60 },
  { label: "90m / day", minutes: 90 },
  { label: "2h / day", minutes: 120 },
];

export const PRIORITY_TIERS = [
  { id: "core", label: "Core Pillar", description: "Non-negotiable in my life right now" },
  { id: "growth", label: "Active Growth", description: "Important, build steadily" },
  { id: "nice", label: "Nice-to-Have", description: "Do when time allows" },
];

function Habit({
  CurrentMode,
  CancelMode,
  HabitData,
  SetHabitData,
  createHabit,
  editHabit,
  deleteHabit,
  IsCreateOrEdit,
  SetIsCreateOrEdit,
}) {
  const [step, setStep] = useState(1);
  const [customDaily, setCustomDaily] = useState("");
  const [newCueDraft, setNewCueDraft] = useState("");
  useEffect(() => {
    if (CurrentMode === "Create") {
      setStep(1);
      setCustomDaily("");
    }
    setNewCueDraft("");
  }, [CurrentMode]);

  if (!CurrentMode) return null;

  const dailyMinutes = Number(HabitData?.duration?.value) || 30;
  const extraCues = Array.isArray(HabitData?.extraCues) ? HabitData.extraCues : [];

  const setDailyMinutes = (mins) => {
    SetHabitData((prev) => ({
      ...prev,
      habitType: "Time Based",
      duration: { value: Math.max(20, mins), unit: "minutes" },
    }));
  };

  const handleAddExtraCue = () => {
    const trimmed = newCueDraft.trim();
    if (!trimmed) return;
    if (!extraCues.includes(trimmed) && trimmed !== (HabitData.cueText || "").trim()) {
      SetHabitData((prev) => ({
        ...prev,
        extraCues: [...(prev.extraCues || []), trimmed],
      }));
    }
    setNewCueDraft("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (IsCreateOrEdit) return;
    SetIsCreateOrEdit(true);
    Promise.resolve(CurrentMode === "Edit" ? editHabit() : createHabit()).finally(() =>
      SetIsCreateOrEdit(false)
    );
  };

  
  if (CurrentMode === "Create") {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
        style={{ background: "rgba(12, 14, 18, 0.68)", backdropFilter: "blur(4px)" }}
      >
        <div
          className="w-full max-w-lg rounded-2xl border overflow-hidden"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <div
            className="px-6 py-4 flex items-center justify-between border-b"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent-sage)" }}>
              Step {step} of 3
            </span>
            <button
              type="button"
              onClick={CancelMode}
              aria-label="Cancel creation"
              className="w-9 h-9 flex items-center justify-center rounded-lg cursor-pointer"
              style={{ color: "var(--text-secondary)" }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 sm:p-7 space-y-5">
           

            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h2 className="text-md font-semibold">
                    What are you building, and what&rsquo;s your daily commitment?
                  </h2>
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    Set a clear daily target so your progress bar tracks today&rsquo;s focus cleanly.
                  </p>
                </div>

                <div className="w-full flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => SetHabitData((prev) => ({ ...prev, habitType: "Time Based" }))}
                    className="py-2 px-3 flex flex-col w-full border rounded-xl text-left transition-colors cursor-pointer"
                    style={{
                      backgroundColor:
                        HabitData.habitType === "Time Based"
                          ? "var(--accent-sage-soft)"
                          : "var(--bg-elevated)",
                      borderColor:
                        HabitData.habitType === "Time Based"
                          ? "var(--accent-sage)"
                          : "var(--border-subtle)",
                    }}
                  >
                    <h3
                      className="text-[12px] md:text-sm font-semibold"
                      style={{
                        color:
                          HabitData.habitType === "Time Based"
                            ? "var(--accent-sage)"
                            : "var(--text-primary)",
                      }}
                    >
                      Time-Based
                    </h3>
                    <span className="text-[8px] md:text-xs opacity-75">Pomdoro Focus(25m)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => SetHabitData((prev) => ({ ...prev, habitType: "Quick Action" }))}
                    className="py-2 px-3 flex flex-col w-full border rounded-xl text-left transition-colors cursor-pointer"
                    style={{
                      backgroundColor:
                        HabitData.habitType === "Quick Action"
                          ? "var(--accent-sage-soft)"
                          : "var(--bg-elevated)",
                      borderColor:
                        HabitData.habitType === "Quick Action"
                          ? "var(--accent-sage)"
                          : "var(--border-subtle)",
                    }}
                  >
                    <h3
                      className="text-[12px] md:text-sm font-semibold"
                      style={{
                        color:
                          HabitData.habitType === "Quick Action"
                            ? "var(--accent-sage)"
                            : "var(--text-primary)",
                      }}
                    >
                      Quick Actions
                    </h3>
                    <span className="text-[8px] md:text-xs opacity-75">cue + Check-Ins</span>
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Habit name (e.g., Deep Coding, Strength Training)"
                  value={HabitData.title}
                  onChange={(e) => SetHabitData((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm min-h-[44px]"
                  style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
                />

                <input
                  type="text"
                  placeholder="Your motivating 'Why' (optional)"
                  value={HabitData.description}
                  onChange={(e) => SetHabitData((prev) => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm min-h-[44px]"
                  style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
                />

                <div className={`space-y-2 ${HabitData.habitType === "Time Based" ? "block" : "hidden"}`}>
                  <span className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                    Daily commitment (min 20m)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {DAILY_PRESETS.map((p) => (
                      <button
                        key={p.minutes}
                        type="button" 
                        onClick={() => {
                          setDailyMinutes(p.minutes);
                          setCustomDaily("");
                        }}
                        className="px-3.5 py-2 rounded-xl text-xs font-medium border min-h-[38px] tabular-nums cursor-pointer"
                        style={{
                          backgroundColor:
                            dailyMinutes === p.minutes && !customDaily
                              ? "var(--accent-sage-soft)"
                              : "var(--bg-elevated)",
                          borderColor:
                            dailyMinutes === p.minutes && !customDaily
                              ? "var(--accent-sage)"
                              : "var(--border-subtle)",
                          color:
                            dailyMinutes === p.minutes && !customDaily
                              ? "var(--accent-sage)"
                              : "var(--text-primary)",
                        }}
                      >
                        {p.label}
                      </button>
                    ))}
                    <input
                      type="number"
                      min={20}
                      max={480}
                      placeholder="Custom min"
                      value={customDaily}
                      onChange={(e) => {
                        setCustomDaily(e.target.value);
                        const val = Number(e.target.value);
                        if (val >= 20) setDailyMinutes(val);
                      }}
                      className="w-28 px-3 py-2 rounded-xl border text-xs min-h-[38px] tabular-nums"
                      style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
                    />
                  </div>
                </div>

                <Frequency HabitData={HabitData} SetHabitData={SetHabitData} />

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    disabled={!HabitData.title.trim()}
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold min-h-[44px] disabled:opacity-40 cursor-pointer"
                    style={{ backgroundColor: "var(--accent-sage)", color: "#111518" }}
                  >
                    <span>Next: Ignition Cue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold">What is the exact physical Step 1 to start?</h2>
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    Keep it tiny and physical. You can add backup Step 1 cues later in Edit anytime.
                  </p>
                </div>

                <input
                  type="text"
                  placeholder="Step 1 physical action (e.g., Open editor to one file)"
                  value={HabitData.cueText || ""}
                  onChange={(e) => SetHabitData((prev) => ({ ...prev, cueText: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-sm min-h-[44px]"
                  style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
                />

                <label className="flex items-center gap-2.5 text-xs cursor-pointer" style={{ color: "var(--text-secondary)" }}>
                  <input
                    type="checkbox"
                    checked={HabitData.isCuePermanent !== false}
                    onChange={(e) => SetHabitData((prev) => ({ ...prev, isCuePermanent: e.target.checked }))}
                    className="w-4 h-4 accent-[var(--accent-sage)]"
                  />
                  <span>Lock this cue permanently (uncheck if you prefer tweaking it each day)</span>
                </label>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border min-h-[44px] cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    disabled={!(HabitData.cueText || "").trim()}
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold min-h-[44px] disabled:opacity-40 cursor-pointer"
                    style={{ backgroundColor: "var(--accent-sage)", color: "#111518" }}
                  >
                    <span>Next: Priority Tier</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold">Where does this fit in your life right now?</h2>
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    Choose an honest priority tier for this habit.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {PRIORITY_TIERS.map((tier) => {
                    const selected = (HabitData.priority || "growth") === tier.id;
                    return (
                      <label
                        key={tier.id}
                        className="flex items-start gap-3 p-4 rounded-xl border cursor-pointer"
                        style={{
                          backgroundColor: selected ? "var(--accent-sage-soft)" : "var(--bg-elevated)",
                          borderColor: selected ? "var(--accent-sage)" : "var(--border-subtle)",
                        }}
                      >
                        <input
                          type="radio"
                          name="hf-create-priority"
                          value={tier.id}
                          checked={selected}
                          onChange={() => SetHabitData((prev) => ({ ...prev, priority: tier.id }))}
                          className="mt-0.5 accent-[var(--accent-sage)]"
                        />
                        <div>
                          <p className="text-sm font-medium">{tier.label}</p>
                          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                            {tier.description}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border min-h-[44px] cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    disabled={IsCreateOrEdit}
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold min-h-[44px] disabled:opacity-50 cursor-pointer"
                    style={{ backgroundColor: "var(--accent-sage)", color: "#111518" }}
                  >
                    <Check className="w-4 h-4" />
                    <span>{IsCreateOrEdit ? "Saving..." : "Save Habit"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: "rgba(12, 14, 18, 0.68)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="w-full max-w-lg rounded-2xl border max-h-[90dvh] flex flex-col overflow-hidden"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
          boxShadow: "var(--shadow-card)",
        }}
      >
        <div
          className="px-6 py-4 flex items-center justify-between border-b shrink-0"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <h2 className="text-lg font-semibold tracking-tight">Edit Habit</h2>
          <button
            type="button"
            onClick={CancelMode}
            aria-label="Close edit modal"
            className="w-9 h-9 flex items-center justify-center rounded-lg cursor-pointer"
            style={{ color: "var(--text-secondary)" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          <div className="space-y-1.5">
            <label htmlFor="hf-edit-title" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Habit Name
            </label>
            <input
              id="hf-edit-title"
              type="text"
              required
              value={HabitData.title}
              onChange={(e) => SetHabitData((prev) => ({ ...prev, title: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm min-h-[42px]"
              style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="hf-edit-why" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Motivating Goal (&ldquo;Why&rdquo;)
            </label>
            <input
              id="hf-edit-why"
              type="text"
              value={HabitData.description || ""}
              onChange={(e) => SetHabitData((prev) => ({ ...prev, description: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm min-h-[42px]"
              style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="hf-edit-daily" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Daily Commitment (minutes)
            </label>
            <input
              id="hf-edit-daily"
              type="number"
              min={20}
              max={480}
              step={5}
              value={dailyMinutes}
              onChange={(e) => setDailyMinutes(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm min-h-[42px] tabular-nums"
              style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="hf-edit-cue" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Primary Ignition Cue (Step 1)
            </label>
            <input
              id="hf-edit-cue"
              type="text"
              required
              value={HabitData.cueText || ""}
              onChange={(e) => SetHabitData((prev) => ({ ...prev, cueText: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm min-h-[42px]"
              style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
            />
            <label className="flex items-center gap-2 pt-1 text-xs cursor-pointer" style={{ color: "var(--text-secondary)" }}>
              <input
                type="checkbox"
                checked={HabitData.isCuePermanent !== false}
                onChange={(e) => SetHabitData((prev) => ({ ...prev, isCuePermanent: e.target.checked }))}
                className="w-4 h-4 accent-[var(--accent-sage)]"
              />
              <span>Lock cue permanently (uncheck to tweak daily)</span>
            </label>
          </div>

          
          <div className="space-y-2">
            <span className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Backup Step 1 Cues (optional)
            </span>
            {extraCues.length > 0 && (
              <ul className="space-y-1.5">
                {extraCues.map((cue, idx) => (
                  <li
                    key={`${cue}-${idx}`}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs"
                    style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
                  >
                    <span className="truncate">{cue}</span>
                    <button
                      type="button"
                      onClick={() =>
                        SetHabitData((prev) => ({
                          ...prev,
                          extraCues: (prev.extraCues || []).filter((_, i) => i !== idx),
                        }))
                      }
                      className="p-1 cursor-pointer"
                      style={{ color: "var(--accent-amber)" }}
                      aria-label={`Remove cue ${cue}`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Add an alternative Step 1 cue..."
                value={newCueDraft}
                onChange={(e) => setNewCueDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddExtraCue();
                  }
                }}
                className="flex-1 px-3 py-2 rounded-xl border text-xs min-h-[38px]"
                style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
              />
              <button
                type="button"
                onClick={handleAddExtraCue}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium border min-h-[38px] cursor-pointer"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              Priority Tier
            </span>
            <div className="space-y-2">
              {PRIORITY_TIERS.map((tier) => {
                const selected = (HabitData.priority || "growth") === tier.id;
                return (
                  <label
                    key={tier.id}
                    className="flex items-start gap-3 p-3 rounded-xl border cursor-pointer"
                    style={{
                      backgroundColor: selected ? "var(--accent-sage-soft)" : "var(--bg-elevated)",
                      borderColor: selected ? "var(--accent-sage)" : "var(--border-subtle)",
                    }}
                  >
                    <input
                      type="radio"
                      name="hf-edit-priority"
                      value={tier.id}
                      checked={selected}
                      onChange={() => SetHabitData((prev) => ({ ...prev, priority: tier.id }))}
                      className="mt-0.5 accent-[var(--accent-sage)]"
                    />
                    <div>
                      <p className="text-sm font-medium">{tier.label}</p>
                      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                        {tier.description}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="pt-3 flex items-center justify-between gap-3 border-t" style={{ borderColor: "var(--border-subtle)" }}>
            <button
              type="button"
              onClick={() => deleteHabit(HabitData._id)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs font-semibold min-h-[42px] cursor-pointer"
              style={{ borderColor: "var(--border-subtle)", color: "var(--accent-amber)" }}
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Habit</span>
            </button>

            <button
              type="submit"
              disabled={IsCreateOrEdit}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold min-h-[42px] disabled:opacity-50 cursor-pointer"
              style={{ backgroundColor: "var(--accent-sage)", color: "#111518" }}
            >
              {IsCreateOrEdit ? "Saving..." : "Save Changes"}
            </button>
          </div>    
        </form>
      </div>
    </div>
  );
}

export default Habit;
