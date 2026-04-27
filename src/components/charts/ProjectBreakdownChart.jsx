import { 
  Bar, 
  BarChart, 
  CartesianGrid, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis 
} from 'recharts';
import { getProjectColor } from '../../utils/projectColors';

 // The component receives the active project's proj_num as a prop: 
 // <ProjectBreakdownChart data={employeeHours} projNum={selectedProject.proj_num} /> 
 
 export default function ProjectBreakdownChart({ data, projNum }) { 
   const barColor = getProjectColor(projNum); 
   
   // Map data to match chart requirements if needed
   const chartData = data.map(d => ({
     name: d.fullName.split(' ')[0], // Use first name for X axis
     hours: d.total_hours
   }));
 
   return ( 
     <div className="bg-white border border-border rounded-xl p-5 h-[300px] flex flex-col shadow-soft">
       <h3 className="text-[12px] font-bold text-secondary uppercase tracking-[0.1em] mb-6">Hours Per Employee</h3>
       <div className="flex-1 min-h-0">
         <ResponsiveContainer width="100%" height="100%"> 
           <BarChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}> 
             <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} /> 
             <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b6b67' }} axisLine={false} tickLine={false} /> 
             <YAxis tick={{ fontSize: 11, fill: '#9b9b96' }} axisLine={false} tickLine={false} /> 
             <Tooltip 
               contentStyle={{ 
                 background: '#fff', border: '1px solid rgba(0,0,0,0.09)', 
                 borderRadius: 10, fontSize: 13 
               }} 
               formatter={(v) => [`${v.toFixed(1)} hrs`, 'Hours']} 
             /> 
             <Bar dataKey="hours" fill={barColor} radius={[4, 4, 0, 0]} barSize={40} /> 
           </BarChart> 
         </ResponsiveContainer> 
       </div>
     </div>
   ); 
 } 
