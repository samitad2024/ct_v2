import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  AlertTriangle, 
  Users, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  User
} from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/components/providers/AuthProvider';
import { Briefcase } from 'lucide-react';

const adminItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
  { icon: MapIcon, label: 'Command Map', path: '/admin/map' },
  { icon: AlertTriangle, label: 'Incidents', path: '/admin/incidents' },
  { icon: Users, label: 'Manage Admins', path: '/admin/users' },
];

const techItems = [
  { icon: Briefcase, label: 'Field Operations', path: '/admin/tasks' },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { logout, user } = useAuth();

  const isTechnician = user?.role === 'technician';
  const navItems = isTechnician ? techItems : adminItems;

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 260 }}
      className="h-screen bg-slate-900 border-r border-slate-800 flex flex-col text-slate-400 relative group"
    >
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-500 rounded flex items-center justify-center shrink-0">
          <ShieldCheck className="text-white size-5" />
        </div>
        {!isCollapsed && (
          <span className="font-bold text-xl text-white tracking-tight">CitiScope</span>
        )}
      </div>

      <nav className="flex-1 mt-6 px-3 space-y-1">
        {!isCollapsed && <div className="text-[10px] uppercase tracking-wider text-slate-600 font-bold mb-2 ml-3">Operations</div>}
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg transition-all",
              isActive 
                ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                : "hover:bg-slate-800 hover:text-white"
            )}
          >
           <item.icon className={cn("size-4 shrink-0")} />
           {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-4">
        {!isCollapsed && (
          <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-800/50 border border-slate-700">
             <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-400 border border-slate-600 shrink-0">
               <User className="size-4" />
             </div>
             <div className="overflow-hidden">
               <p className="text-xs font-bold text-white truncate">{user?.full_name}</p>
               <p className="text-[10px] text-slate-500 truncate">{user?.role.replace('_', ' ')}</p>
             </div>
          </div>
        )}
        
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-white transition-colors"
        >
          <LogOut className="size-4 shrink-0" />
          {!isCollapsed && <span className="text-xs font-medium">Log out</span>}
        </button>
      </div>

      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-slate-800 border border-slate-700 rounded-full flex items-center justify-center text-slate-400 hover:text-white z-50 hover:scale-110 transition-transform"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </motion.aside>
  );
}
