
import React from 'react';
import { Screen } from '../types';
import { HomeIcon, CalendarIcon, BellIcon, UserIcon, AppLogoIcon } from './icons';

interface BottomNavProps {
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
}

const NavItem = ({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center w-1/5 transition-colors duration-200 ${isActive ? 'text-indigo-600' : 'text-gray-400'}`}>
    {icon}
    <span className="text-xs mt-1">{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setActiveScreen }) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      <div className="flex h-full items-center justify-around relative">
        <NavItem 
          icon={<HomeIcon />} 
          label="Trang chủ" 
          isActive={activeScreen === Screen.HOME}
          onClick={() => setActiveScreen(Screen.HOME)} 
        />
        <NavItem 
          icon={<CalendarIcon />} 
          label="Lịch hẹn" 
          isActive={activeScreen === Screen.APPOINTMENTS}
          onClick={() => setActiveScreen(Screen.APPOINTMENTS)} 
        />

        <div className="w-1/5" /> 
        
        <NavItem 
          icon={<BellIcon />} 
          label="Thông báo" 
          isActive={activeScreen === Screen.NOTIFICATIONS}
          onClick={() => setActiveScreen(Screen.NOTIFICATIONS)} 
        />
        <NavItem 
          icon={<UserIcon />} 
          label="Tài khoản" 
          isActive={activeScreen === Screen.ACCOUNT}
          onClick={() => setActiveScreen(Screen.ACCOUNT)} 
        />
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <button className="w-20 h-20 bg-indigo-500 rounded-full flex flex-col items-center justify-center text-white shadow-lg border-4 border-white">
          <AppLogoIcon className="w-10 h-10 text-white"/>
          <span className="text-xs font-serif italic -mt-1">Làm đẹp 247</span>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;