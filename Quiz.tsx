import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle } from
'lucide-react';
import { toast } from 'sonner';
const questions = [
{
  question: 'Komponen manakah yang berfungsi sebagai otak dari komputer?',
  options: ['Motherboard', 'RAM', 'CPU', 'Power Supply'],
  answer: 2
},
{
  question: 'Apa fungsi utama dari RAM?',
  options: [
  'Menyimpan data permanen',
  'Menyimpan data sementara untuk diproses',
  'Menyuplai listrik',
  'Mendinginkan CPU'],

  answer: 1
},
{
  question: 'Komponen yang menghubungkan semua bagian komputer adalah...',
  options: ['Casing', 'Motherboard', 'Hard Drive', 'VGA Card'],
  answer: 1
},
{
  question:
  'Media penyimpanan mana yang memiliki kecepatan baca/tulis paling tinggi?',
  options: ['HDD', 'Flashdisk', 'CD-ROM', 'SSD'],
  answer: 3
},
{
  question:
  'Berapa tegangan listrik standar yang diubah oleh Power Supply untuk komponen PC?',
  options: ['220V AC ke DC', '12V DC ke AC', '5V AC ke DC', '110V AC ke DC'],
  answer: 0
},
{
  question: 'Thermal paste dioleskan di antara...',
  options: [
  'RAM dan Motherboard',
  'CPU dan Heatsink',
  'PSU dan Casing',
  'VGA dan Monitor'],

  answer: 1
},
{
  question: 'Kabel SATA digunakan untuk menghubungkan...',
  options: [
  'Monitor ke VGA',
  'PSU ke Motherboard',
  'Hard Drive ke Motherboard',
  'Keyboard ke USB'],

  answer: 2
},
{
  question:
  'Jika komputer menyala tetapi tidak ada tampilan di layar dan terdengar bunyi beep panjang, kemungkinan masalah ada pada...',
  options: ['RAM', 'Hard Drive', 'Mouse', 'Kabel Power'],
  answer: 0
},
{
  question: 'Apa kepanjangan dari PSU?',
  options: [
  'Power System Unit',
  'Personal System Utility',
  'Power Supply Unit',
  'Processing Supply Unit'],

  answer: 2
},
{
  question:
  'Langkah pertama yang harus dilakukan sebelum merakit komputer adalah...',
  options: [
  'Memasang CPU',
  'Mencolokkan kabel listrik',
  'Memakai gelang anti-statik',
  'Menghidupkan monitor'],

  answer: 2
}];

export function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    const isCorrect = index === questions[currentQ].answer;
    if (isCorrect) {
      setScore(score + 10);
      toast.success('Jawaban Benar!', {
        icon: <CheckCircle2 className="text-green-500" />
      });
    } else {
      toast.error('Jawaban Salah!', {
        icon: <XCircle className="text-red-500" />
      });
    }
    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelectedOption(null);
        setIsAnswered(false);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };
  const restartQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };
  if (showResult) {
    return (
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        className="max-w-2xl mx-auto w-full bg-white rounded-3xl p-8 shadow-xl border border-slate-100 text-center">
        
        <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy className="w-12 h-12 text-amber-500" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Quiz Selesai!
        </h2>
        <p className="text-slate-600 mb-8">Berikut adalah nilai akhir Anda:</p>

        <div className="text-7xl font-extrabold text-indigo-600 mb-8">
          {score}
        </div>

        <p className="text-lg font-medium text-slate-700 mb-8">
          {score >= 80 ?
          'Luar Biasa! Anda sangat memahami materi.' :
          score >= 60 ?
          'Bagus! Tingkatkan lagi pemahaman Anda.' :
          'Jangan menyerah! Silakan pelajari materi kembali.'}
        </p>

        <button
          onClick={restartQuiz}
          className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors">
          
          <RotateCcw className="w-5 h-5 mr-2" />
          Ulangi Quiz
        </button>
      </motion.div>);

  }
  const question = questions[currentQ];
  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="mb-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Evaluasi Pemahaman
        </h1>
        <div className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full font-bold text-sm">
          Soal {currentQ + 1} / {questions.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 rounded-full h-2.5 mb-8">
        <div
          className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500"
          style={{
            width: `${currentQ / questions.length * 100}%`
          }}>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{
            opacity: 0,
            x: 20
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          exit={{
            opacity: 0,
            x: -20
          }}
          className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-100">
          
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-8 leading-relaxed">
            {question.question}
          </h2>

          <div className="space-y-4">
            {question.options.map((option, index) => {
              let buttonClass =
              'w-full text-left px-6 py-4 rounded-xl border-2 transition-all font-medium text-slate-700 hover:bg-slate-50 hover:border-indigo-200';
              if (isAnswered) {
                if (index === question.answer) {
                  buttonClass =
                  'w-full text-left px-6 py-4 rounded-xl border-2 border-green-500 bg-green-50 text-green-800 font-medium';
                } else if (index === selectedOption) {
                  buttonClass =
                  'w-full text-left px-6 py-4 rounded-xl border-2 border-red-500 bg-red-50 text-red-800 font-medium';
                } else {
                  buttonClass =
                  'w-full text-left px-6 py-4 rounded-xl border-2 border-slate-200 bg-white text-slate-400 font-medium opacity-50';
                }
              }
              return (
                <button
                  key={index}
                  disabled={isAnswered}
                  onClick={() => handleOptionClick(index)}
                  className={buttonClass}>
                  
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {isAnswered && index === question.answer &&
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    }
                    {isAnswered &&
                    index === selectedOption &&
                    index !== question.answer &&
                    <XCircle className="w-5 h-5 text-red-500" />
                    }
                  </div>
                </button>);

            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>);

}