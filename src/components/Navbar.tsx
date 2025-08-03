import { SunIcon, MoonIcon, BellIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar({ user, onLogout, dark, toggleDark, locale, setLocale, notifications }) {
  return (
    <nav className="bg-white dark:bg-gray-900 shadow flex items-center px-6 py-3 justify-between">
      <div className="flex items-center gap-3">
        <img src="/logo.svg" alt="raxnet" className="h-8" />
        <span className="font-bold text-xl text-blue-600 dark:text-blue-400">raxnet</span>
      </div>
      <div className="flex items-center gap-6">
        <button onClick={toggleDark} className="focus:outline-none">
          {dark ? <SunIcon className="w-6 h-6 text-yellow-400" /> : <MoonIcon className="w-6 h-6 text-gray-700" />}
        </button>
        <div className="relative">
          <BellIcon className="w-7 h-7 text-gray-600 dark:text-gray-300" />
          {notifications.length > 0 && (
            <span className="absolute -top-1 -right-2 bg-red-500 text-white rounded-full text-xs px-2">{notifications.length}</span>
          )}
        </div>
        <LanguageSwitcher locale={locale} setLocale={setLocale} />
        <div className="flex items-center gap-2">
          <UserCircleIcon className="w-7 h-7 text-gray-600 dark:text-gray-300" />
          <span className="font-medium">{user.username}</span>
          <button className="btn ml-2" onClick={onLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}