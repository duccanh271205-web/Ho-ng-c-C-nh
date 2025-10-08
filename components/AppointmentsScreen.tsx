import React, { useState, useMemo } from 'react';
import { Appointment } from '../types';
import { ChevronLeftIcon, ChevronRightIcon, ClockIcon } from './icons';

// Mock data for appointments
const mockAppointments: Appointment[] = [
  { id: '1', serviceName: 'Cắt da, sơn gel', date: '2024-07-28', time: '10:00', status: 'confirmed' },
  { id: '2', serviceName: 'Gội đầu dưỡng sinh', date: '2024-07-30', time: '14:30', status: 'confirmed' },
  { id: '3', serviceName: 'Nối mi classic', date: '2024-08-05', time: '09:00', status: 'pending' },
  { id: '4', serviceName: 'Đắp móng bột', date: '2024-08-05', time: '16:00', status: 'confirmed' },
];

const AppointmentsScreen: React.FC = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const startingDay = firstDayOfMonth.getDay();

    const appointmentsByDate = useMemo(() => {
        return mockAppointments.reduce((acc, appointment) => {
            (acc[appointment.date] = acc[appointment.date] || []).push(appointment);
            return acc;
        }, {} as Record<string, Appointment[]>);
    }, []);

    const selectedDayAppointments = useMemo(() => {
        const dateString = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;
        return appointmentsByDate[dateString] || [];
    }, [selectedDate, appointmentsByDate]);

    const changeMonth = (offset: number) => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
    };

    const calendarDays = [];
    for (let i = 0; i < startingDay; i++) {
        calendarDays.push(<div key={`empty-${i}`} className="w-full aspect-square"></div>);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const isToday = new Date().toDateString() === date.toDateString();
        const isSelected = selectedDate.toDateString() === date.toDateString();
        const hasAppointment = appointmentsByDate[dateString];

        calendarDays.push(
            <div key={day} className="w-full aspect-square flex items-center justify-center relative">
                <button
                    onClick={() => setSelectedDate(date)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors
                        ${isSelected ? 'bg-indigo-600 text-white' : ''}
                        ${!isSelected && isToday ? 'bg-indigo-100 text-indigo-700' : ''}
                        ${!isSelected && !isToday ? 'text-gray-700 hover:bg-gray-200' : ''}
                    `}
                >
                    {day}
                </button>
                {hasAppointment && <div className={`absolute bottom-1.5 w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-indigo-500'}`}></div>}
            </div>
        );
    }

    const dayLabels = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

    return (
        <div className="bg-gray-50 min-h-full">
            <header className="p-4 border-b bg-white">
                <h1 className="text-xl font-bold text-gray-800 text-center">Lịch hẹn của bạn</h1>
            </header>

            <div className="p-4">
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="flex items-center justify-between mb-4">
                        <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-gray-100">
                            <ChevronLeftIcon className="w-6 h-6 text-gray-600" />
                        </button>
                        <h2 className="text-lg font-semibold text-gray-800">
                            {`Tháng ${currentDate.getMonth() + 1}, ${currentDate.getFullYear()}`}
                        </h2>
                        <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-gray-100">
                            <ChevronRightIcon className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center text-sm text-gray-500 font-medium mb-2">
                        {dayLabels.map(label => <div key={label}>{label}</div>)}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                        {calendarDays}
                    </div>
                </div>
            </div>

            <div className="p-4 pt-0">
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                    Lịch hẹn ngày {selectedDate.getDate()}/{selectedDate.getMonth() + 1}
                </h3>
                <div className="space-y-3">
                    {selectedDayAppointments.length > 0 ? (
                        selectedDayAppointments.map(app => (
                            <div key={app.id} className="bg-white rounded-lg shadow p-4 flex items-center">
                                <div className={`w-2 h-12 rounded-full mr-4 ${app.status === 'confirmed' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                                <div className="flex-1">
                                    <p className="font-semibold text-gray-800">{app.serviceName}</p>
                                    <div className="flex items-center text-sm text-gray-500 mt-1">
                                        <ClockIcon className="w-4 h-4 mr-1.5"/>
                                        <span>{app.time}</span>
                                    </div>
                                </div>
                                <span className={`text-xs font-bold uppercase px-2 py-1 rounded-full ${app.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                    {app.status === 'confirmed' ? 'Đã xác nhận' : 'Chờ xác nhận'}
                                </span>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-8 px-4 bg-white rounded-lg shadow">
                            <p className="text-gray-500">Bạn không có lịch hẹn nào cho ngày này.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AppointmentsScreen;
