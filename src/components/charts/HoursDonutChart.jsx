import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'; 
 import { getProjectColor } from '../../utils/projectColors'; 
 
 const CustomTooltip = ({ active, payload }) => { 
   if (active && payload && payload.length) { 
     const d = payload[0]; 
     const total = payload[0].payload.total; 
     const pct = ((d.value / total) * 100).toFixed(1); 
     return ( 
       <div style={{ 
         background: '#fff', 
         border: '1px solid rgba(0,0,0,0.09)', 
         borderRadius: 10, 
         padding: '10px 14px', 
         fontSize: 13, 
         boxShadow: '0 2px 8px rgba(0,0,0,0.06)' 
       }}> 
         <p style={{ fontWeight: 600, marginBottom: 4, color: '#1a1a18' }}>{d.name}</p> 
         <p style={{ color: d.payload.color, fontFamily: 'DM Mono, monospace' }}> 
           {d.value.toFixed(1)} hrs · {pct}% 
         </p> 
       </div> 
     ); 
   } 
   return null; 
 }; 
 
 export default function HoursDonutChart({ data }) { 
   const total = parseFloat(data.reduce((s, d) => s + d.value, 0).toFixed(1)); 
 
   const chartData = data.map(d => ({ 
     name: d.name, 
     value: parseFloat(d.value.toFixed(1)), 
     color: d.fill, 
     total, 
   })); 
 
   return ( 
     <div className="bg-surface border border-border rounded-2xl p-6 shadow-soft h-[420px] flex flex-col">
       <h3 className="text-[12px] font-bold text-secondary uppercase tracking-[0.1em] mb-6">Hours Distribution</h3>
       <div style={{ width: '100%', flex: 1, minHeight: 0 }}> 
         {/* Chart with HTML overlay for center text */} 
         <div style={{ position: 'relative', width: '100%', height: 220 }}> 
           <ResponsiveContainer width="100%" height="100%"> 
             <PieChart> 
               <Pie 
                 data={chartData} 
                 cx="50%" 
                 cy="50%" 
                 innerRadius="52%" 
                 outerRadius="78%" 
                 dataKey="value" 
                 stroke="#fff" 
                 strokeWidth={3} 
                 paddingAngle={2} 
               > 
                 {chartData.map((entry, i) => ( 
                   <Cell key={i} fill={entry.color} /> 
                 ))} 
               </Pie> 
               <Tooltip content={<CustomTooltip />} /> 
             </PieChart> 
           </ResponsiveContainer> 
   
           {/* Center label — plain HTML div, zero SVG involved */} 
           <div style={{ 
             position: 'absolute', 
             top: '50%', 
             left: '50%', 
             transform: 'translate(-50%, -50%)', 
             textAlign: 'center', 
             pointerEvents: 'none', 
             lineHeight: 1.2, 
           }}> 
             <div style={{ 
               fontSize: 10, 
               fontWeight: 600, 
               color: '#9b9b96', 
               letterSpacing: '0.09em', 
               textTransform: 'uppercase', 
               marginBottom: 4, 
             }}> 
               TOTAL 
             </div> 
             <div style={{ 
               fontSize: 26, 
               fontWeight: 700, 
               color: '#1a1a18', 
               fontFamily: 'DM Mono, monospace', 
             }}> 
               {total} 
             </div> 
             <div style={{ fontSize: 11, color: '#9b9b96', marginTop: 2 }}>hrs</div> 
           </div> 
         </div> 
   
         {/* Legend */} 
         <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16, padding: '0 4px' }}> 
           {chartData.map((entry, i) => { 
             const pct = ((entry.value / total) * 100).toFixed(1); 
             return ( 
               <div key={i} style={{ 
                 display: 'flex', alignItems: 'center', 
                 justifyContent: 'space-between', fontSize: 13 
               }}> 
                 <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}> 
                   <span style={{ 
                     width: 9, height: 9, borderRadius: '50%', 
                     background: entry.color, display: 'inline-block', flexShrink: 0 
                   }} /> 
                   <span style={{ color: '#1a1a18', fontSize: '11px', fontWeight: 500 }}>{entry.name}</span> 
                 </div> 
                 <div style={{ display: 'flex', gap: 14 }}> 
                   <span style={{ fontFamily: 'DM Mono, monospace', color: '#6b6b67', fontSize: '11px' }}> 
                     {entry.value.toFixed(1)}h 
                   </span> 
                   <span style={{ fontFamily: 'DM Mono, monospace', color: '#9b9b96', minWidth: 38, textAlign: 'right', fontSize: '11px' }}> 
                     {pct}% 
                   </span> 
                 </div> 
               </div> 
             ); 
           })} 
         </div> 
       </div>
     </div> 
   ); 
 } 
