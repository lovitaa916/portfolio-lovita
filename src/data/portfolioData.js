import coverGraduation from '../assets/hero/cover-graduation.png';
import candidGraduation from '../assets/profile/candid-graduation.jpg';

import unriLogo from '../assets/education/unri-logo.png';
import unriDoc1 from '../assets/education/unri-doc-1.jpg';
import unriDoc2 from '../assets/education/unri-doc-2.jpg';
import smkLogo from '../assets/education/smk-logo.png';
import smkDoc1 from '../assets/education/smk-doc-1.jpg';
import smkDoc2 from '../assets/education/smk-doc-2.jpg';

import officeIcon from '../assets/skills/office.png';
import vscodeIcon from '../assets/skills/vscode.png';
import xamppIcon from '../assets/skills/xampp.png';
import phpIcon from '../assets/skills/php.png';
import laravelIcon from '../assets/skills/laravel.png';
import androidStudioIcon from '../assets/skills/android-studio.png';
import tableauIcon from '../assets/skills/tableau.png';
import pythonIcon from '../assets/skills/python.png';
import html5Icon from '../assets/skills/html5.png';
import canvaIcon from '../assets/skills/canva.png';
import javaIcon from '../assets/skills/java.png';
import css3Icon from '../assets/skills/css3.png';

import sarDoc1 from '../assets/internship/sar-1.jpg';
import sarDoc2 from '../assets/internship/sar-2.jpg';
import taspenDoc1 from '../assets/internship/taspen-1.jpg';
import taspenDoc2 from '../assets/internship/taspen-2.jpg';

import danusDoc1 from '../assets/organization/danus-1.jpg';
import danusDoc2 from '../assets/organization/danus-2.jpg';
import danusDoc3 from '../assets/organization/danus-3.jpg';
import infokomDoc1 from '../assets/organization/infokom-1.jpg';
import infokomDoc2 from '../assets/organization/infokom-2.jpg';
import infokomDoc3 from '../assets/organization/infokom-3.jpg';

import projectInventaris from '../assets/projects/project-inventaris.jpg';
import projectTableau from '../assets/projects/project-tableau.png';
import projectSipab from '../assets/projects/project-sipab.jpg';
import projectRoc from '../assets/projects/project-roc.jpg';

import cert01 from '../assets/certificates/cert-01-myskill-html-forms.jpg';
import cert02 from '../assets/certificates/cert-02-myskill-html-class-id.jpg';
import cert03 from '../assets/certificates/cert-03-myskill-excel-features.jpg';
import cert04 from '../assets/certificates/cert-04-myskill-excel-hometab.jpg';
import cert05 from '../assets/certificates/cert-05-web3-on-campus.png';
import cert06 from '../assets/certificates/cert-06-liga-ilmu-komputer-x.jpg';
import cert07 from '../assets/certificates/cert-07-csf-2025.png';
import cert08 from '../assets/certificates/cert-08-taspen-pkl.jpg';
import cert09 from '../assets/certificates/cert-09-sekolah-multimedia-2024.jpg';
import cert10 from '../assets/certificates/cert-10-danus-2025.jpg';
import cert11 from '../assets/certificates/cert-11-sidang-pleno-2024.jpg';
import cert12 from '../assets/certificates/cert-12-maba-it-forum-2024.png';
import cert13 from '../assets/certificates/cert-13-surya-agrolika-reksa-kp.jpg';
import cert14 from '../assets/certificates/cert-14-seminar-nasional-2025.jpg';
import cert15 from '../assets/certificates/cert-15-musta-xxi.jpg';

export const NAV_ITEMS = [
  { id: 'cover', label: 'COVER' },
  { id: 'profil', label: 'PROFIL' },
  { id: 'pendidikan', label: 'PENDIDIKAN' },
  { id: 'skill', label: 'SKILL' },
  { id: 'magang', label: 'MAGANG' },
  { id: 'organisasi', label: 'ORGANISASI' },
  { id: 'projek', label: 'PROJEK' },
  { id: 'sertifikat', label: 'SERTIFIKAT' },
];

