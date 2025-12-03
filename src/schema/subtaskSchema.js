const Joi = require('joi');

const createSubtaskSchema = Joi.object({
    text: Joi.string().required().messages({
        'string.empty': 'Text is required',
        'any.required': 'Text is required'
    }),
    completed: Joi.boolean().optional()
});

const updateSubtaskSchema = Joi.object({
    text: Joi.string().optional().allow(''),
    completed: Joi.boolean().optional()
});

module.exports = {
    createSubtaskSchema,
    updateSubtaskSchema
};
