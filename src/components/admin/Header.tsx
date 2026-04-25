import { Bell, Search, User } from 'lucide-react';
import { useAuth } from '../providers/AuthProvider';

export function Header() {
  const { user } = useAuth();

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/30 px-8 flex items-center justify-between sticky top-0 z-40 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center text-xs text-slate-400 font-medium">
          <span>Jurisdiction:</span>
          <span className="ml-2 px-2 py-0.5 bg-slate-800 rounded border border-slate-700 text-slate-200">Ethiopia / Federal</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="Search reports..." 
            className="w-64 bg-slate-950 border border-slate-700 rounded-md py-1.5 px-3 text-xs text-slate-300 focus:ring-1 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-600"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 size-3 text-slate-500" />
        </div>
        
        <div className="h-8 w-px bg-slate-800"></div>

        <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
          <Bell className="size-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-900"></span>
        </button>
      </div>
    </header>
  );
}
