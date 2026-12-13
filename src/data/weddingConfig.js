/**
 * Wedding Configuration — Central data source for the entire invitation.
 * Theme: Vintage Toile de Jouy Voyage (Cream, Slate Indigo, Blush & Warm Amber)
 */
export const weddingConfig = {
  // ─── Brand / Monogram ──────────────────────────────────
  monogram: {
    left: 'H',
    right: 'N',
  },
  hashtag: '#HariNisa2026',
  heroDateLabel: 'Resepsi',
  heroDateDisplay: '27 . 12 . 2026',

  // ─── Couple ────────────────────────────────────────────
  bride: {
    name: 'Nisa',
    fullName: 'Nurul Nisa Afrianti',
    father: 'Bapak Afrial',
    mother: 'Ibu Astri Murti',
    childOrder: 'Putri Pertama dari',
    instagram: 'https://instagram.com/nurul_nisa_afrianti',
    instagramHandle: '@nurul_nisa_afrianti',
    instagramSecondary: 'https://instagram.com/nurul_nisa_12',
    instagramSecondaryHandle: '@nurul_nisa_12',
    tiktok: 'https://tiktok.com/@savario_',
    tiktokHandle: '@savario_',
  },
  groom: {
    name: 'Hari',
    fullName: 'Hari Rahman Hakim',
    father: 'Bapak Eddy Warman',
    mother: 'Ibu Nirwati',
    childOrder: 'Putra Ketiga dari',
    instagram: 'https://instagram.com/varyee_12',
    instagramHandle: '@varyee_12',
    tiktok: 'https://tiktok.com/@varyee_',
    tiktokHandle: '@varyee_',
  },

  // ─── Opening Verse (WITH LOVE — QS Ar-Rum: 21) ─────────
  verse: {
    heading: 'WITH LOVE',
    text:
      '"Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir."',
    source: '- QS. Ar Rum : 21 -',
  },

  // ─── Couple Arch Intro ─────────────────────────────────
  coupleIntro: {
    heading: 'We Are\nGetting Married!',
    prayer:
      'Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan. Ya Allah semoga ridho-Mu tercurah mengiringi pernikahan kami.',
  },

  // ─── Save The Date & Events ────────────────────────────
  saveTheDate: {
    intro:
      'Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i, untuk menghadiri acara pernikahan kami:',
  },
  events: {
    akad: {
      title: 'Akad Nikah',
      day: 'KAMIS',
      date: '2026-12-24',
      dateUpper: '24 DESEMBER 2026',
      dateLabel: 'Kamis, 24 Desember 2026',
      time: '08.00 WIB - Selesai',
      venue: 'Masjid Nurul Hidayah',
      address: 'Jl. Raya Koto Marapak, Lambah, Kec. Ampek Angkek, Kabupaten Agam, Sumatera Barat 26191',
      mapsUrl: 'https://maps.app.goo.gl/JPBqM6WjbWD7GBs66',
    },
    resepsi: {
      title: 'Resepsi',
      day: 'MINGGU',
      date: '2026-12-27',
      dateUpper: '27 DESEMBER 2026',
      dateLabel: 'Minggu, 27 Desember 2026',
      time: '10.00 WIB - Selesai',
      venue: 'KEDIAMAN MEMPELAI PRIA',
      address: 'Guguak Rang Pisang, Kamang Hilia',
      mapsUrl: 'https://maps.app.goo.gl/VsSqUHUC8FkpDpUp7?g_st=aw',
    },
  },

  // Target date for countdown (Akad Nikah)
  weddingDate: '2026-12-24T10:00:00+07:00',

  // ─── Location / Denah ──────────────────────────────────
  location: {
    label: 'Guguak Rang Pisang, Kamang Hilia',
    address: 'Rumah Mempelai Pria, Guguak Rang Pisang, Kamang Hilia',
    mapQuery: 'Guguak Rang Pisang, Kamang Hilia, Agam, Sumatera Barat',
    googleMapsUrl: 'https://maps.app.goo.gl/VsSqUHUC8FkpDpUp7?g_st=aw',
  },

  // ─── Dress Code ────────────────────────────────────────
  dressCode: {
    label: 'Slate Indigo, Ivory Cream & Dusty Blush',
    colors: [
      { name: 'Ivory Cream', hex: '#FBF7F0' },
      { name: 'Dusty Blush', hex: '#D4A59A' },
      { name: 'Warm Gold', hex: '#D6A461' },
      { name: 'Slate Indigo', hex: '#3B445B' },
    ],
  },

  // ─── Wedding Gift ──────────────────────────────────────
  giftIntro: {
    line1:
      'Doa restu dan kehadiran Anda merupakan karunia yang sangat berarti bagi kami.',
    line2:
      'Namun, jika memberi adalah ungkapan tanda kasih, Anda dapat memberi melalui rekening di bawah ini.',
  },
  bankAccounts: [
    {
      bank: 'BANK BRI',
      accountNumber: '5435 0104 8510 532',
      // Isi nama pemilik rekening jika ingin ditampilkan (mis. 'Hari Rahman Hakim')
      accountName: '',
    },
    // Tambahkan rekening / e-wallet lain (mis. DANA) dengan format sama:
    // {
    //   bank: 'DANA',
    //   accountNumber: '08xxxxxxxxxx',
    //   accountName: 'Nurul Nisa Afrianti',
    // },
  ],
  giftContacts: [
    // { name: 'Hari', displayPhone: '08xx xxxx xxxx', whatsappUrl: 'https://wa.me/628xxxxxxxxxx' },
  ],

  // ─── Love Story ────────────────────────────────────────
  loveStory: [
    {
      title: 'Awal Pertemuan',
      body:
        'Tidak ada yang benar-benar kebetulan di dunia ini. Setiap pertemuan telah diatur dengan indah, hanya menunggu waktu yang tepat untuk terjadi. Berawal dari sebuah perkenalan sederhana, kami dipertemukan dalam cara yang tidak pernah kami duga sebelumnya.',
    },
    {
      title: 'Perjalanan Bersama',
      body:
        'Seiring berjalannya waktu, kebersamaan kecil yang kami lalui perlahan tumbuh menjadi sesuatu yang lebih berarti. Dalam setiap cerita ada tawa dan tantangan, namun dari situlah kami belajar untuk saling memahami, menerima, dan melengkapi.',
    },
    {
      title: 'Komitmen',
      body:
        'Hingga akhirnya kami menyadari bahwa perjalanan ini bukan lagi tentang dua orang yang berjalan sendiri, melainkan dua hati yang memilih melangkah bersama. Dengan penuh rasa syukur, kami memutuskan mengikat janji suci dan memulai babak baru kehidupan.',
    },
  ],

  // ─── Audio (Original dari video referensi) ─────────────
  music: {
    src: '/audio/background-music.m4a',
    title: 'Original Wedding Theme',
    artist: 'Romantic Acoustic',
  },

  // ─── Social Media ──────────────────────────────────────
  social: {
    groomInstagram: 'https://instagram.com/varyee_12',
    brideInstagram: 'https://instagram.com/nurul_nisa_afrianti',
    brideInstagramAlt: 'https://instagram.com/nurul_nisa_12',
    groomTiktok: 'https://tiktok.com/@varyee_',
    brideTiktok: 'https://tiktok.com/@savario_',
  },

  // ─── Closing ───────────────────────────────────────────
  closing: {
    message:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.',
    farewell: 'Wassalamu’alaikum Warahmatullahi Wabarakatuh',
    branding: 'Mind Software Technology',
  },
};
