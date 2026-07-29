import React from 'react';


const COURSES = [
  {
    id: 1,
    title: 'Web Development Fundamental',
    category: 'Beginner',
    categoryBg: 'bg-emerald-100 text-emerald-700',
    description: 'Pelajari dasar-dasar HTML, CSS, dan JavaScript modern dari nol untuk memulai karir web dev.',
    price: 'Rp 150.000',
  },
  {
    id: 2,
    title: 'React & Next.js Masterclass',
    category: 'Popular',
    categoryBg: 'bg-blue-100 text-blue-700',
    description: 'Bangun aplikasi web fullstack berskala besar menggunakan Next.js App Router dan Tailwind CSS.',
    price: 'Rp 350.000',
  },
  {
    id: 3,
    title: 'UI/UX Design Essentials',
    category: 'Intermediate',
    categoryBg: 'bg-purple-100 text-purple-700',
    description: 'Pahami prinsip alur pengguna, wireframing, hingga prototyping interaktif dengan Figma.',
    price: 'Rp 250.000',
  },
];

export default function MiniCourseCatalog() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {}
          <div className="text-xl font-bold text-slate-900 tracking-tight">
            VS<div className="text-blue-600">Code</div>
          </div>

          {}
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-6 font-medium text-slate-600">
              <a href="#home" className="hover:text-blue-600 transition-colors">
                Home
              </a>
              <a href="#courses" className="hover:text-blue-600 transition-colors">
                Courses
              </a>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-lg transition-colors shadow-sm">
              Log-in
            </button>
          </div>
        </div>
      </div>

      {}
      <div id="home" className="bg-slate-100 py-20 px-6 text-center border-b border-slate-200">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
            Tingkatkan Skill Coding Kamu Bersama Kami
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Akses ratusan materi pembelajaran praktis, instruktur berpengalaman, dan bangun portofolio impianmu mulai hari ini.
          </p>
          <a
            href="#courses"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md transition-all hover:scale-105"
          >
            Jelajahi Kursus
          </a>
        </div>
      </div>

      {}
      <main id="courses" className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Katalog Kursus Pilihan</h2>
          <p className="text-slate-600 mt-2">Pilih kelas yang paling sesuai dengan kebutuhan belajarmu.</p>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COURSES.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between border border-slate-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div>
                {}
                <div
                  className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${course.categoryBg}`}
                >
                  {course.category}
                </div>

                {}
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {course.title}
                </h3>

                {}
                <p className="text-slate-600 text-sm mb-6 line-clamp-2">
                  {course.description}
                </p>
              </div>

              {}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                <div>
                  <span className="text-xs text-slate-400 block">Harga</span>
                  <span className="text-lg font-bold text-slate-900">{course.price}</span>
                </div>
                <button className="bg-slate-900 hover:bg-blue-600 text-white font-medium text-sm px-4 py-2 rounded-lg transition-colors">
                  Ikuti Kelas
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}