import Joi from 'joi';

const HabitSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().allow('', null).optional(),
    frequency: Joi.object({
        Daily: Joi.object({
            default: Joi.boolean().default(true).optional(),
        }).optional(),
        SpecificDays: Joi.object({
            default: Joi.boolean().default(false).optional(),
            days: Joi.array().items(Joi.string().valid('Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun')).default([]).required(),
        }).required(),
        WeeklyGoal: Joi.object({
            default: Joi.boolean().default(false).optional(),
            timesPerWeek: Joi.number().integer().min(1).max(7).allow(null).optional(),
        }).required(),
        MonthlyGoal: Joi.object({
            default: Joi.boolean().default(false).optional(),
            timesPerMonth: Joi.number().integer().min(1).max(31).allow(null).optional(),
        }).required(),
    }).required(),
    habitType: Joi.string().valid('Quick Action', 'Time Based').required(),
    reminder: Joi.boolean().default(false),
    priority: Joi.string().allow('', null).required(),
    cueText: Joi.string().allow('', null).required(),
    extraCues: Joi.array().items(Joi.string()).optional(),
    isCuePermanent: Joi.boolean().optional(),
});

export default HabitSchema;
