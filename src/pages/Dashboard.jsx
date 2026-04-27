import React from 'react';
import { useData } from '../hooks/useData';
import StatCard from '../components/StatCard';
import ChargesBarChart from '../components/charts/ChargesBarChart';
import HoursDonutChart from '../components/charts/HoursDonutChart';
import TopEmployeesChart from '../components/charts/TopEmployeesChart';
import ProjectBadge from '../components/ProjectBadge';
import { formatCurrency, formatHours, formatDate } from '../utils/dataHelpers';
import { 
  FolderKanban, 
  Users, 
  ClipboardList, 
  DollarSign, 
  Clock, 
  UserCheck 
} from 'lucide-react';

const Dashboard = () => {
  const { 
    stats, 
    chargesPerProject, 
    hoursPerProject, 
    topEarners, 
    assignments 
  } = useData();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold text-primary">Overview</h1>
        <p className="text-muted text-sm mt-1">Summary of ConstructCo project activity and financials.</p>
      </header>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard label="Total Projects" value={stats.totalProjects} icon={FolderKanban} />
        <StatCard label="Total Employees" value={stats.totalEmployees} icon={Users} />
        <StatCard label="Total Assignments" value={stats.totalAssignments} icon={ClipboardList} />
        <StatCard label="Total Charges" value={formatCurrency(stats.totalCharge)} icon={DollarSign} />
        <StatCard label="Total Hours" value={formatHours(stats.totalHours)} icon={Clock} />
        <StatCard label="Active Employees" value={stats.activeEmployees} icon={UserCheck} />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <ChargesBarChart data={chargesPerProject} />
        </div>
        <div className="lg:col-span-1">
          <HoursDonutChart data={hoursPerProject} />
        </div>
        <div className="lg:col-span-1">
          <TopEmployeesChart data={topEarners} />
        </div>
      </div>

      {/* Recent Assignments Table */}
      <section className="bg-white border border-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-border flex justify-between items-center">
          <h3 className="text-[14px] font-semibold text-primary uppercase tracking-wider">All Assignments</h3>
          <span className="text-xs text-faint font-mono">{assignments.length} records</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-bg/50 border-b border-border">
                <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider">Assign #</th>
                <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider">Project</th>
                <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider">Employee</th>
                <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider">Job Title</th>
                <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider text-right">Hours</th>
                <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider text-right">Rate/Hr</th>
                <th className="px-6 py-4 font-semibold text-muted text-[11px] uppercase tracking-wider text-right">Total Charge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {assignments.map((a) => (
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
          </table>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
