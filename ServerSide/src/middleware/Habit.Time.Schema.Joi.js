import Joi from 'joi';

const HabitTimeSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().allow('', null).optional(),

    category: Joi.object({
        icon: Joi.string().allow('', null).optional(),
        name: Joi.string().allow('', null).optional(),
    }).optional(),

    frequency: Joi.object({
        frequencyType: Joi.string().valid('Daily', 'Weekly', 'Monthly', '').default('Daily'),
        days: Joi.array().items(Joi.string()).default([]),
        months: Joi.object({
            DaysInMonths: Joi.array().items(Joi.number()).default([]),
        }).optional(),
    }).required(),
    habitType: Joi.string().valid('Non Time Bound', 'Time Bound').required(),
    duration: Joi.object({
        value: Joi.number().default(2).required(),

        unit: Joi.string()
            .valid('minutes', 'hours', 'seconds')
            .default('minutes')
            .required(),
    }).required(),
    reminder: Joi.boolean().default(false),
    priority: Joi.string().allow('', null).required(),
    cueText: Joi.string().allow('', null).optional(),
    extraCues: Joi.array().items(Joi.string()).optional(),
    isCuePermanent: Joi.boolean().optional(),
}).strip().unknown(true);

export default HabitTimeSchema;
