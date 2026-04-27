import db from '../data/db.json';
import * as helpers from '../utils/dataHelpers.js';

export function useData() {
  // Ensure we have data before destructuring
  const employees = db?.employees || [];
  const jobs = db?.jobs || [];
  const projects = db?.projects || [];
  const assignments = db?.assignments || [];

  // Enhance assignments with joined data
  const enrichedAssignments = assignments.map(a => {
    const project = projects.find(p => p.proj_num === a.proj_num);
    const employee = employees.find(e => e.emp_num === a.emp_num);
    const job = jobs.find(j => j.job_code === employee?.job_code);
    
    return {
      ...a,
      proj_name: project?.proj_name || 'Unknown',
      emp_name: employee ? `${employee.emp_fname} ${employee.emp_lname}` : 'Unknown',
      job_description: job?.job_description || '—'
    };
  }).sort((a, b) => {
    const dateComp = new Date(a.assign_date) - new Date(b.assign_date);
    return dateComp !== 0 ? dateComp : a.assign_num - b.assign_num;
  });

  return {
    employees,
    jobs,
    projects,
    assignments: enrichedAssignments,
    // computed stats
    stats: helpers.computeStats(employees, jobs, projects, assignments),
    chargesPerProject: helpers.chargesPerProject(projects, assignments),
    hoursPerProject: helpers.hoursPerProject(projects, assignments),
    assignmentsPerEmployee: helpers.assignmentsPerEmployee(employees, jobs, assignments),
    jobDistribution: helpers.jobDistribution(employees, jobs, assignments),
    topEarners: helpers.topEarningEmployees(employees, jobs, assignments),
    getProjectEmployees: (projNum) => helpers.employeesPerProject(projNum, employees, jobs, assignments),
    getEmployeeAssignments: (empNum) => enrichedAssignments.filter(a => a.emp_num === empNum),
    getProjectStats: (projNum) => {
      const proj = projects.find(p => p.proj_num === projNum);
      const mgr = employees.find(e => e.emp_num === proj?.emp_num);
      const mgrJob = jobs.find(j => j.job_code === mgr?.job_code);
      const projAssignments = assignments.filter(a => a.proj_num === projNum);
      const totalCharge = projAssignments.reduce((sum, a) => sum + a.assign_charge, 0);
      const totalHours = projAssignments.reduce((sum, a) => sum + a.assign_hours, 0);

      return {
        ...proj,
        managerName: mgr ? `${mgr.emp_fname} ${mgr.emp_lname}` : '—',
        managerJob: mgrJob?.job_description || '—',
        totalCharge,
        totalHours,
        assignCount: projAssignments.length,
        avgRate: totalHours > 0 ? totalCharge / totalHours : 0
      };
    }
  };
}
