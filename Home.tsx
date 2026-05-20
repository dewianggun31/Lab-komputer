import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Cpu,
  Video,
  Trophy,
  ArrowRight,
  MonitorPlay } from
'lucide-react';
const features = [
{
  title: 'Materi Teori',
  description: 'Pelajari 5 komponen utama komputer beserta fungsinya.',
  icon: BookOpen,
  path: '/materi',
  color: 'bg-blue-500'
},
{
  title: 'Simulasi Praktik',
  description: 'Coba rakit komputer secara virtual dengan fitur drag & drop.',
  icon: Cpu,
  path: '/simulasi',
  color: 'bg-indigo-500'
},
{
  title: 'Video Tutorial',
  description: 'Tonton langkah-langkah perakitan komputer yang benar.',
  icon: Video,
  path: '/video',
  color: 'bg-teal-500'
},
{
  title: 'Quiz Interaktif',
  description: 'Uji pemahamanmu dengan 10 soal pilihan ganda.',
  icon: Trophy,
  path: '/quiz',
  color: 'bg-amber-500'
}];

export function Home() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative bg-indigo-600 rounded-3xl overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 px-6 py-16 sm:px-12 sm:py-20 lg:flex lg:items-center lg:justify-between">
          <div className="lg:w-1/2">
            <motion.div
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: 0.2
              }}>
              
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Virtual Laboratory
                <span className="block text-indigo-200 mt-2">
                  Perakitan Komputer
                </span>
              </h1>
              <p className="mt-6 text-lg text-indigo-100 max-w-xl">
                Selamat datang di aplikasi pembelajaran interaktif untuk Siswa
                SMK. Pelajari komponen, tonton tutorial, dan praktikkan
                perakitan komputer secara virtual dengan mudah dan menyenangkan.
              </p>
              <div className="mt-8 flex space-x-4">
                <button
                  onClick={() => navigate('/materi')}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-sm text-indigo-700 bg-white hover:bg-indigo-50 transition-colors">
                  
                  Mulai Belajar
                  <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
                </button>
                <button
                  onClick={() => navigate('/simulasi')}
                  className="inline-flex items-center px-6 py-3 border-2 border-white text-base font-medium rounded-xl text-white hover:bg-white hover:text-indigo-700 transition-colors">
                  
                  Coba Simulasi
                </button>
              </div>
            </motion.div>
          </div>
          <div className="mt-12 lg:mt-0 lg:w-1/2 flex justify-center">
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.8
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              transition={{
                delay: 0.4,
                type: 'spring'
              }}
              className="relative w-72 h-72 sm:w-96 sm:h-96">
              
              <div className="absolute inset-0 bg-indigo-500 rounded-full opacity-20 animate-pulse"></div>
              <MonitorPlay
                className="w-full h-full text-white drop-shadow-2xl p-8"
                strokeWidth={1} />
              
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats / Info */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
        {
          label: 'Komponen Utama',
          value: '5',
          icon: Cpu
        },
        {
          label: 'Soal Evaluasi',
          value: '10',
          icon: Trophy
        },
        {
          label: 'Simulasi Interaktif',
          value: '1',
          icon: MonitorPlay
        }].
        map((stat, idx) =>
        <motion.div
          key={idx}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.5 + idx * 0.1
          }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center space-x-4">
          
            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
              <stat.icon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            </div>
          </motion.div>
        )}
      </section>

      {/* Quick Access Features */}
      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-6">
          Pilih Menu Pembelajaran
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{
                  opacity: 0,
                  y: 20
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  delay: 0.6 + idx * 0.1
                }}
                whileHover={{
                  y: -5
                }}
                onClick={() => navigate(feature.path)}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 cursor-pointer hover:shadow-md transition-all group">
                
                <div
                  className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                  
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600">{feature.description}</p>
              </motion.div>);

          })}
        </div>
      </section>
    </div>);

}