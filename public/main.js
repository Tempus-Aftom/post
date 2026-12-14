document.querySelectorAll('.delete').forEach((form) => {
  form.addEventListener('submit', (event) => {
    if (!confirm('Delete this post?')) event.preventDefault();
  });
});
