import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  BookOpen,
  Cpu,
  Video,
  Trophy,
  Info,
  LogOut,
  Menu,
  X } from
'lucide-react';
import { toast } from 'sonner';
const navItems = [
{
  path: '/',
  label: 'Home',
  icon: Home
},
{
  path: '/materi',
  label: 'Materi',
  icon: BookOpen
},
{
  path: '/simulasi',
  label: 'Simulasi',
  icon: Cpu
},
{
  path: '/video',
  label: 'Video Tutorial',
  icon: Video
},
{
  path: '/quiz',
  label: 'Quiz',
  icon: Trophy
},
{
  path: '/tentang',
  label: 'Tentang',
  icon: Info
}];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const handleLogout = () => {
    if (window.confirm('Apakah Anda yakin ingin keluar dari aplikasi?')) {
      toast.success('Berhasil keluar dari sesi pembelajaran.');
      navigate('/');
      setIsOpen(false);
    }
  };
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Cpu className="h-8 w-8 text-indigo-600" />
            <span className="ml-2 text-xl font-bold text-slate-900 hidden sm:block">
              Lab Virtual Perakitan
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                  `relative px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'}`
                  }>
                  
                  {({ isActive }) =>
                  <div className="flex items-center space-x-1">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                      {isActive &&
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-t-full"
                      initial={false}
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 30
                      }} />

                    }
                    </div>
                  }
                </NavLink>);

            })}
            <button
              onClick={handleLogout}
              className="ml-4 flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
              
              <LogOut className="w-4 h-4" />
              <span>Keluar</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-indigo-600 focus:outline-none">
              
              {isOpen ?
              <X className="h-6 w-6" /> :

              <Menu className="h-6 w-6" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen &&
      <motion.div
        initial={{
          opacity: 0,
          height: 0
        }}
        animate={{
          opacity: 1,
          height: 'auto'
        }}
        exit={{
          opacity: 0,
          height: 0
        }}
        className="md:hidden bg-white border-t border-slate-100">
        
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                `flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'}`
                }>
                
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </NavLink>);

          })}
            <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50">
            
              <LogOut className="w-5 h-5" />
              <span>Keluar</span>
            </button>
          </div>
        </motion.div>
      }
    </nav>);

}