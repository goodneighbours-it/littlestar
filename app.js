const composer = document.querySelector('#composer');
const postText = document.querySelector('#post-text');
const feed = document.querySelector('#posts');
const postTemplate = document.querySelector('#post-template');
const feedback = document.querySelector('#feedback');
const join = document.querySelector('#join');

for (const control of document.querySelectorAll('#composer, #join, [data-like], .comment-form')) {
  control.hidden = false;
}

composer.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = postText.value.trim();
  if (!text) return;

  const post = postTemplate.content.cloneNode(true);
  post.querySelector('.post-text').textContent = text;
  feed.prepend(post);
  composer.reset();
  feedback.textContent = 'Post pubblicato nella demo.';
});

feed.addEventListener('click', (event) => {
  const button = event.target.closest('[data-like]');
  if (!button) return;

  const liked = button.getAttribute('aria-pressed') === 'true';
  const count = button.parentElement.querySelector('.reactions');
  const nextCount = parseInt(count.textContent, 10) + (liked ? -1 : 1);
  button.setAttribute('aria-pressed', String(!liked));
  count.textContent = nextCount === 1 ? '1 apprezzamento' : `${nextCount} apprezzamenti`;
  feedback.textContent = count.textContent;
});

feed.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const text = form.elements.comment.value.trim();
  if (!text) return;

  const comment = document.createElement('p');
  const author = document.createElement('strong');
  author.textContent = 'Sara e Otto';
  comment.append(author, ` ${text}`);
  form.previousElementSibling.append(comment);
  form.reset();
  feedback.textContent = 'Commento aggiunto nella demo.';
});

join.addEventListener('click', () => {
  const joined = join.getAttribute('aria-pressed') === 'true';
  join.setAttribute('aria-pressed', String(!joined));
  const attendance = joined ? '4 partecipanti' : '5 partecipanti, incluso te';
  document.querySelector('#attendance').textContent = attendance;
  feedback.textContent = attendance;
});
