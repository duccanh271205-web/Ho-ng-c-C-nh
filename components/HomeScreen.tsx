import React, { useState } from 'react';
import { PhoneIcon, ChatBubbleIcon, SearchIcon } from './icons';
import { Service } from '../App';
import { Screen } from '../types';

const ServiceIcon = ({ icon, label, onClick }: { icon: string, label: string, onClick: () => void }) => (
    <button onClick={onClick} className="flex flex-col items-center text-center w-20 focus:outline-none focus:ring-2 focus:ring-indigo-300 rounded-lg py-2 group">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-2 transition-transform duration-200 group-hover:scale-105">
            <img src={icon} alt={label} className="w-8 h-8" />
        </div>
        <span className="text-sm text-gray-700 font-medium">{label}</span>
    </button>
);

// FIX: Explicitly typed TransparentNailCard with React.FC to resolve a TypeScript error where the 'key' prop was not recognized on the component when used in a list.
interface TransparentNailCardProps {
    design: { name: string; price: string; imageUrl: string; };
    onBook: () => void;
}

const TransparentNailCard: React.FC<TransparentNailCardProps> = ({ design, onBook }) => (
    <div className="relative flex-shrink-0 w-48 aspect-[3/4] rounded-xl overflow-hidden shadow-lg group cursor-pointer transition-transform duration-300 hover:scale-105" onClick={onBook}>
        <img src={design.imageUrl} alt={design.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
            <h4 className="font-bold text-sm truncate">{design.name}</h4>
            <p className="text-xs text-indigo-200 font-semibold">{design.price}</p>
        </div>
    </div>
);

const services: Service[] = [
    { 
        name: 'Cắt da, sơn gel', 
        price: '150,000đ', 
        icon: '💅',
        duration: '60 phút',
        description: 'Dịch vụ làm sạch và tạo hình móng tay/chân, kết hợp sơn gel cao cấp với nhiều màu sắc thời trang, giữ màu bền đẹp lên đến 3 tuần.'
    },
    { 
        name: 'Gội đầu dưỡng sinh', 
        price: '200,000đ', 
        icon: '💆‍♀️',
        duration: '75 phút',
        description: 'Liệu trình gội đầu kết hợp massage cổ, vai, gáy và bấm huyệt vùng đầu giúp thư giãn, giảm căng thẳng, và cải thiện tuần hoàn máu.'
    },
    { 
        name: 'Đắp móng bột', 
        price: '350,000đ', 
        icon: '✨',
        duration: '90 phút',
        description: 'Kỹ thuật đắp bột chuyên nghiệp giúp tạo form móng chắc khỏe, tự nhiên, lý tưởng cho những ai muốn có bộ móng dài và ấn tượng.'
    },
    { 
        name: 'Nối mi classic', 
        price: '250,000đ', 
        icon: '👁️',
        duration: '90 phút',
        description: 'Nối từng sợi mi giả vào mi thật, tạo hiệu ứng hàng mi dài, cong vút tự nhiên, giúp đôi mắt trở nên to tròn và cuốn hút hơn.'
    },
];

interface HomeScreenProps {
    onBookService: (service: Service) => void;
    onViewServiceDetails: (service: Service) => void;
    setActiveScreen: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onBookService, onViewServiceDetails, setActiveScreen }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const transparentNailDesigns = [
      {
        name: 'Chrome French sang trọng',
        price: 'Từ 250,000đ',
        imageUrl: 'https://i.pinimg.com/564x/e1/e6/6c/e1e66c37465f2425b259ab1b4c3ab87e.jpg',
      },
      {
        name: 'Họa tiết hoa trà 3D',
        price: 'Từ 300,000đ',
        imageUrl: 'https://i.pinimg.com/564x/b8/0a/85/b80a852a3f75e27a6f7a63b019688439.jpg',
      },
      {
        name: 'Đính đá & charm bướm',
        price: 'Liên hệ',
        imageUrl: 'https://i.pinimg.com/564x/f3/90/31/f39031d279d4a6d13a968a356391a629.jpg',
      },
      {
        name: 'Polka Dot & French bạc',
        price: 'Từ 280,000đ',
        imageUrl: 'https://i.pinimg.com/564x/a0/43/d7/a043d7c3f3d7905118774f3b6470a7e6.jpg',
      },
    ];

    const filteredServices = services.filter(service =>
        service.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="bg-gray-50 min-h-full relative">
            <div className="bg-indigo-600 text-white p-4 pb-8 rounded-b-3xl relative">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-light">09:34</span>
                    <button className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center shadow-md">
                        <PhoneIcon className="w-5 h-5 text-white" />
                    </button>
                </div>
                <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-indigo-600">
                        <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M50 10C35 10 25 25 25 40C25 60 50 90 50 90C50 90 75 60 75 40C75 25 65 10 50 10Z" stroke="currentColor" strokeWidth="5"/>
                            <circle cx="50" cy="40" r="15" stroke="currentColor" strokeWidth="5"/>
                            <path d="M40 35C42.5 30 57.5 30 60 35" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
                        </svg>
                    </div>
                    <div>
                        <p className="font-light">Xin chào <span className="font-semibold">Thuỳ Linh</span></p>
                        <p className="text-xs">Điểm tích luỹ: 50,000</p>
                    </div>
                </div>
                <div className="absolute -bottom-5 left-4 right-4">
                    <div className="bg-white text-indigo-700 text-xs p-3 rounded-lg shadow-md">
                        Mã giới thiệu: 0968918428
                    </div>
                </div>
            </div>

            <div className="px-4 pt-8">
                <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <SearchIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Tìm kiếm dịch vụ..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="block w-full rounded-md border-0 bg-white py-2.5 pl-10 pr-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm"
                    />
                </div>
            </div>

            <div className="relative pt-4">
                <img src="https://picsum.photos/400/200" alt="Nail banner" className="w-full h-32 object-cover" />
                 <div className="absolute inset-0 bg-black bg-opacity-10 flex flex-col justify-center items-start p-4">
                    <h2 className="text-white text-xl font-bold shadow-sm">Dưỡng móng tay</h2>
                    <p className="text-white text-sm shadow-sm">Bảo vệ và làm đẹp</p>
                </div>
            </div>

            <div className="p-4 flex justify-around items-center">
                 <ServiceIcon icon="https://cdn-icons-png.flaticon.com/512/1048/1048953.png" label="Voucher" onClick={() => setActiveScreen(Screen.VOUCHER)} />
                 <ServiceIcon icon="https://cdn-icons-png.flaticon.com/512/2693/2693507.png" label="Đặt lịch" onClick={() => setActiveScreen(Screen.APPOINTMENTS)} />
                 <ServiceIcon icon="https://cdn-icons-png.flaticon.com/512/1001/1001333.png" label="Hỗ trợ" onClick={() => setActiveScreen(Screen.SUPPORT)} />
            </div>
            
            <div className="p-4">
                 <h3 className="text-lg font-bold text-gray-800 mb-4">Dịch vụ nổi bật</h3>
                 <div className="space-y-3">
                    {filteredServices.length > 0 ? (
                        filteredServices.map((service) => (
                            <div key={service.name} onClick={() => onViewServiceDetails(service)} className="bg-white rounded-lg shadow p-4 flex items-center justify-between transition-transform duration-200 hover:scale-[1.02] cursor-pointer">
                                <div className="flex items-center">
                                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-xl mr-4">{service.icon}</div>
                                    <div>
                                        <p className="font-semibold text-gray-800">{service.name}</p>
                                        <p className="text-sm text-indigo-600 font-medium">{service.price}</p>
                                    </div>
                                </div>
                                <div 
                                    className="bg-indigo-500 text-white text-xs font-bold py-2 px-4 rounded-full hover:bg-indigo-600 active:bg-indigo-700 transition-colors"
                                >
                                    Chi tiết
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-8 px-4 bg-white rounded-lg shadow">
                            <p className="text-gray-500">Không tìm thấy dịch vụ nào phù hợp.</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="py-4">
                 <h3 className="text-lg font-bold text-gray-800 mb-3 px-4">BST Nail Trong Suốt</h3>
                 <div className="flex overflow-x-auto space-x-4 py-2 px-4 scrollbar-hide">
                    {transparentNailDesigns.map((design) => (
                        <TransparentNailCard
                            key={design.name}
                            design={design}
                            onBook={() => onBookService({ 
                                name: design.name, 
                                price: design.price, 
                                icon: '✨',
                                duration: 'Khoảng 90 phút',
                                description: `Mẫu nail ${design.name} thời thượng, mang lại vẻ đẹp sang trọng và nổi bật cho đôi tay của bạn.`
                            })}
                        />
                    ))}
                </div>
            </div>

            {/* Chatbot FAB */}
            <div className="absolute bottom-24 right-4 z-20">
                 <button 
                    onClick={() => setActiveScreen(Screen.CHATBOT)}
                    className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-indigo-700 active:bg-indigo-800 transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    <ChatBubbleIcon className="w-8 h-8"/>
                </button>
            </div>
        </div>
    );
};

export default HomeScreen;