import React, { useState, useMemo } from 'react';
import { useData } from '../hooks/useData';
import ProjectBadge from '../components/ProjectBadge';
import { formatCurrency, formatDate } from '../utils/dataHelpers';
import { Filter, ArrowUpDown } from 'lucide-react';

const Assignments = () => {
  const { assignments, projects } = useData();
  const [projectFilter, setProjectFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'assign_date', direction: 'asc' });

  const filteredAssignments = useMemo(() => {
    let items = [...assignments];
    
    if (projectFilter !== 'All') {
      items = items.filter(a => a.proj_name === projectFilter);
    }

    if (sortConfig.key) {
      items.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return items;
  }, [assignments, projectFilter, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const totals = useMemo(() => {
    return filteredAssignments.reduce((acc, curr) => ({
      hours: acc.hours + curr.assign_hours,
      charge: acc.charge + curr.assign_charge
    }), { hours: 0, charge: 0 });
  }, [filteredAssignments]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-primary">Assignments Ledger</h1>
          <p className="text-muted text-sm mt-1">Complete historical record of all project labor assignments.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-faint" />
            <select
              className="pl-10 pr-8 py-2 bg-white border border-border rounded-lg text-sm appearance-none focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary transition-all cursor-pointer"
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
            >
              <option value="All">All Projects</option>
              {projects.map(p => (
                <option key={p.proj_num} value={p.proj_name}>{p.proj_name}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <section className="bg-white border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-bg/50 border-b border-border">
                {[
                  { label: 'Assign #', key: 'assign_num' },
                  { label: 'Date', key: 'assign_date' },
                  { label: 'Project', key: 'proj_name' },
                  { label: 'Employee', key: 'emp_name' },
                  { label: 'Job Title', key: 'job_description' },
                  { label: 'Hours', key: 'assign_hours', align: 'text-right' },
                  { label: 'Rate/Hr', key: 'assign_chg_hour', align: 'text-right' },
                  { label: 'Charge', key: 'assign_charge', align: 'text-right' },
                ].map((col) => (
                  <th 
                    key={col.label} 
                    className={`px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider cursor-pointer hover:text-primary transition-colors`}
                    onClick={() => handleSort(col.key)}
                  >
                    <div className={`flex items-center gap-1 ${col.align || ''}`}>
                      {col.label}
                      <ArrowUpDown className={`w-3 h-3 ${sortConfig.key === col.key ? 'text-primary' : 'text-faint'}`} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredAssignments.map((a) => (
                <tr key={a.assign_num} className="hover:bg-bg/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-primary">{a.assign_num}</td>
                  <td className="px-6 py-4 text-muted whitespace-nowrap">{formatDate(a.assign_date)}</td>
                  <td className="px-6 py-4">
                    <ProjectBadge projNum={a.proj_num} projName={a.proj_name} />
                  </td>
                  <td className="px-6 py-4 font-medium text-primary">{a.emp_name}</td>
                  <td className="px-6 py-4 text-muted">{a.job_description}</td>
                  <td className="px-6 py-4 text-right font-mono">{a.assign_hours.toFixed(1)}</td>
                  <td className="px-6 py-4 text-right font-mono text-muted">{formatCurrency(a.assign_chg_hour)}</td>
                  <td className="px-6 py-4 text-right font-mono font-semibold text-primary">{formatCurrency(a.assign_charge)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-bg/50 font-semibold border-t-2 border-border">
                <td colSpan="5" className="px-6 py-4 text-primary uppercase tracking-widest text-[11px]">Total Summary</td>
                <td className="px-6 py-4 text-right font-mono text-primary">{totals.hours.toFixed(1)} hrs</td>
                <td className="px-6 py-4"></td>
                <td className="px-6 py-4 text-right font-mono text-primary text-lg">{formatCurrency(totals.charge)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Assignments;
