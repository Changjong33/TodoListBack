const Joi = require('joi');

const createTodoSchema = Joi.object({
    text: Joi.string().required().messages({
        'string.empty': 'Text is required',
        'any.required': 'Text is required'
    }),
    date: Joi.string().optional().allow(null, ''),
    completed: Joi.boolean().optional(),
    order: Joi.number().optional()
});

const updateTodoSchema = Joi.object({
    text: Joi.string().optional().allow(''),
    completed: Joi.boolean().optional(),
    date: Joi.string().optional().allow(null, ''),
    order: Joi.number().optional()
});

const reorderTodosSchema = Joi.object({
    todos: Joi.array().items(
        Joi.object({
            id: Joi.string().required(),
            order: Joi.number().required().allow(null) // Allow null if not strictly enforced, but usually order is number
        }).unknown(true) // Allow other fields in the object
    ).required()
});

module.exports = {
    createTodoSchema,
    updateTodoSchema,
    reorderTodosSchema
};
