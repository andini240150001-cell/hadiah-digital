HADIAH DIGITAL UNTUK SAYANG
===========================

MENJALANKAN DI LAPTOP (VS CODE)
1. Pastikan Python sudah terpasang.
2. Buka folder ini di VS Code.
3. Buka Terminal > New Terminal.
4. Jalankan:
      python -m venv .venv
5. Aktifkan environment di Windows PowerShell:
      .venv\Scripts\Activate.ps1
   Jika PowerShell menolak, gunakan Command Prompt:
      .venv\Scripts\activate.bat
6. Instal kebutuhan:
      python -m pip install -r requirements.txt
7. Jalankan:
      python app.py
8. Buka browser ke:
      http://127.0.0.1:5000

MENGUBAH PESAN
- Nama panggilan dan halaman: templates/index.html
- Isi surat: static/js/main.js, cari variabel "message"
- Warna dan tampilan: static/css/style.css

MEMBUAT LINK PUBLIK (RENDER + GITHUB)
1. Buat akun GitHub dan Render.
2. Buat repository GitHub baru, misalnya hadiah-digital-sayang.
3. Upload seluruh isi folder project ini ke repository (bukan ZIP-nya).
4. Di Render pilih New > Web Service.
5. Hubungkan repository GitHub tersebut.
6. Build Command: pip install -r requirements.txt
7. Start Command: gunicorn app:app
8. Pilih paket yang tersedia dan deploy.
9. Setelah deploy sukses, Render memberikan alamat HTTPS seperti:
      https://nama-aplikasi.onrender.com
10. Kirim link itu kepada penerima.

CATATAN
- Penerima cukup membuka link lewat browser; tidak perlu Python atau VS Code.
- Hosting gratis dapat memiliki batas pemakaian atau membuat aplikasi tidur saat tidak aktif.
- Link publik bisa dibuka siapa saja yang memilikinya. Jangan masukkan data pribadi/sensitif.
- Teks contoh bisa kamu ubah sebelum dipublikasikan.
