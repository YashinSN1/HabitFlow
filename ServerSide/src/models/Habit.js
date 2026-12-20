import mongoose from "mongoose";

const HabitSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true },

    duration: {
      value: {
        type: Number,
        default: 20,
      },
      unit: {
        type: String,
        enum: ["minutes", "hours"],
        default: "minutes",
      },
    },

    frequency: {
      Daily: {
        default: { type: Boolean, default: true },
      },
      SpecificDays: {
        default: { type: Boolean, default: false },
        days: { type: [String], default: [] },
      },
      WeeklyGoal: {
        default: { type: Boolean, default: false },
        timesPerWeek: { type: Number, default: null },
      },
      MonthlyGoal: {
        default: { type: Boolean, default: false },
        timesPerMonth: { type: Number, default: null },
      },
    },
    habitType: {
      type: String,
      enum: [
        "Quick Action",
        "Time Based"
      ]
    }
    ,
    reminder: { type: Boolean, default: false },

    priority: {
      type: String,
      default: "growth",
    },
    cueText: { type: String, default: "" },
    extraCues: { type: [String], default: [] },
    isCuePermanent: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const Habit = mongoose.models.Habit || mongoose.model("Habit", HabitSchema);
export default Habit;
