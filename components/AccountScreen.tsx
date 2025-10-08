import React from 'react';
import {
    ChevronRightIcon,
    UserIcon,
    TicketIcon,
    HistoryIcon,
    CardIcon,
    QuestionMarkCircleIcon,
    LockClosedIcon,
    LogoutIcon
} from './icons';
import { Screen } from '../types';

const AccountMenuItem = ({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick?: () => void }) => (
  <button onClick={onClick} className="flex items-center w-full text-left px-4 py-3.5 bg-white transition-colors hover:bg-gray-50 border-b border-gray-200 last:border-b-0">
    <div className="text-indigo-500 mr-4">{icon}</div>
    <span className="flex-1 text-gray-800 font-medium">{label}</span>
    <ChevronRightIcon className="text-gray-400" />
  </button>
);

interface AccountScreenProps {
  setActiveScreen: (screen: Screen) => void;
}

const AccountScreen: React.FC<AccountScreenProps> = ({ setActiveScreen }) => {
  return (
    <div className="bg-gray-100 min-h-full">
        <div className="pt-6 pb-4">
            <div className="flex items-center space-x-4 px-4">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center ring-4 ring-white">
                    <UserIcon className="w-9 h-9 text-indigo-500" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-gray-900">Thuỳ Linh</h2>
                    <p className="text-sm text-gray-500">Điểm tích lũy: <span className="font-semibold text-indigo-600">50,000</span></p>
                </div>
            </div>
        </div>

        <div className="space-y-3 px-3">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <AccountMenuItem icon={<TicketIcon />} label="Voucher của bạn" onClick={() => setActiveScreen(Screen.VOUCHER)} />
              <AccountMenuItem icon={<HistoryIcon />} label="Lịch sử dùng điểm" />
              <AccountMenuItem icon={<CardIcon />} label="Thẻ thành viên" onClick={() => setActiveScreen(Screen.MEMBER_CARD)} />
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <AccountMenuItem icon={<QuestionMarkCircleIcon />} label="Trung tâm Hỗ trợ" onClick={() => setActiveScreen(Screen.SUPPORT)} />
              <AccountMenuItem icon={<LockClosedIcon />} label="Đổi mật khẩu" />
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <button className="flex items-center w-full text-left px-4 py-3.5 text-red-600 transition-colors hover:bg-red-50">
                   <div className="mr-4"><LogoutIcon/></div>
                   <span className="font-semibold">Đăng xuất</span>
                </button>
            </div>
        </div>
    </div>
  );
};

export default AccountScreen;