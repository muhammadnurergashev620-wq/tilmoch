// "Kim nimani qila oladi" jadvali uchun statik matnlar (API kerak emas).
export const ACCESS_ROLES = ['ADMIN', 'TEACHER', 'STUDENT'];

export const ACCESS_NOTES = [
  "Yon menyuda hamma bo'lim: Umumiy ko'rinish, So'zlar, Lug'atlar va tillar, Lug'at tuzilmasi, Foydalanuvchilar, Rollar va ruxsatlar.",
  "Yon menyuda 4 ta bo'lim: Umumiy ko'rinish, So'zlar, Lug'atlar va tillar, Lug'at tuzilmasi. Foydalanuvchilar va Rollar ko'rinmaydi.",
  "Admin panelga kira olmaydi. Faqat sayt: qidiruv, so'z sahifasi, o'zining ro'yxatlari.",
];

export const ACCESS_LEVELS: Record<string, { text: string, className: string }> = {
  write: {text: 'Yozish', className: 'border-solid bg-[#15151A] text-[#F4F1EA]'},
  read: {text: "Faqat o'qish", className: 'border-solid bg-[#F0D98B] text-[#15151A]'},
  none: {text: "Yo'q", className: 'border-dashed border-[#6B6B73] bg-transparent text-[#4A4A52]'},
  own: {text: "Faqat o'zinikini", className: 'border-solid bg-[#AFC8E6] text-[#15151A]'},
};

export const ACCESS_ROWS = [
  {label: "Lug'at ma'lumotlari", sub: "Tillar, lug'atlar, so'z turlari, xususiyatlar, mavzular, so'zlar, ma'nolar, tarjimalar, misollar, birikmalar, talaffuz, munosabatlar", levels: ['write', 'write', 'read']},
  {label: 'Foydalanuvchilar va rollar', sub: "Foydalanuvchilar, rollar, ruxsatlar, telefon raqamlar, talaba va o'qituvchi profillari", levels: ['write', 'none', 'none']},
  {label: "Shaxsiy o'rganish ma'lumotlari", sub: "So'zlar ro'yxati, ro'yxat turkumlari, o'rganish jarayoni", levels: ['own', 'own', 'own']},
];
