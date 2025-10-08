import React from 'react';
import { ChevronLeftIcon, AppLogoIcon } from './icons';

interface MemberCardScreenProps {
  onBack: () => void;
}

const MemberCardScreen: React.FC<MemberCardScreenProps> = ({ onBack }) => {
    const member = {
        name: 'Thuỳ Linh',
        level: 'Gold Member',
        id: 'D247-12345678'
    };
    
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${member.id}&bgcolor=ffffff`;

    return (
        <div className="flex flex-col h-full bg-gray-900">
            <header className="p-4 flex items-center sticky top-0 z-10 text-white">
                <button onClick={onBack} className="p-2 -ml-2">
                    <ChevronLeftIcon className="w-6 h-6" />
                </button>
                <h1 className="text-lg font-bold text-center flex-1">Thẻ Thành Viên</h1>
                <div className="w-6"></div>
            </header>

            <main className="flex-1 flex flex-col justify-center items-center p-6">
                <div className="w-full max-w-xs aspect-[1.586/1] bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 rounded-2xl shadow-2xl p-6 flex flex-col justify-between text-white font-mono">
                    <div>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                                <AppLogoIcon className="w-6 h-6"/>
                                <span className="font-bold text-lg">Đẹp 247</span>
                            </div>
                            <p className="text-xs font-semibold uppercase tracking-wider bg-white/20 px-2 py-1 rounded-full">{member.level}</p>
                        </div>
                    </div>

                    <div className="flex justify-center my-4">
                        <div className="bg-white p-2 rounded-lg shadow-md">
                            <img src={qrCodeUrl} alt="QR Code for member" className="w-24 h-24"/>
                        </div>
                    </div>

                    <div className="text-center">
                        <p className="text-xl font-semibold tracking-wider">{member.name}</p>
                        <p className="text-xs tracking-widest opacity-80 mt-1">{member.id}</p>
                    </div>
                </div>

                <p className="text-gray-400 text-sm text-center mt-8">
                    Đưa mã QR này cho nhân viên tại quầy để tích điểm và hưởng ưu đãi.
                </p>
            </main>
        </div>
    );
};

export default MemberCardScreen;
