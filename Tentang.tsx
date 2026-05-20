import React from 'react';
import { motion } from 'framer-motion';
import { Info, Code, GraduationCap } from 'lucide-react';
export function Tentang() {
  return (
    <div className="max-w-3xl mx-auto w-full pb-12">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Info className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Tentang Aplikasi</h1>
        <p className="mt-2 text-slate-600">
          Informasi mengenai Virtual Laboratory Multimedia.
        </p>
      </div>

      <div className="space-y-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
            <GraduationCap className="w-6 h-6 mr-2 text-indigo-500" />
            Tujuan Pembelajaran
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Aplikasi ini dirancang khusus untuk siswa Sekolah Menengah Kejuruan
            (SMK) jurusan Teknik Komputer dan Jaringan (TKJ) atau Rekayasa
            Perangkat Lunak (RPL).
          </p>
          <p className="text-slate-600 leading-relaxed">
            Tujuan utama aplikasi ini adalah untuk memberikan pengalaman belajar
            interaktif dalam merakit komputer tanpa risiko kerusakan perangkat
            keras fisik, serta mempermudah pemahaman teori melalui visualisasi
            dan audio.
          </p>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.1
          }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
            <Code className="w-6 h-6 mr-2 text-indigo-500" />
            Teknologi yang Digunakan
          </h2>
          <ul className="space-y-3 text-slate-600">
            <li className="flex items-center">
              <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
              React & TypeScript untuk antarmuka yang responsif.
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
              Tailwind CSS untuk desain modern dan rapi.
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
              Framer Motion untuk animasi transisi yang halus.
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
              Web Speech API untuk fitur Text-to-Speech (Audio Materi).
            </li>
          </ul>
        </motion.div>

        <div className="text-center text-sm text-slate-400 mt-12">
          <p>
            &copy; {new Date().getFullYear()} Virtual Laboratory Perakitan
            Komputer.
          </p>
          <p>Dibuat untuk keperluan edukasi.</p>
        </div>
      </div>
    </div>);

}