export const HERO_DATA = {
  eyebrowLine1: 'FRESH GRADUATED',
  eyebrowLine2: 'MANAJEMEN INFORMATIKA',
  name: 'Lovita Raehani Putri',
  portrait: coverGraduation,
};

export const PROFILE_DATA = {
  bio: 'Fresh Graduate D3 Manajemen Informatika, Universitas Riau, dengan IPK 3,75/4,00. Memiliki pengetahuan dan keterampilan dalam membuat website, pengolahan data, basis data, serta teknologi informasi. Memahami dasar pengembangan dan pemeliharaan website serta mampu menggunakan Microsoft Office. Teliti, bertanggung jawab, mampu bekerja sama dalam tim, dan memiliki kemauan untuk terus belajar dan berkembang.',
  photo: candidGraduation,
  contacts: [
    {
      type: 'email',
      label: 'Email',
      value: 'lovitaa18@gmail.com',
      href: 'mailto:lovitaa18@gmail.com',
      copyable: true,
    },
    {
      type: 'instagram',
      label: 'Instagram',
      value: 'lovitaa_1805',
      href: 'https://instagram.com/lovitaa_1805',
      copyable: false,
    },
    {
      type: 'phone',
      label: 'Telepon',
      value: '085262565503',
      href: 'tel:085262565503',
      copyable: true,
    },
  ],
};

export const EDUCATION_DATA = [
  {
    id: 'unri',
    institution: 'Universitas Riau',
    major: 'Manajemen Informatika',
    period: 'Agustus 2023 - April 2026',
    score: 'IPK 3.75',
    logo: unriLogo,
    photos: [
      {
        src: unriDoc1,
        caption: 'Dokumentasi Universitas Riau — Gedung Kuliah FMIPA Universitas Riau',
      },
      {
        src: unriDoc2,
        caption: 'Dokumentasi Universitas Riau — Mahasiswa Manajemen Informatika',
      },
    ],
  },
  {
    id: 'smk',
    institution: 'SMKS ALWASHLIYAH 2 PERDAGANGAN',
    major: 'Rekayasa Perangkat Lunak',
    period: 'Juli 2020 - Mei 2023',
    score: 'Nilai Akhir 90,14',
    logo: smkLogo,
    photos: [
      {
        src: smkDoc1,
        caption: 'Dokumentasi SMKS Alwashliyah 2 Perdagangan',
      },
      {
        src: smkDoc2,
        caption: 'Dokumentasi Kelas — SMKS Alwashliyah 2 Perdagangan',
      },
    ],
  },
];

export const SKILLS_DATA = {
  software: [
    { name: 'Microsoft Office', icon: officeIcon },
    { name: 'Visual Studio Code', icon: vscodeIcon },
    { name: 'XAMPP', icon: xamppIcon },
    { name: 'PHP', icon: phpIcon },
    { name: 'Laravel', icon: laravelIcon },
    { name: 'Android Studio', icon: androidStudioIcon },
    { name: 'Tableau', icon: tableauIcon },
    { name: 'Python', icon: pythonIcon },
    { name: 'HTML5', icon: html5Icon },
    { name: 'Canva', icon: canvaIcon },
    { name: 'Java', icon: javaIcon },
    { name: 'CSS3', icon: css3Icon },
  ],
  soft: [
    'Komunikasi Efektif',
    'Kerja Sama Tim',
    'Manajemen Waktu',
    'Teliti dan Detail',
    'Tanggung Jawab',
    'Disiplin',
    'Adaptasi Cepat',
    'Problem Solving',
  ],
};

