import React, { useState } from 'react';
import { Service } from '../App';
import { ChevronLeftIcon } from './icons';

interface BookingScreenProps {
  service: Service;
  onBack: () => void;
}

const BookingScreen: React.FC<BookingScreenProps> = ({ service, onBack }) => {
    const [paymentMethod, setPaymentMethod] = useState('at_store');

    const handleConfirmBooking = () => {
        alert(`Đã đặt lịch thành công dịch vụ "${service.name}"!\n\nBạn đã chọn thanh toán: ${paymentMethod === 'at_store' ? 'Tại quầy' : 'Chuyển khoản'}.\n\nChúng tôi sẽ liên hệ lại với bạn để xác nhận thời gian sớm nhất.`);
        onBack();
    };

    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="bg-white p-4 border-b border-gray-200 flex items-center sticky top-0 z-10">
                <button onClick={onBack} className="p-2 -ml-2">
                    <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-lg font-bold text-gray-800 text-center flex-1">Xác nhận Đặt lịch</h1>
                <div className="w-6"></div>
            </header>

            <main className="flex-1 overflow-y-auto p-4 space-y-6">
                <div className="bg-white rounded-lg shadow p-4">
                    <h2 className="text-md font-bold text-gray-800 mb-2">Dịch vụ đã chọn</h2>
                    <div className="flex items-center">
                        <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-2xl mr-4">{service.icon}</div>
                        <div>
                            <p className="font-semibold text-gray-900">{service.name}</p>
                            <p className="text-md text-indigo-600 font-bold">{service.price}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-4">
                    <h2 className="text-md font-bold text-gray-800 mb-3">Chọn thời gian</h2>
                    <div className="space-y-3">
                         <div>
                            <label htmlFor="booking-date" className="block text-sm font-medium text-gray-700 mb-1">Ngày làm</label>
                            <input type="date" id="booking-date" className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"/>
                        </div>
                        <div>
                            <label htmlFor="booking-time" className="block text-sm font-medium text-gray-700 mb-1">Giờ làm</label>
                            <input type="time" id="booking-time" className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"/>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-4">
                    <h2 className="text-md font-bold text-gray-800 mb-3">Thanh toán</h2>
                    <div className="space-y-3">
                        <label className={`flex items-center p-3 border rounded-lg cursor-pointer ${paymentMethod === 'at_store' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'}`}>
                            <input type="radio" name="payment" value="at_store" checked={paymentMethod === 'at_store'} onChange={(e) => setPaymentMethod(e.target.value)} className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"/>
                            <span className="ml-3 text-sm font-medium text-gray-800">Thanh toán tại quầy</span>
                        </label>
                         <label className={`flex items-center p-3 border rounded-lg cursor-pointer ${paymentMethod === 'transfer' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'}`}>
                            <input type="radio" name="payment" value="transfer" checked={paymentMethod === 'transfer'} onChange={(e) => setPaymentMethod(e.target.value)} className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"/>
                            <span className="ml-3 text-sm font-medium text-gray-800">Chuyển khoản</span>
                        </label>
                    </div>
                </div>
            </main>

            <footer className="p-4 bg-white border-t border-gray-200 sticky bottom-0">
                <button 
                    onClick={handleConfirmBooking}
                    className="w-full bg-indigo-600 text-white text-md font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors shadow-lg">
                    Xác nhận đặt lịch
                </button>
            </footer>
        </div>
    );
};

export default BookingScreen;