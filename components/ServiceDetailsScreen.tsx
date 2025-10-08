import React from 'react';
import { Service } from '../App';
import { ChevronLeftIcon, ClockIcon } from './icons';

interface ServiceDetailsScreenProps {
  service: Service;
  onBack: () => void;
  onBookService: (service: Service) => void;
}

const ServiceDetailsScreen: React.FC<ServiceDetailsScreenProps> = ({ service, onBack, onBookService }) => {
    return (
        <div className="flex flex-col h-full bg-gray-50">
            <header className="bg-white p-4 border-b border-gray-200 flex items-center sticky top-0 z-10">
                <button onClick={onBack} className="p-2 -ml-2">
                    <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-lg font-bold text-gray-800 text-center flex-1">Chi tiết Dịch vụ</h1>
                <div className="w-6"></div>
            </header>

            <main className="flex-1 overflow-y-auto p-4 space-y-4">
                <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center text-5xl mb-4">
                        {service.icon}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">{service.name}</h2>
                    <p className="text-xl text-indigo-600 font-bold mt-1">{service.price}</p>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-4">
                     <h3 className="text-md font-semibold text-gray-800 mb-3">Thông tin chung</h3>
                     <div className="space-y-3 text-sm">
                        <div className="flex items-center">
                            <ClockIcon className="w-5 h-5 text-indigo-500 mr-3" />
                            <div>
                                <p className="text-gray-500">Thời gian thực hiện</p>
                                <p className="font-medium text-gray-800">{service.duration}</p>
                            </div>
                        </div>
                     </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-4">
                    <h3 className="text-md font-semibold text-gray-800 mb-2">Mô tả dịch vụ</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        {service.description}
                    </p>
                </div>
            </main>

            <footer className="p-4 bg-white border-t border-gray-200 sticky bottom-0">
                <button 
                    onClick={() => onBookService(service)}
                    className="w-full bg-indigo-600 text-white text-md font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors shadow-lg">
                    Đặt lịch ngay
                </button>
            </footer>
        </div>
    );
};

export default ServiceDetailsScreen;