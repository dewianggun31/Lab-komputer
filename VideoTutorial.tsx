import React, { useState, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
export function VideoTutorial() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };
  const restartVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setIsPlaying(true);
    }
  };
  return (
    <div className="max-w-4xl mx-auto w-full">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Video Tutorial Perakitan
        </h1>
        <p className="mt-2 text-slate-600">
          Tonton langkah-langkah merakit komputer dari awal hingga akhir.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-4 shadow-xl border border-slate-200">
        <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video group">
          {/* Using a placeholder video for demonstration */}
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            src="https://www.w3schools.com/html/mov_bbb.mp4"
            onEnded={() => setIsPlaying(false)} />
          

          {/* Custom Controls Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-500 transition-colors">
                
                {isPlaying ?
                <Pause className="w-6 h-6" /> :

                <Play className="w-6 h-6 ml-1" />
                }
              </button>

              <button
                onClick={restartVideo}
                className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors"
                title="Mulai Ulang">
                
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={toggleMute}
              className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors">
              
              {isMuted ?
              <VolumeX className="w-5 h-5" /> :

              <Volume2 className="w-5 h-5" />
              }
            </button>
          </div>

          {/* Big Play Button Center (when paused) */}
          {!isPlaying &&
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none">
              <div className="w-20 h-20 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-2xl backdrop-blur-sm">
                <Play className="w-10 h-10 ml-2" />
              </div>
            </div>
          }
        </div>

        <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
          <h3 className="font-bold text-indigo-900 mb-2">Catatan Penting:</h3>
          <ul className="list-disc list-inside text-indigo-800 space-y-1 text-sm">
            <li>Gunakan gelang anti-statik sebelum menyentuh komponen.</li>
            <li>Pastikan tangan dalam keadaan kering.</li>
            <li>Jangan memaksakan komponen masuk ke slot jika terasa keras.</li>
          </ul>
        </div>
      </div>
    </div>);

}