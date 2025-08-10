document.addEventListener('DOMContentLoaded', () => {
  let contentData = null;

  const logoInput = document.getElementById('logoInput');
  const logoPreview = document.getElementById('logoPreview');
  const saveLogoBtn = document.getElementById('saveLogoBtn');

  const newsContainer = document.getElementById('newsContainer');
  const addNewsBtn = document.getElementById('addNewsBtn');

  const menuContainer = document.getElementById('menuContainer');
  const addMenuBtn = document.getElementById('addMenuBtn');

  const saveAllBtn = document.getElementById('saveAllBtn');

  // Fetch data awal
  fetch('/api/content')
    .then(res => res.json())
    .then(data => {
      contentData = data;
      logoInput.value = data.logo;
      logoPreview.src = data.logo;
      renderNews(data.news);
      renderMenu(data.menu);
    });

  // Update preview logo saat input berubah
  logoInput.addEventListener('input', () => {
    logoPreview.src = logoInput.value;
  });

  saveLogoBtn.addEventListener('click', () => {
    contentData.logo = logoInput.value;
    alert('Logo disimpan di data lokal. Jangan lupa klik "Simpan Semua" untuk update server.');
  });

  // Fungsi render berita
  function renderNews(newsList) {
    newsContainer.innerHTML = '';
    newsList.forEach((item, index) => {
      const div = document.createElement('div');
      div.classList.add('border', 'p-4', 'rounded', 'bg-white', 'shadow');

      div.innerHTML = `
        <input type="text" class="border p-2 w-full mb-2" placeholder="Judul Berita" value="${item.title}" data-index="${index}" data-type="title"/>
        <input type="text" class="border p-2 w-full mb-2" placeholder="URL Gambar" value="${item.image}" data-index="${index}" data-type="image"/>
        <textarea class="border p-2 w-full mb-2" placeholder="Deskripsi" data-index="${index}" data-type="description">${item.description}</textarea>
        <button data-index="${index}" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 remove-news-btn">Hapus</button>
      `;
      newsContainer.appendChild(div);
    });
  }

  // Fungsi render menu
  function renderMenu(menuList) {
    menuContainer.innerHTML = '';
    menuList.forEach((item, index) => {
      const div = document.createElement('div');
      div.classList.add('border', 'p-4', 'rounded', 'bg-white', 'shadow', 'flex', 'items-center', 'gap-4');

      div.innerHTML = `
        <input type="text" class="border p-2 flex-grow" placeholder="Nama Menu" value="${item.name}" data-index="${index}" data-type="name"/>
        <input type="text" class="border p-2 flex-grow" placeholder="URL Menu" value="${item.url}" data-index="${index}" data-type="url"/>
        <button data-index="${index}" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 remove-menu-btn">Hapus</button>
      `;
      menuContainer.appendChild(div);
    });
  }

  // Tambah berita baru
  addNewsBtn.addEventListener('click', () => {
    contentData.news.push({ title: '', image: '', description: '' });
    renderNews(contentData.news);
  });

  // Tambah menu baru
  addMenuBtn.addEventListener('click', () => {
    contentData.menu.push({ name: '', url: '' });
    renderMenu(contentData.menu);
  });

  // Delegate input change untuk update contentData
  document.body.addEventListener('input', (e) => {
    if (e.target.hasAttribute('data-index') && e.target.hasAttribute('data-type')) {
      const index = parseInt(e.target.getAttribute('data-index'));
      const type = e.target.getAttribute('data-type');
      if (e.target.parentElement.parentElement === newsContainer) {
        contentData.news[index][type] = e.target.value;
      } else if (e.target.parentElement.parentElement === menuContainer) {
        contentData.menu[index][type] = e.target.value;
      }
    }
  });

  // Delegate hapus berita
  newsContainer.addEventListener('click', e => {
    if (e.target.classList.contains('remove-news-btn')) {
      const idx = parseInt(e.target.getAttribute('data-index'));
      contentData.news.splice(idx, 1);
      renderNews(contentData.news);
    }
  });

  // Delegate hapus menu
  menuContainer.addEventListener('click', e => {
    if (e.target.classList.contains('remove-menu-btn')) {
      const idx = parseInt(e.target.getAttribute('data-index'));
      contentData.menu.splice(idx, 1);
      renderMenu(contentData.menu);
    }
  });

  // Simpan semua ke server
  saveAllBtn.addEventListener('click', () => {
    fetch('/api/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contentData)
    })
      .then(res => res.json())
      .then(res => alert(res.message))
      .catch(() => alert('Gagal menyimpan data ke server.'));
  });
});
