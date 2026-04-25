import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Issue } from '@/src/types';
import { format } from 'date-fns';
import { cn } from '@/src/lib/utils';
import { Zap, Droplet, Fuel, Hammer } from 'lucide-react';
import ReactDOMServer from 'react-dom/server';

interface IssueMapProps {
  issues: Issue[];
  center?: [number, number];
  zoom?: number;
}

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'electricity': return <Zap size={16} className="text-yellow-500" />;
    case 'water': return <Droplet size={16} className="text-blue-500" />;
    case 'road': return <Hammer size={16} className="text-orange-500" />;
    default: return <Fuel size={16} className="text-slate-500" />;
  }
};

const createCustomIcon = (category: string) => {
  const html = ReactDOMServer.renderToString(
    <div className="flex items-center justify-center bg-white rounded-full p-2 border-2 border-blue-600 shadow-xl ring-4 ring-blue-600/10">
      {getCategoryIcon(category)}
    </div>
  );
  
  return L.divIcon({
    html,
    className: 'custom-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

export default function IssueMap({ issues, center = [9.03, 38.7578], zoom = 13 }: IssueMapProps) {
  return (
    <div className="h-full w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom={true}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {issues.map((issue) => (
          <Marker 
            key={issue.id} 
            position={[issue.latitude, issue.longitude]}
            icon={createCustomIcon(issue.category)}
          >
            <Popup className="custom-popup">
              <div className="p-2 space-y-3 min-w-[200px]">
                <div className="aspect-video w-full rounded-lg bg-slate-100 overflow-hidden">
                   <img src={issue.image_url} alt={issue.title} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 leading-tight">{issue.title}</h4>
                  <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-wider">{issue.issue_number || 'No ID'}</p>
                </div>
                <div className="flex items-center justify-between">
                   <span className={cn(
                     "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter",
                     issue.status === 'reported' ? "bg-rose-100 text-rose-600" :
                     issue.status === 'in_progress' ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600"
                   )}>
                     {issue.status}
                   </span>
                   <span className="text-[10px] font-medium text-slate-400">
                     {format(new Date(issue.reported_at), 'MMM d, p')}
                   </span>
                </div>
                <button 
                  onClick={() => window.location.href = `/admin/incidents?id=${issue.id}`}
                  className="w-full py-2 bg-slate-900 text-white text-[10px] font-bold rounded-lg hover:bg-slate-800 transition-colors"
                >
                  MANAGE INCIDENT
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
