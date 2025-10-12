import React from 'react';

interface IconProps {
  className?: string;
}

export const HomeIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M4 11.25V21a.75.75 0 0 0 .75.75H8.25a.75.75 0 0 0 .75-.75V15h4.5v5.25a.75.75 0 0 0 .75.75H18a.75.75 0 0 0 .75-.75V11.25h-3.375a.75.75 0 0 1-.75-.75V6.31L12.44 3.1a.75.75 0 0 0-.88 0l-8.25 4.875a.75.75 0 0 0-.31.63v2.635Z" />
  </svg>
);

export const CalendarIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M5.25 2.25A2.25 2.25 0 0 1 7.5 0h9A2.25 2.25 0 0 1 18.75 2.25v1.5h-1.5V2.25a.75.75 0 0 0-.75-.75h-9a.75.75 0 0 0-.75.75v1.5h-1.5V2.25ZM3.75 6A2.25 2.25 0 0 1 6 3.75h12A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6ZM6 7.5h12v10.5H6V7.5Z" clipRule="evenodd" />
  </svg>
);

export const BellIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M12 2.25c-2.429 0-4.306 1.663-4.786 3.813-.411 1.839-.812 3.65-1.148 5.419a.75.75 0 0 0 .374.832c.394.195.84.415 1.25.635a11.19 11.19 0 0 0 8.62 0c.41-.22.856-.44 1.25-.635a.75.75 0 0 0 .374-.832c-.336-1.769-.737-3.58-1.148-5.419C16.306 3.913 14.43 2.25 12 2.25ZM12 15a.75.75 0 0 1 .75.75v.008l.008.006a1.5 1.5 0 0 1 .282 2.652A3 3 0 0 1 9.006 15.01l.006-.008A.75.75 0 0 1 10.5 15h1.5Z" clipRule="evenodd" />
  </svg>
);

export const UserIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
  </svg>
);

export const PhoneIcon = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.279-.087.431l4.108 7.293c.078.152.256.18.431.087l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
  </svg>
);

export const ChevronRightIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.168 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z" clipRule="evenodd" />
  </svg>
);

export const ChevronLeftIcon = ({ className = 'w-5 h-5' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 0 1 0 1.06L8.84 10l3.95 3.71a.75.75 0 1 1-1.06 1.06l-4.5-4.25a.75.75 0 0 1 0-1.06l4.5-4.25a.75.75 0 0 1 1.06 0Z" clipRule="evenodd" />
    </svg>
);

export const AppLogoIcon = ({ className = 'w-8 h-8' }: IconProps) => (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 10C35 10 25 25 25 40C25 60 50 90 50 90C50 90 75 60 75 40C75 25 65 10 50 10Z" stroke="currentColor" strokeWidth="5"/>
        <circle cx="50" cy="40" r="15" stroke="currentColor" strokeWidth="5"/>
        <path d="M40 35C42.5 30 57.5 30 60 35" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
    </svg>
);

export const TicketIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M1.5 6.375c0-1.036.84-1.875 1.875-1.875h17.25c1.035 0 1.875.84 1.875 1.875v3.188c-1.02.234-1.875 1.13-1.875 2.187 0 1.058.854 1.953 1.875 2.188v3.188c0 1.035-.84 1.875-1.875-1.875H3.375c-1.036 0-1.875-.84-1.875-1.875v-3.188c1.02-.234 1.875-1.13 1.875-2.188 0-1.057-.855-1.953-1.875-2.187V6.375Zm1.5 0v2.438c.393.129.74.338 1.023.611A4.5 4.5 0 0 1 8.25 12c0 .898-.26 1.74-.728 2.438-.283.272-.63.482-1.023.61V17.25h15V6.375h-15Z" clipRule="evenodd" />
    </svg>
);

export const HistoryIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
    </svg>
);

export const CardIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M2.25 8.25h19.5v7.5H2.25v-7.5Z" />
      <path fillRule="evenodd" d="M1.5 5.25A2.25 2.25 0 0 1 3.75 3h16.5A2.25 2.25 0 0 1 22.5 5.25v13.5A2.25 2.25 0 0 1 20.25 21H3.75A2.25 2.25 0 0 1 1.5 18.75V5.25ZM3.75 4.5A.75.75 0 0 0 3 5.25v13.5c0 .414.336.75.75.75h16.5a.75.75 0 0 0 .75-.75V5.25a.75.75 0 0 0-.75-.75H3.75Z" clipRule="evenodd" />
    </svg>
);

export const QuestionMarkCircleIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm11.378-3.917c-.882 0-1.627.48-1.936 1.252h1.405c.105-.33.441-.552.822-.552.542 0 .914.336.914.818 0 .476-.233.726-.644.972-.37.221-.823.46-1.127.727a.75.75 0 0 0-.272.583v.25a.75.75 0 0 0 1.5 0v-.054c.26-.221.644-.45.922-.663.42-.32.83-.693.83-1.488 0-.968-.785-1.75-1.75-1.75Z" clipRule="evenodd" />
      <path d="M12 15.75a.75.75 0 0 1 .75.75v.008c0 .414-.336.75-.75.75s-.75-.336-.75-.75v-.008a.75.75 0 0 1 .75-.75Z" />
    </svg>
);

export const LockClosedIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3A5.25 5.25 0 0 0 12 1.5Zm-3.75 5.25v3a.75.75 0 0 0 1.5 0v-3a3.75 3.75 0 1 1 7.5 0v3a.75.75 0 0 0 1.5 0v-3A5.25 5.25 0 0 0 12 1.5a5.25 5.25 0 0 0-5.25 5.25Z" clipRule="evenodd" />
    </svg>
);

export const LogoutIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M7.5 3.75A1.5 1.5 0 0 0 6 5.25v13.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5V15a.75.75 0 0 1 1.5 0v3.75a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V5.25a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3V9A.75.75 0 0 1 15 9V5.25a1.5 1.5 0 0 0-1.5-1.5h-6Zm10.72 4.72a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1 0 1.06l-3 3a.75.75 0 1 1-1.06-1.06l1.72-1.72H9a.75.75 0 0 1 0-1.5h10.94l-1.72-1.72a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
    </svg>
);

export const ClockIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
    </svg>
);

export const ChatBubbleIcon = ({ className = 'w-6 h-6' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M4.804 21.644A6.707 6.707 0 0 0 6 21.75a6.75 6.75 0 0 0 6.75-6.75v-2.5a.75.75 0 0 1 1.5 0v2.5a8.25 8.25 0 0 1-8.25 8.25c-1.255 0-2.455-.285-3.57-.804a.75.75 0 0 1 .374-1.366ZM12 2.25a6.75 6.75 0 0 0-6.75 6.75v2.5a.75.75 0 0 1-1.5 0v-2.5A8.25 8.25 0 0 1 12 1.5a8.25 8.25 0 0 1 8.25 8.25v8.69a.75.75 0 0 1-1.5 0V9A6.75 6.75 0 0 0 12 2.25Z" clipRule="evenodd" />
    </svg>
);

export const SearchIcon = ({ className = 'w-5 h-5' }: IconProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z" clipRule="evenodd" />
    </svg>
);
