# CVin - CV Builder dengan AI

Aplikasi web responsif untuk membuat CV profesional dengan fitur AI-powered.

## 🚀 Fitur Utama

- **Multi-step Form**: Form wizard dengan 5 langkah (Data Diri, Pendidikan, Pengalaman, Keahlian, Ringkasan)
- **AI Integration**: Tingkatkan deskripsi pekerjaan dan generate ringkasan profil dengan AI
- **Template CV**: Pilih dari berbagai template profesional
- **PDF Export**: Download CV dalam format PDF
- **LocalStorage**: Simpan dan kelola multiple CV
- **Responsive Design**: Optimal untuk desktop dan mobile

## 📋 Prerequisites

- Node.js (v18 atau lebih tinggi)
- npm atau yarn
- OpenAI API Key (opsional, untuk fitur AI)

## 🔧 Instalasi

1. **Clone atau download project ini**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Environment Variables**
   
   Buat file `.env` di root folder:
   ```env
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   ```
   
   Jika tidak memiliki OpenAI API key, fitur AI tidak akan berfungsi, tapi aplikasi tetap bisa digunakan.

4. **Jalankan development server**
   ```bash
   npm run dev
   ```

5. **Buka browser**
   
   Aplikasi akan berjalan di `http://localhost:5173`

## 🏗️ Build untuk Production

```bash
npm run build
```

File production akan ada di folder `dist/`

## 📱 Cara Menggunakan

1. **Buat CV Baru**: Klik tombol "Buat CV Baru" di halaman home
2. **Isi Form**: Lengkapi 5 langkah form wizard
3. **Gunakan AI** (opsional): Klik tombol AI untuk meningkatkan konten
4. **Pilih Template**: Pilih template CV yang sesuai
5. **Preview & Download**: Lihat preview dan download sebagai PDF

## 🎨 Teknologi yang Digunakan

- **React 18** - UI Framework
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **OpenAI API** - AI Features
- **jsPDF + html2canvas** - PDF Generation
- **LocalStorage** - Data Persistence

## 📂 Struktur Project

```
cvin-web/
├── src/
│   ├── components/
│   │   ├── common/          # Komponen reusable
│   │   ├── forms/           # Form components
│   │   └── templates/       # CV templates
│   ├── pages/               # Halaman aplikasi
│   ├── context/             # React Context
│   ├── hooks/               # Custom hooks
│   ├── utils/               # Utility functions
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── plans/                   # Documentation
└── package.json
```

## 🎯 Fitur yang Tersedia

### Halaman
- ✅ Home - Landing page
- ✅ Form Wizard - Multi-step form
- ✅ Template Selection - Pilih template
- ✅ CV Preview - Preview dan download
- ✅ My CVs - Kelola CV
- ✅ Settings - Pengaturan aplikasi

### Komponen
- ✅ Button - Tombol dengan variants
- ✅ Input - Input field dengan validasi
- ✅ Card - Container card
- ✅ Modal - Dialog modal
- ✅ ProgressBar - Step indicator

### Fitur AI
- ✅ Enhance job description
- ✅ Generate profile summary

## 🔐 Keamanan

- API key disimpan di environment variables
- Data CV disimpan di LocalStorage browser
- Tidak ada data yang dikirim ke server

## 📝 Catatan

- Aplikasi ini menggunakan LocalStorage, jadi data hanya tersimpan di browser
- Untuk backup data, gunakan fitur Export di halaman Settings
- Fitur AI memerlukan OpenAI API key yang valid

## 🐛 Troubleshooting

**Aplikasi tidak bisa dijalankan:**
- Pastikan Node.js sudah terinstall
- Jalankan `npm install` untuk install dependencies
- Hapus folder `node_modules` dan `package-lock.json`, lalu install ulang

**Fitur AI tidak bekerja:**
- Pastikan file `.env` sudah dibuat
- Pastikan OpenAI API key valid
- Check console browser untuk error messages

**PDF tidak ter-generate:**
- Pastikan browser mendukung html2canvas
- Coba dengan browser lain (Chrome/Firefox recommended)

## 📄 License

MIT License - Bebas digunakan untuk project pribadi atau komersial

## 👨‍💻 Developer

Dibuat dengan ❤️ menggunakan React dan Tailwind CSS

---

**Selamat menggunakan CVin! 🎉**
