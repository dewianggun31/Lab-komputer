import React, { useState, Component } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  MemoryStick,
  Zap,
  HardDrive,
  CheckCircle2,
  RotateCcw } from
'lucide-react';
import { toast } from 'sonner';
type ComponentType = 'cpu' | 'ram' | 'psu' | 'storage';
interface ComponentData {
  id: ComponentType;
  name: string;
  icon: React.ElementType;
  color: string;
}
const components: ComponentData[] = [
{
  id: 'cpu',
  name: 'CPU',
  icon: Cpu,
  color: 'text-blue-500 bg-blue-50 border-blue-200'
},
{
  id: 'ram',
  name: 'RAM',
  icon: MemoryStick,
  color: 'text-teal-500 bg-teal-50 border-teal-200'
},
{
  id: 'psu',
  name: 'Power Supply',
  icon: Zap,
  color: 'text-amber-500 bg-amber-50 border-amber-200'
},
{
  id: 'storage',
  name: 'SSD/HDD',
  icon: HardDrive,
  color: 'text-rose-500 bg-rose-50 border-rose-200'
}];

export function Simulasi() {
  const [placedComponents, setPlacedComponents] = useState<ComponentType[]>([]);
  const [selectedComponent, setSelectedComponent] =
  useState<ComponentType | null>(null);
  const handleSelectComponent = (id: ComponentType) => {
    if (placedComponents.includes(id)) return;
    setSelectedComponent(id);
    toast.info(
      `Memilih ${components.find((c) => c.id === id)?.name}. Klik slot yang sesuai di Motherboard.`
    );
  };
  const handleSlotClick = (slotId: ComponentType) => {
    if (!selectedComponent) {
      toast.error('Pilih komponen terlebih dahulu dari daftar di bawah!');
      return;
    }
    if (selectedComponent === slotId) {
      setPlacedComponents((prev) => [...prev, slotId]);
      setSelectedComponent(null);
      toast.success('Pemasangan Benar!', {
        icon: <CheckCircle2 className="text-green-500" />
      });
    } else {
      toast.error('Coba Lagi! Slot tidak sesuai dengan komponen.', {
        style: {
          background: '#fee2e2',
          color: '#991b1b',
          borderColor: '#f87171'
        }
      });
      setSelectedComponent(null);
    }
  };
  const resetSimulation = () => {
    setPlacedComponents([]);
    setSelectedComponent(null);
    toast.success('Simulasi diulang.');
  };
  const isComplete = placedComponents.length === components.length;
  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto w-full">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Simulasi Perakitan
          </h1>
          <p className="mt-2 text-slate-600">
            Pilih komponen di bawah, lalu klik slot yang benar pada Motherboard.
          </p>
        </div>
        <button
          onClick={resetSimulation}
          className="flex items-center space-x-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors">
          
          <RotateCcw className="w-4 h-4" />
          <span>Ulangi</span>
        </button>
      </div>

      {isComplete &&
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center text-green-800">
        
          <CheckCircle2 className="w-6 h-6 mr-3 text-green-600" />
          <div>
            <h3 className="font-bold">Perakitan Selesai!</h3>
            <p className="text-sm">
              Selamat, Anda telah berhasil merakit semua komponen utama
              komputer.
            </p>
          </div>
        </motion.div>
      }

      <div className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Motherboard Area (Drop Zone) */}
        <div className="lg:col-span-2 bg-slate-800 rounded-3xl p-8 relative shadow-2xl border-4 border-slate-700 min-h-[400px] flex items-center justify-center">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] rounded-3xl"></div>

          {/* Motherboard Base */}
          <div className="relative w-full max-w-md aspect-[3/4] bg-emerald-900 border-2 border-emerald-700 rounded-lg shadow-inner p-6 grid grid-cols-2 gap-4">
            {/* CPU Slot */}
            <div
              onClick={() => handleSlotClick('cpu')}
              className={`col-span-2 h-32 border-4 border-dashed rounded-lg flex items-center justify-center cursor-pointer transition-all ${placedComponents.includes('cpu') ? 'bg-blue-500/20 border-blue-400' : selectedComponent === 'cpu' ? 'bg-indigo-500/40 border-indigo-400 animate-pulse' : 'border-emerald-600 hover:bg-emerald-800/50'}`}>
              
              {placedComponents.includes('cpu') ?
              <motion.div
                initial={{
                  scale: 0
                }}
                animate={{
                  scale: 1
                }}
                className="text-blue-300 flex flex-col items-center">
                
                  <Cpu className="w-12 h-12 mb-2" />
                  <span className="font-bold text-sm">CPU Terpasang</span>
                </motion.div> :

              <span className="text-emerald-600/50 font-bold">Slot CPU</span>
              }
            </div>

            {/* RAM Slot */}
            <div
              onClick={() => handleSlotClick('ram')}
              className={`h-40 border-4 border-dashed rounded-lg flex items-center justify-center cursor-pointer transition-all ${placedComponents.includes('ram') ? 'bg-teal-500/20 border-teal-400' : selectedComponent === 'ram' ? 'bg-indigo-500/40 border-indigo-400 animate-pulse' : 'border-emerald-600 hover:bg-emerald-800/50'}`}>
              
              {placedComponents.includes('ram') ?
              <motion.div
                initial={{
                  scale: 0
                }}
                animate={{
                  scale: 1
                }}
                className="text-teal-300 flex flex-col items-center">
                
                  <MemoryStick className="w-10 h-10 mb-2" />
                  <span className="font-bold text-sm">RAM Terpasang</span>
                </motion.div> :

              <span className="text-emerald-600/50 font-bold">Slot RAM</span>
              }
            </div>

            {/* Storage Slot */}
            <div
              onClick={() => handleSlotClick('storage')}
              className={`h-40 border-4 border-dashed rounded-lg flex items-center justify-center cursor-pointer transition-all ${placedComponents.includes('storage') ? 'bg-rose-500/20 border-rose-400' : selectedComponent === 'storage' ? 'bg-indigo-500/40 border-indigo-400 animate-pulse' : 'border-emerald-600 hover:bg-emerald-800/50'}`}>
              
              {placedComponents.includes('storage') ?
              <motion.div
                initial={{
                  scale: 0
                }}
                animate={{
                  scale: 1
                }}
                className="text-rose-300 flex flex-col items-center">
                
                  <HardDrive className="w-10 h-10 mb-2" />
                  <span className="font-bold text-sm text-center">
                    Storage
                    <br />
                    Terpasang
                  </span>
                </motion.div> :

              <span className="text-emerald-600/50 font-bold text-center">
                  Port
                  <br />
                  SATA/M.2
                </span>
              }
            </div>

            {/* PSU Connector */}
            <div
              onClick={() => handleSlotClick('psu')}
              className={`col-span-2 h-20 border-4 border-dashed rounded-lg flex items-center justify-center cursor-pointer transition-all ${placedComponents.includes('psu') ? 'bg-amber-500/20 border-amber-400' : selectedComponent === 'psu' ? 'bg-indigo-500/40 border-indigo-400 animate-pulse' : 'border-emerald-600 hover:bg-emerald-800/50'}`}>
              
              {placedComponents.includes('psu') ?
              <motion.div
                initial={{
                  scale: 0
                }}
                animate={{
                  scale: 1
                }}
                className="text-amber-300 flex flex-col items-center">
                
                  <Zap className="w-8 h-8 mb-1" />
                  <span className="font-bold text-sm">
                    Kabel Power Terpasang
                  </span>
                </motion.div> :

              <span className="text-emerald-600/50 font-bold">
                  Konektor Power ATX
                </span>
              }
            </div>
          </div>
        </div>

        {/* Components Inventory */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">
            Komponen Tersedia
          </h2>
          <div className="space-y-4">
            {components.map((comp) => {
              const Icon = comp.icon;
              const isPlaced = placedComponents.includes(comp.id);
              const isSelected = selectedComponent === comp.id;
              return (
                <motion.div
                  key={comp.id}
                  whileHover={
                  !isPlaced ?
                  {
                    scale: 1.02
                  } :
                  {}
                  }
                  whileTap={
                  !isPlaced ?
                  {
                    scale: 0.98
                  } :
                  {}
                  }
                  onClick={() => handleSelectComponent(comp.id)}
                  className={`p-4 rounded-xl border-2 flex items-center space-x-4 transition-all ${isPlaced ? 'opacity-50 grayscale cursor-not-allowed bg-slate-50 border-slate-200' : isSelected ? 'ring-4 ring-indigo-200 border-indigo-500 cursor-pointer shadow-md' : `cursor-pointer hover:shadow-md ${comp.color}`}`}>
                  
                  <div className={`p-3 rounded-lg bg-white/50`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-bold text-slate-900">{comp.name}</h3>
                    <p className="text-xs text-slate-500">
                      {isPlaced ?
                      'Sudah terpasang' :
                      isSelected ?
                      'Pilih slot di motherboard' :
                      'Klik untuk memilih'}
                    </p>
                  </div>
                  {isPlaced &&
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                  }
                </motion.div>);

            })}
          </div>
        </div>
      </div>
    </div>);

}