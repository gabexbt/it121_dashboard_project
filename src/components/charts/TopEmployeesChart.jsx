import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
} from 'recharts';
import CustomTooltip from './CustomTooltip';
import { formatCurrency } from '../../utils/dataHelpers';

const TopEmployeesChart = ({ data }) => {
  return (
    <div className="bg-surface border border-border rounded-2xl p-6 h-[420px] flex flex-col shadow-soft">
      <h3 className="text-[12px] font-bold text-secondary uppercase tracking-[0.1em] mb-8">Top Earners</h3>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={data} 
            layout="vertical" 
            margin={{ top: 0, right: 30, left: 40, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
            <XAxis 
              type="number"
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 10, fontWeight: 500 }}
              tickFormatter={(val) => `$${val}`}
            />
            <YAxis 
              dataKey="fullName" 
              type="category"
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#0f172a', fontSize: 10, fontWeight: 600 }}
              width={100}
            />
            <Tooltip 
              content={<CustomTooltip valueFormatter={formatCurrency} />} 
              cursor={{ fill: '#f1f5f9' }}
            />
            <Bar 
              dataKey="total_charge" 
              name="Total Charge" 
              fill="#10b981" 
              radius={[0, 4, 4, 0]} 
              barSize={20}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TopEmployeesChart;
