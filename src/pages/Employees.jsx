import React, { useState, useMemo } from 'react';
import { useData } from '../hooks/useData';
import ProjectBadge from '../components/ProjectBadge';
import { formatCurrency, formatHours, formatDate } from '../utils/dataHelpers';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';

const Employees = () => {
  const { assignmentsPerEmployee, getEmployeeAssignments, projects } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedEmp, setExpandedEmp] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'emp_num', direction: 'asc' });

  const filteredEmployees = useMemo(() => {
    let items = assignmentsPerEmployee.filter(e => 
      e.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.job_description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortConfig.key) {
      items.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return items;
  }, [assignmentsPerEmployee, searchTerm, sortConfig]);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const toggleExpand = (empNum) => {
    setExpandedEmp(expandedEmp === empNum ? null : empNum);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-primary">Employees</h1>
          <p className="text-muted text-sm mt-1">Full roster and assignment history for all staff.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-faint" />
          <input
            type="text"
            placeholder="Search by name or job title..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      <section className="bg-white border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-bg/50 border-b border-border">
                {[
                  { label: 'Emp #', key: 'emp_num' },
                  { label: 'Full Name', key: 'fullName' },
                  { label: 'Job Title', key: 'job_description' },
                  { label: 'Hourly Rate', key: 'job_chg_hour' },
                  { label: 'Hire Date', key: 'emp_hiredate' },
                  { label: 'Projects Assigned', key: null },
                  { label: 'Total Hours', key: 'total_hours' },
                  { label: 'Total Charge', key: 'total_charge' },
                ].map((col) => (
                  <th 
                    key={col.label} 
                    className={`px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider ${col.key ? 'cursor-pointer hover:text-primary' : ''}`}
                    onClick={() => col.key && handleSort(col.key)}
                  >
                    <div className={`flex items-center gap-1 ${['Hourly Rate', 'Total Hours', 'Total Charge'].includes(col.label) ? 'justify-end' : ''}`}>
                      {col.label}
                      {sortConfig.key === col.key && (
                        <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                      )}
                    </div>
                  </th>
                ))}
                <th className="px-6 py-4 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredEmployees.map((e) => {
                const isExpanded = expandedEmp === e.emp_num;
                const empAssignments = getEmployeeAssignments(e.emp_num);

                return (
                  <React.Fragment key={e.emp_num}>
                    <tr 
                      className={`hover:bg-bg/30 transition-colors cursor-pointer ${isExpanded ? 'bg-bg/20' : ''}`}
                      onClick={() => toggleExpand(e.emp_num)}
                    >
                      <td className="px-6 py-4 font-mono text-xs text-primary">{e.emp_num}</td>
                      <td className="px-6 py-4 font-medium text-primary">{e.fullName}</td>
                      <td className="px-6 py-4 text-muted">{e.job_description}</td>
                      <td className="px-6 py-4 text-right font-mono text-muted">{formatCurrency(e.job_chg_hour)}</td>
                      <td className="px-6 py-4 text-muted">{formatDate(e.emp_hiredate)}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1.5">
                          {e.assignedProjects.length > 0 ? (
                            e.assignedProjects.map(pNum => {
                              const p = projects.find(proj => proj.proj_num === pNum);
                              return <ProjectBadge key={pNum} projNum={pNum} projName={p?.proj_name} />;
                            })
                          ) : (
                            <span className="text-faint">—</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right font-mono">
                        {e.total_hours > 0 ? formatHours(e.total_hours) : '—'}
                      </td>
                      <td className="px-6 py-4 text-right font-mono font-semibold text-primary">
                        {e.total_charge > 0 ? formatCurrency(e.total_charge) : '—'}
                      </td>
                      <td className="px-6 py-4">
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-faint" /> : <ChevronDown className="w-4 h-4 text-faint" />}
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr className="bg-bg/10">
                        <td colSpan="9" className="px-8 py-6">
                          <div className="bg-white border border-border rounded-lg overflow-hidden">
                            <div className="px-4 py-3 bg-bg/50 border-b border-border">
                              <h5 className="text-[11px] font-bold text-muted uppercase tracking-widest">Assignment History</h5>
                            </div>
                            {empAssignments.length > 0 ? (
                              <table className="w-full text-xs text-left">
                                <thead>
                                  <tr className="border-b border-border bg-bg/20">
                                    <th className="px-4 py-2 font-semibold text-muted uppercase tracking-wider">Date</th>
                                    <th className="px-4 py-2 font-semibold text-muted uppercase tracking-wider">Project</th>
                                    <th className="px-4 py-2 font-semibold text-muted uppercase tracking-wider text-right">Hours</th>
                                    <th className="px-4 py-2 font-semibold text-muted uppercase tracking-wider text-right">Charge</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                  {empAssignments.map(a => (
                                    <tr key={a.assign_num}>
                                      <td className="px-4 py-2 text-muted">{formatDate(a.assign_date)}</td>
                                      <td className="px-4 py-2"><ProjectBadge projNum={a.proj_num} projName={a.proj_name} /></td>
                                      <td className="px-4 py-2 text-right font-mono">{a.assign_hours.toFixed(1)}</td>
                                      <td className="px-4 py-2 text-right font-mono font-medium">{formatCurrency(a.assign_charge)}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            ) : (
                              <div className="p-4 text-center text-muted italic">No active assignments found.</div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Employees;
