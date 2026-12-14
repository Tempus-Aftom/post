const { Schema, model } = require('mongoose');

const field = (name, max) => ({
  type: String,
  trim: true,
  required: [true, `${name} is required`],
  maxlength: [max, `${name} must be at most ${max} characters`],
});

const postSchema = new Schema(
  {
    title: field('Title', 120),
    description: field('Description', 5000),
    author: field('Author', 60),
  },
  { timestamps: true }
);

module.exports = model('Post', postSchema);
