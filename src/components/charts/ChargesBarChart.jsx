import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import CustomTooltip from './CustomTooltip';
import { formatCurrency } from '../../utils/dataHelpers';

const ChargesBarChart = ({ data }) => {
  return (
    <div className="bg-surface border border-border rounded-2xl p-6 h-[420px] flex flex-col shadow-soft">
      <h3 className="text-[12px] font-bold text-secondary uppercase tracking-[0.1em] mb-8">Total Charges per Project</h3>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="proj_name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 10, fontWeight: 500 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 10, fontWeight: 500 }}
              tickFormatter={(val) => `$${val}`}
            />
            <Tooltip 
              content={<CustomTooltip valueFormatter={formatCurrency} />} 
              cursor={{ fill: '#f1f5f9' }}
            />
            <Bar dataKey="total_charge" name="Total Charge" radius={[4, 4, 0, 0]} barSize={45}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChargesBarChart;
