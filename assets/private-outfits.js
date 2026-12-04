(() => {
  const dialog = document.getElementById('outfit-dialog');
  const open = document.getElementById('outfit-open');
  const close = document.getElementById('outfit-close');
  const lock = document.getElementById('outfit-lock');
  const form = document.getElementById('outfit-form');
  const password = document.getElementById('outfit-passphrase');
  const status = document.getElementById('outfit-status');
  const gallery = document.getElementById('outfit-gallery');
  let generation = 0;

  function lockGallery() {
    generation += 1;
    gallery.replaceChildren();
    gallery.hidden = true;
    lock.hidden = true;
    form.hidden = false;
    password.value = '';
    status.textContent = '';
  }

  function loadImage(dataUrl) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Could not load an outfit image.'));
      image.src = dataUrl;
    });
  }

  function cropLook(board, panel, boardIndex) {
    const canvas = document.createElement('canvas');
    const boundaries = [
      [0, 307, 615, 921, 1221, 1536],
      [0, 314, 608, 894, 1186, 1536]
    ][boardIndex];
    const scale = board.naturalWidth / 1536;
    const left = boundaries[panel] * scale;
    const panelWidth = (boundaries[panel + 1] - boundaries[panel]) * scale;
    const sideInset = Math.round(12 * scale);
    const verticalInset = Math.round(board.naturalHeight * .05);
    canvas.width = Math.round(panelWidth - sideInset * 2);
    canvas.height = board.naturalHeight - verticalInset * 2;
    canvas.getContext('2d').drawImage(
      board,
      left + sideInset, verticalInset,
      panelWidth - sideInset * 2, board.naturalHeight - verticalInset * 2,
      0, 0, canvas.width, canvas.height
    );
    return canvas.toDataURL('image/webp', .9);
  }

  function renderLookbook(data, boards) {
    const sections = [
      { title: 'Los Angeles · Dec 4–8', looks: data.looks.slice(0, 5), board: boards[0], boardIndex: 0 },
      { title: 'LA to Las Vegas · Dec 9–13', looks: data.looks.slice(5), board: boards[1], boardIndex: 1 }
    ];
    const fragment = document.createDocumentFragment();
    for (const section of sections) {
      const heading = document.createElement('h3');
      heading.textContent = section.title;
      const grid = document.createElement('div');
      grid.className = 'outfit-grid';
      section.looks.forEach((look, index) => {
        const card = document.createElement('article');
        card.className = 'outfit-card';
        const image = document.createElement('img');
        image.alt = `Outfit for ${look.date}: ${look.clothes}`;
        image.src = cropLook(section.board, index, section.boardIndex);
        const body = document.createElement('div');
        body.className = 'outfit-card-body';
        const date = document.createElement('strong');
        date.textContent = look.date;
        const place = document.createElement('span');
        place.textContent = look.place;
        const clothes = document.createElement('p');
        clothes.textContent = look.clothes;
        body.append(date, place, clothes);
        card.append(image, body);
        grid.append(card);
      });
      fragment.append(heading, grid);
    }
    gallery.replaceChildren(fragment);
  }

  open.addEventListener('click', () => {
    dialog.showModal();
    password.focus();
  });
  close.addEventListener('click', () => dialog.close());
  lock.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', lockGallery);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const attempt = ++generation;
    const phrase = password.value;
    status.textContent = 'Unlocking…';
    form.querySelector('button').disabled = true;
    try {
      if (!window.crypto?.subtle) throw new Error('Open the site over HTTPS to unlock outfits.');
      const response = await fetch('assets/outfit-lookbook.enc');
      if (!response.ok) throw new Error('The outfit gallery could not be loaded.');
      const encrypted = new Uint8Array(await response.arrayBuffer());
      const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(phrase), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: encrypted.slice(0, 16), iterations: 310000, hash: 'SHA-256' },
        material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
      );
      const plain = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: encrypted.slice(16, 28) }, key, encrypted.slice(28)
      );
      const data = JSON.parse(new TextDecoder().decode(plain));
      if (!Array.isArray(data.looks) || data.looks.length !== 10 || data.boards.length !== 2) {
        throw new Error('The outfit gallery is incomplete.');
      }
      const boards = await Promise.all(data.boards.map(loadImage));
      if (attempt !== generation || !dialog.open) return;
      renderLookbook(data, boards);
      gallery.hidden = false;
      form.hidden = true;
      lock.hidden = false;
      status.textContent = '';
      password.value = '';
    } catch (error) {
      if (attempt === generation && dialog.open) {
        status.textContent = error.name === 'OperationError' ? 'Incorrect passphrase. Please try again.' : error.message;
      }
    } finally {
      form.querySelector('button').disabled = false;
    }
  });
})();
