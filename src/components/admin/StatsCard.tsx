import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  delay?: number;
}

export function StatsCard({ title, value, icon, trend, className, delay = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={cn(
        "bg-slate-900 p-5 rounded-xl border border-slate-800 transition-all group",
        className
      )}
    >
      <div className="flex justify-between items-start">
        <div className="space-y-4 flex-1 min-w-0">
          <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1 line-clamp-1">{title}</div>
          <div className="flex items-baseline gap-2 overflow-hidden">
            <h3 className="text-2xl font-bold text-white truncate">{value}</h3>
            {trend && (
              <span className={cn(
                "text-[10px] font-bold shrink-0",
                trend.isPositive ? "text-emerald-400" : "text-rose-400"
              )}>
                {trend.isPositive ? '↑' : '↓'} {trend.value}%
              </span>
            )}
          </div>
        </div>
        <div className="w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-slate-700">
          {icon}
        </div>
      </div>
    </motion.div>
  );
}