export const INTERNSHIP_DATA = [
  {
    id: 'sar',
    company: 'PT. SURYA AGROLIKA REKSA',
    period: 'JULI 2025 - AGUSTUS 2026',
    tasks: [
      'Berpartisipasi dalam pengembangan website company profile perusahaan.',
      'Mengelola data dan informasi yang digunakan pada website.',
      'Melakukan pengujian dan perbaikan website bersama tim.',
    ],
    photos: [
      {
        src: sarDoc1,
        caption: 'Dokumentasi Magang — PT. Surya Agrolika Reksa',
      },
      {
        src: sarDoc2,
        caption: 'Dokumentasi Kerja Tim — PT. Surya Agrolika Reksa',
      },
    ],
  },
  {
    id: 'taspen',
    company: 'PT. TASPEN PERSERO PEMATANG SIANTAR',
    period: 'JUNI 2022 - OKTOBER 2022',
    tasks: [
      'Membantu mengelola dan menyusun dokumen arsip',
      'Melakukan pencatatan data menggunakan Excel',
      'Arsip Dokumen',
    ],
    photos: [
      {
        src: taspenDoc1,
        caption: 'Dokumentasi Magang — PT. Taspen Persero Pematang Siantar',
      },
      {
        src: taspenDoc2,
        caption: 'Dokumentasi Pengarsipan — PT. Taspen Persero Pematang Siantar',
      },
    ],
  },
];

export const ORGANIZATION_DATA = [
  {
    id: 'danus',
    division: 'DANUS FEB - DES 2025',
    role: 'Staff Kewirausahaan',
    tasks: [
      'Membantu pelaksanaan kegiatan kewirausahaan organisasi.',
      'Berpartisipasi dalam kegiatan usaha bersama.',
      'Bekerja sama dengan anggota dalam menjalankan program kerja.',
    ],
    photos: [
      {
        src: danusDoc1,
        caption: 'Pelantikan Pengurus Himpunan Mahasiswa Jurusan Ilmu Komputer',
      },
      {
        src: danusDoc2,
        caption: 'Dokumentasi Pengurus — Dinas Dana dan Usaha (DANUS)',
      },
      {
        src: danusDoc3,
        caption: 'Dokumentasi Kegiatan — Dinas Dana dan Usaha (DANUS)',
      },
    ],
  },
  {
    id: 'infokom',
    division: 'INFOKOM FEB - DES 2024',
    role: 'Staff Operasional',
    tasks: [
      'Mendesain template publikasi untuk media sosial organisasi.',
      'Mendokumentasikan kegiatan organisasi.',
      'Menyebarkan informasi kegiatan akun sosmed Himpunan',
      'Mengelola Akun sosial media Himpunan',
    ],
    photos: [
      {
        src: infokomDoc1,
        caption: 'Pelantikan Pengurus — INFOKOM 2024',
      },
      {
        src: infokomDoc2,
        caption: 'Dokumentasi Pengurus — INFOKOM 2024',
      },
      {
        src: infokomDoc3,
        caption: 'Dokumentasi Kegiatan MUSTA — INFOKOM 2024',
      },
    ],
  },
];

export const PROJECT_GALLERY_DATA = [
  {
    id: 'proj-1',
    title: 'Inventaris Barang',
    image: projectInventaris,
  },
  {
    id: 'proj-2',
    title: 'Visualisasi Data Tenaga Kesehatan Rumah Sakit di Jawa Barat',
    image: projectTableau,
  },
  {
    id: 'proj-3',
    title: 'SIPAB PT. SAR — Sistem Informasi Peminjaman Alat Berat',
    image: projectSipab,
  },
  {
    id: 'proj-4',
    title: 'Hasil Akhir dan Visualisasi — ROC Curve (Multi-class)',
    image: projectRoc,
  },
];

export const CERTIFICATE_CATEGORIES = [
  'Semua',
  'Pelatihan & Skill',
  'Magang / PKL',
  'Organisasi & Kepanitiaan',
  'Seminar & Kampus',
];

