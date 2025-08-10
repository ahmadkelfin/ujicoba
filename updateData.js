const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');

(async () => {
    try {
        // URL REST API WordPress (ubah sesuai website kamu)
        const wpApiUrl = 'https://example.com/wp-json/wp/v2/posts?per_page=5';

        console.log('Mengambil data dari WordPress...');
        const response = await fetch(wpApiUrl);
        const posts = await response.json();

        // Simpan ke data.json
        const dataFilePath = path.join(__dirname, 'data.json');
        fs.writeFileSync(dataFilePath, JSON.stringify(posts, null, 2), 'utf-8');

        console.log('Data berhasil diperbarui dari WordPress.');
    } catch (error) {
        console.error('Gagal mengambil data:', error.message);
    }
})();
