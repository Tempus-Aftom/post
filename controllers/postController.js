const Post = require('../models/Post');

// Take only the allowed fields from the request body
const pick = ({ title, description, author } = {}) => ({ title, description, author });

// One view serves the whole management page: form (create or edit) + list
async function render(res, { form = {}, editId = null, errors = [], status = 200 } = {}) {
  const posts = await Post.find().sort({ createdAt: -1 }).lean();
  res.status(status).render('index', { posts, form, editId, errors });
}

async function save(res, action, state) {
  try {
    await action();
    res.redirect('/posts');
  } catch (err) {
    if (err.name !== 'ValidationError') throw err;
    const errors = Object.values(err.errors).map((e) => e.message);
    await render(res, { ...state, errors, status: 400 });
  }
}

exports.list = (req, res) => render(res);

exports.edit = async (req, res) => {
  const post = await Post.findById(req.params.id).lean();
  if (!post) return res.status(404).send('Post not found');
  await render(res, { form: post, editId: req.params.id });
};

exports.create = (req, res) => {
  const data = pick(req.body);
  return save(res, () => Post.create(data), { form: data });
};

exports.update = (req, res) => {
  const data = pick(req.body);
  const { id } = req.params;
  return save(
    res,
    async () => {
      const post = await Post.findByIdAndUpdate(id, data, { runValidators: true });
      if (!post) throw Object.assign(new Error(), { name: 'CastError', path: '_id' });
    },
    { form: data, editId: id }
  );
};

exports.remove = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.redirect('/posts');
};