export const CERTIFICATES_DATA = [
  {
    id: 'cert-01',
    title: 'Forms and the Implementation',
    issuer: 'MySkill E-Learning (Frontend - HTML)',
    date: '12 Oktober 2026',
    category: 'Pelatihan & Skill',
    image: cert01,
  },
  {
    id: 'cert-02',
    title: 'HTML Class and ID',
    issuer: 'MySkill E-Learning (Frontend - HTML)',
    date: '12 Oktober 2026',
    category: 'Pelatihan & Skill',
    image: cert02,
  },
  {
    id: 'cert-03',
    title: 'Microsoft Excel Features',
    issuer: 'MySkill E-Learning (Microsoft Excel Basic)',
    date: '12 Oktober 2026',
    category: 'Pelatihan & Skill',
    image: cert03,
  },
  {
    id: 'cert-04',
    title: 'Exploring Microsoft Excel Home Tab',
    issuer: 'MySkill E-Learning (Microsoft Excel Basic)',
    date: '12 Oktober 2026',
    category: 'Pelatihan & Skill',
    image: cert04,
  },
  {
    id: 'cert-05',
    title: 'Web3 on Campus "FMIPA Universitas Riau"',
    issuer: 'Tokocrypto & Binance Academy',
    date: '08 Oktober 2024',
    category: 'Seminar & Kampus',
    image: cert05,
  },
  {
    id: 'cert-06',
    title: 'Panitia Liga Ilmu Komputer X',
    issuer: 'HIMALKOM FMIPA Universitas Riau',
    date: '18 Mei – 2 Juni 2024',
    category: 'Organisasi & Kepanitiaan',
    image: cert06,
  },
  {
    id: 'cert-07',
    title: 'Anggota Bidang Acara Computer Science Festival 2025',
    issuer: 'HIMALKOM FMIPA Universitas Riau',
    date: '31 Oktober – 02 November 2025',
    category: 'Organisasi & Kepanitiaan',
    image: cert07,
  },
  {
    id: 'cert-08',
    title: 'Praktek Kerja Lapangan (PKL) — Predikat A',
    issuer: 'PT TASPEN (PERSERO) Cabang Pematangsiantar',
    date: '31 Oktober 2022',
    category: 'Magang / PKL',
    image: cert08,
  },
  {
    id: 'cert-09',
    title: 'Panitia Sekolah Multimedia I 2024',
    issuer: 'HIMALKOM FMIPA Universitas Riau',
    date: '28 Oktober 2024',
    category: 'Organisasi & Kepanitiaan',
    image: cert09,
  },
  {
    id: 'cert-10',
    title: 'Staff Biro Kewirausahaan Dinas Dana dan Usaha',
    issuer: 'HIMALKOM FMIPA Universitas Riau (Aether Generation)',
    date: '09 Februari – 14 Desember 2025',
    category: 'Organisasi & Kepanitiaan',
    image: cert10,
  },
  {
    id: 'cert-11',
    title: 'Panitia Sidang Pleno Jurusan Ilmu Komputer 2024',
    issuer: 'HIMALKOM FMIPA Universitas Riau',
    date: '15 Juni 2024',
    category: 'Organisasi & Kepanitiaan',
    image: cert11,
  },
  {
    id: 'cert-12',
    title: 'Panitia Membahas Isu Terkini "Suara Mahasiswa Suara Perubahan"',
    issuer: 'HIMALKOM FMIPA Universitas Riau',
    date: '26 Oktober 2024',
    category: 'Organisasi & Kepanitiaan',
    image: cert12,
  },
  {
    id: 'cert-13',
    title: 'Sertifikat Penghargaan Kerja Praktek',
    issuer: 'PT. Surya Agrolika Reksa',
    date: '01 Juli – 31 Agustus 2025',
    category: 'Magang / PKL',
    image: cert13,
  },
  {
    id: 'cert-14',
    title: 'Seminar Nasional "The Best Version of Yourself With Communication Secret and Mind Power"',
    issuer: 'Indonesia Seminar & BEM Se-Kota Pekanbaru',
    date: '18 Mei 2025',
    category: 'Seminar & Kampus',
    image: cert14,
  },
  {
    id: 'cert-15',
    title: 'Panitia Musyawarah Tahunan XXI Jurusan Ilmu Komputer 2023/2024',
    issuer: 'HIMALKOM FMIPA Universitas Riau',
    date: '18 – 22 Desember 2023',
    category: 'Organisasi & Kepanitiaan',
    image: cert15,
  },
];
