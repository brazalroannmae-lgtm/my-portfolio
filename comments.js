(() => {
  const section = document.getElementById('comments');
  if (!section) return alert('No section with id="comments" was found in index.html');

  section.innerHTML = `
    <h2 class="section__title">Comments</h2>
    <div class="comments__container container grid" id="cm-list"></div>
    <form class="comments__form container" id="cm-form">
      <h3>Leave a comment</h3>
      <label for="cm-name">Your name</label>
      <input id="cm-name" name="name" maxlength="80" required>
      <label for="cm-text">Your comment</label>
      <textarea id="cm-text" name="comment" rows="4" maxlength="1500" required></textarea>
      <button class="button" type="submit">Post Comment</button>
      <p id="cm-status" role="status"></p>
    </form>`;

  const list = document.getElementById('cm-list'),
        form = document.getElementById('cm-form'),
        status = document.getElementById('cm-status');

  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    return el;
  };

  const send = async (options) => {
    if (!location.protocol.startsWith('http') || location.port === '5500')
      throw new Error('Open this page through XAMPP: http://localhost/your-folder/');
    const res = await fetch('comments.php', options);
    let data;
    try { data = await res.json(); }
    catch { throw new Error('comments.php did not run. Check that it is beside index.html and Apache is on.'); }
    if (!res.ok) throw new Error(data.error);
    list.replaceChildren(...data.map(c => {
      const card = make('article', 'comment__card', '');
      card.append(make('p', 'comment__text', c.comment), make('h3', 'comment__name', c.name));
      return card;
    }));
  };

  send().catch(e => status.textContent = e.message);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Posting...';
    try {
      await send({ method: 'POST', body: new FormData(form) });
      form.reset();
      status.textContent = 'Comment posted!';
    } catch (err) {
      status.textContent = err.message;
    }
  });
})();
