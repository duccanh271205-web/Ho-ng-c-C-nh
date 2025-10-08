import React, { useState } from 'react';
import { Screen } from './types';
import HomeScreen from './components/HomeScreen';
import AccountScreen from './components/AccountScreen';
import BottomNav from './components/BottomNav';
import BookingScreen from './components/BookingScreen';
import AppointmentsScreen from './components/AppointmentsScreen';
import MemberCardScreen from './components/MemberCardScreen';
import ChatbotScreen from './components/ChatbotScreen';
import ServiceDetailsScreen from './components/ServiceDetailsScreen';

export interface Service {
  name: string;
  price: string;
  icon: string;
  duration: string;
  description: string;
}

function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.HOME);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handleViewServiceDetails = (service: Service) => {
    setSelectedService(service);
    setActiveScreen(Screen.SERVICE_DETAILS);
  };

  const handleBookService = (service: Service) => {
    setSelectedService(service);
    setActiveScreen(Screen.BOOKING);
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case Screen.HOME:
        return <HomeScreen onBookService={handleBookService} onViewServiceDetails={handleViewServiceDetails} setActiveScreen={setActiveScreen} />;
      case Screen.ACCOUNT:
        return <AccountScreen setActiveScreen={setActiveScreen} />;
      case Screen.BOOKING:
        return selectedService ? <BookingScreen service={selectedService} onBack={() => setActiveScreen(Screen.HOME)} /> : <HomeScreen onBookService={handleBookService} onViewServiceDetails={handleViewServiceDetails} setActiveScreen={setActiveScreen} />;
      case Screen.APPOINTMENTS:
        return <AppointmentsScreen />;
      case Screen.NOTIFICATIONS:
        return <div className="p-4 text-center">Thông báo Screen</div>;
      case Screen.VOUCHER:
        return <div className="p-4 text-center"><h1 className="text-xl font-bold mb-4">Voucher của bạn</h1><p className="text-gray-600">Bạn chưa có voucher nào.</p></div>;
      case Screen.SUPPORT:
        return <div className="p-4 text-center"><h1 className="text-xl font-bold mb-4">Trung tâm Hỗ trợ</h1><p className="text-gray-600">Để được hỗ trợ, vui lòng liên hệ hotline: <a href="tel:0968918428" className="text-indigo-600 font-semibold">0968918428</a></p></div>;
      case Screen.MEMBER_CARD:
        return <MemberCardScreen onBack={() => setActiveScreen(Screen.ACCOUNT)} />;
      case Screen.CHATBOT:
        return <ChatbotScreen onBack={() => setActiveScreen(Screen.HOME)} />;
       case Screen.SERVICE_DETAILS:
        return selectedService ? <ServiceDetailsScreen service={selectedService} onBack={() => setActiveScreen(Screen.HOME)} onBookService={handleBookService} /> : <HomeScreen onBookService={handleBookService} onViewServiceDetails={handleViewServiceDetails} setActiveScreen={setActiveScreen} />;
      default:
        return <HomeScreen onBookService={handleBookService} onViewServiceDetails={handleViewServiceDetails} setActiveScreen={setActiveScreen} />;
    }
  };
  
  const showBottomNav = activeScreen !== Screen.BOOKING && activeScreen !== Screen.MEMBER_CARD && activeScreen !== Screen.CHATBOT && activeScreen !== Screen.SERVICE_DETAILS;

  return (
    <div className="min-h-screen flex justify-center font-sans">
      <div className="w-full max-w-sm bg-gray-50 flex flex-col relative overflow-hidden shadow-2xl">
        <main className={`flex-1 overflow-y-auto ${showBottomNav ? 'pb-24' : ''} screen-transition`} key={activeScreen}>
          {renderScreen()}
        </main>
        {showBottomNav && <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />}
      </div>
    </div>
  );
}

export default App;