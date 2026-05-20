import React, { useEffect, useState, memo } from 'react';
import { motion } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  Cpu,
  HardDrive,
  Zap,
  CircuitBoard,
  MemoryStick } from
'lucide-react';
import { toast } from 'sonner';
const materiData = [
{
  id: 'motherboard',
  title: 'Motherboard',
  icon: CircuitBoard,
  description:
  'Papan sirkuit utama yang menghubungkan semua komponen komputer. Motherboard menyediakan jalur komunikasi antar komponen seperti CPU, RAM, dan kartu grafis.',
  color: 'text-indigo-500',
  bg: 'bg-indigo-50'
},
{
  id: 'cpu',
  title: 'CPU (Central Processing Unit)',
  icon: Cpu,
  description:
  'Otak dari komputer yang bertugas mengeksekusi instruksi dan memproses data. Kecepatan CPU sangat mempengaruhi performa komputer secara keseluruhan.',
  color: 'text-blue-500',
  bg: 'bg-blue-50'
},
{
  id: 'ram',
  title: 'RAM (Random Access Memory)',
  icon: MemoryStick,
  description:
  'Penyimpanan data sementara yang digunakan oleh CPU untuk memproses informasi dengan cepat. Data pada RAM akan hilang saat komputer dimatikan.',
  color: 'text-teal-500',
  bg: 'bg-teal-50'
},
{
  id: 'psu',
  title: 'Power Supply Unit (PSU)',
  icon: Zap,
  description:
  'Komponen yang mengubah arus listrik AC dari stopkontak menjadi arus DC yang dibutuhkan oleh komponen komputer. PSU menyuplai daya ke seluruh sistem.',
  color: 'text-amber-500',
  bg: 'bg-amber-50'
},
{
  id: 'storage',
  title: 'SSD / HDD',
  icon: HardDrive,
  description:
  'Media penyimpanan permanen pada komputer. SSD menggunakan memori flash sehingga jauh lebih cepat dibandingkan HDD yang menggunakan piringan magnetik.',
  color: 'text-rose-500',
  bg: 'bg-rose-50'
}];

export function Materi() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const toggleAudio = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) {
      toast.error('Browser Anda tidak mendukung fitur audio (Text-to-Speech).');
      return;
    }
    // Stop current audio if playing
    window.speechSynthesis.cancel();
    if (playingId === id) {
      setPlayingId(null);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.9; // Slightly slower for better comprehension
    utterance.onend = () => {
      setPlayingId(null);
    };
    utterance.onerror = () => {
      setPlayingId(null);
      toast.error('Gagal memutar audio.');
    };
    setPlayingId(id);
    window.speechSynthesis.speak(utterance);
  };
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);
  return (
    <div className="max-w-4xl mx-auto w-full pb-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Materi Teori Komponen
        </h1>
        <p className="mt-2 text-slate-600">
          Pelajari fungsi dari 5 komponen utama pembentuk komputer.
        </p>
      </div>

      <div className="space-y-6">
        {materiData.map((item, index) => {
          const Icon = item.icon;
          const isPlaying = playingId === item.id;
          return (
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: index * 0.1
              }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-6 items-start sm:items-center hover:shadow-md transition-shadow">
              
              <div
                className={`p-4 rounded-2xl ${item.bg} ${item.color} shrink-0`}>
                
                <Icon className="w-12 h-12" />
              </div>

              <div className="flex-grow">
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  {item.title}
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <button
                onClick={() =>
                toggleAudio(item.id, `${item.title}. ${item.description}`)
                }
                className={`shrink-0 flex items-center justify-center space-x-2 px-4 py-2 rounded-xl font-medium transition-colors ${isPlaying ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}>
                
                {isPlaying ?
                <>
                    <VolumeX className="w-5 h-5" />
                    <span>Hentikan</span>
                  </> :

                <>
                    <Volume2 className="w-5 h-5" />
                    <span>Putar Audio</span>
                  </>
                }
              </button>
            </motion.div>);

        })}
      </div>
    </div>);

}