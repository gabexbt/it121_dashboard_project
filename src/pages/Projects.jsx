import React, { useState, useEffect } from 'react';
import { useData } from '../hooks/useData';
import ProjectBadge from '../components/ProjectBadge';
import StatCard from '../components/StatCard';
import ProjectBreakdownChart from '../components/charts/ProjectBreakdownChart';
import { formatCurrency, formatHours, getProjectColor } from '../utils/dataHelpers';
import { 
  ClipboardList, 
  Clock, 
  DollarSign, 
  TrendingUp,
  User 
} from 'lucide-react';

const Projects = () => {
  const { projects, getProjectStats, getProjectEmployees } = useData();
  const [selectedProjNum, setSelectedProjNum] = useState(15); // Default to Evergreen

  const projectStats = getProjectStats(selectedProjNum);
  const projectEmployees = getProjectEmployees(selectedProjNum);
  const accentColorKey = getProjectColor(selectedProjNum);
  const accentColorHex = {
    evergreen: '#1D9E75',
    amberwave: '#378ADD',
    rollingtide: '#D85A30',
    starflight: '#7F77DD'
  }[accentColorKey];

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-120px)]">
      {/* Left Panel - Project List */}
      <aside className="w-full lg:w-[320px] flex-shrink-0 space-y-4">
        <h2 className="text-[14px] font-semibold text-primary uppercase tracking-wider mb-6">Projects</h2>
        <div className="space-y-3">
          {projects.map((p) => {
            const stats = getProjectStats(p.proj_num);
            const isSelected = selectedProjNum === p.proj_num;
            
            return (
              <button
                key={p.proj_num}
                onClick={() => setSelectedProjNum(p.proj_num)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  isSelected 
                    ? 'bg-white border-primary ring-1 ring-primary shadow-sm' 
                    : 'bg-white border-border hover:border-faint'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <ProjectBadge projNum={p.proj_num} projName={p.proj_name} />
                  <span className="font-mono text-[10px] text-faint">#{p.proj_num}</span>
                </div>
                <h4 className="font-semibold text-primary mb-1">{p.proj_name}</h4>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-xs text-muted">
                    <User className="w-3 h-3" />
                    <span>{stats.managerName}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/50">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-faint uppercase tracking-widest">Assignments</span>
                      <span className="font-mono font-medium text-primary">{stats.assignCount}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] text-faint uppercase tracking-widest">Total Charge</span>
                      <span className="font-mono font-medium text-primary">{formatCurrency(stats.totalCharge)}</span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Panel - Project Details */}
      <main className="flex-1 space-y-6">
        <header className="bg-white border border-border rounded-xl p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-semibold text-primary">{projectStats.proj_name}</h1>
                <span className="font-mono text-sm text-faint">Project #{projectStats.proj_num}</span>
              </div>
              <p className="text-muted text-sm flex items-center gap-2">
                <span className="font-medium text-primary">{projectStats.managerName}</span>
                <span className="text-faint">•</span>
                <span>{projectStats.managerJob}</span>
              </p>
            </div>
            <div className={`px-4 py-2 rounded-lg bg-${accentColorKey}/10 border border-${accentColorKey}/20`}>
              <span className={`text-[11px] font-bold text-${accentColorKey} uppercase tracking-widest`}>Active Project</span>
            </div>
          </div>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard label="Assignments" value={projectStats.assignCount} icon={ClipboardList} />
          <StatCard label="Total Hours" value={formatHours(projectStats.totalHours)} icon={Clock} />
          <StatCard label="Total Charge" value={formatCurrency(projectStats.totalCharge)} icon={DollarSign} />
          <StatCard label="Avg Hourly Rate" value={formatCurrency(projectStats.avgRate)} icon={TrendingUp} />
        </div>

        {/* Chart */}
        <ProjectBreakdownChart data={projectEmployees} projNum={selectedProjNum} />

        {/* Employee Table */}
        <section className="bg-white border border-border rounded-xl overflow-hidden">
          <div className="p-5 border-b border-border">
            <h3 className="text-[14px] font-semibold text-primary uppercase tracking-wider">Assigned Employees</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-bg/50 border-b border-border">
                  <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider">Employee Name</th>
                  <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider">Job Title</th>
                  <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider text-right">Assignments</th>
                  <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider text-right">Total Hours</th>
                  <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider text-right">Total Charge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {projectEmployees.map((e) => (
                  <tr key={e.emp_num} className="hover:bg-bg/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-primary">{e.fullName}</td>
                    <td className="px-6 py-4 text-muted">{e.job_description}</td>
                    <td className="px-6 py-4 text-right font-mono">{e.assign_count}</td>
                    <td className="px-6 py-4 text-right font-mono">{formatHours(e.total_hours)}</td>
                    <td className="px-6 py-4 text-right font-mono font-semibold text-primary">{formatCurrency(e.total_charge)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Projects;
