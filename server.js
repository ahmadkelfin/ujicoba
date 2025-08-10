const express = require('express');
const path = require('path');
const fs = require('fs').promises;

const app = express();
const PORT = 8000;

// Middleware untuk JSON
app.use(express.json());

// Serve file statis dari root (index.html dll)
app.use(express.static(__dirname));

// Serve folder public dan pages
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use('/pages', express.static(path.join(__dirname, 'pages')));

const dataPath = path.join(__dirname, 'data.json');

// Fungsi baca data.json
async function readData() {
  try {
    const content = await fs.readFile(dataPath, 'utf-8');
    return JSON.parse(content);
  } catch {
    return { news: [], agenda: [] };
  }
}

// Fungsi tulis data.json
async function writeData(data) {
  await fs.writeFile(dataPath, JSON.stringify(data, null, 2), 'utf-8');
}

// API GET semua content
app.get('/api/content', async (req, res) => {
  try {
    const data = await readData();
    res.json(data);
  } catch (error) {
    console.error('GET /api/content error:', error);
    res.status(500).json({ error: 'Gagal membaca data' });
  }
});

// API GET agenda saja
app.get('/api/agenda', async (req, res) => {
  try {
    const data = await readData();
    res.json({ agenda: data.agenda || [] });
  } catch (error) {
    console.error('GET /api/agenda error:', error);
    res.status(500).json({ error: 'Gagal membaca agenda' });
  }
});

// API POST content (news)
app.post('/api/content', async (req, res) => {
  try {
    const { news } = req.body;
    if (!Array.isArray(news)) {
      return res.status(400).json({ success: false, message: 'Berita harus berupa array' });
    }
    const data = await readData();
    data.news = news;
    await writeData(data);
    res.json({ success: true });
  } catch (error) {
    console.error('POST /api/content error:', error);
    res.status(500).json({ success: false, message: 'Gagal menyimpan berita' });
  }
});

// API POST agenda
app.post('/api/agenda', async (req, res) => {
  try {
    const { agenda } = req.body;
    if (!Array.isArray(agenda)) {
      return res.status(400).json({ success: false, message: 'Agenda harus berupa array' });
    }
    const data = await readData();
    data.agenda = agenda;
    await writeData(data);
    res.json({ success: true });
  } catch (error) {
    console.error('POST /api/agenda error:', error);
    res.status(500).json({ success: false, message: 'Gagal menyimpan agenda' });
  }
});

// Halaman utama
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
});
