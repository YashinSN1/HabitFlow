import Joi from "joi";

const TrackHabitData = Joi.object({
  status: Joi.string().valid("pending", "completed").required(),

  date: Joi.date().iso().required(),

  type: Joi.string().valid("create", "log").required(),

  notes: Joi.string().max(500).allow("", null).default(""),
  habitType: Joi.string().valid('Quick Action', 'Time Based').required(),
  duration: Joi.object({
    value: Joi.number().default(20).optional(),

    unit: Joi.string()
      .valid('minutes', 'hours', 'seconds')
      .default('minutes')
      .optional(),
  }).optional(),
  logReason: Joi.string().max(200).allow("", null).default(""),
});

export default TrackHabitData;
