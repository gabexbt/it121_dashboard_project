/**
 * Pure helper functions for joining and aggregating Ch06_ConstructCo data.
 */

export const formatCurrency = (val) => {
  const num = typeof val === 'number' ? val : 0;
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);
};

export const formatHours = (val) => {
  const num = typeof val === 'number' ? val : 0;
  return `${num.toFixed(1)} hrs`;
};

export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: '2-digit', 
    year: 'numeric' 
  });
};

export const getProjectColor = (projNum) => {
  const colors = {
    15: '#10b981', // Evergreen
    18: '#3b82f6', // Amber Wave
    22: '#f43f5e', // Rolling Tide
    25: '#8b5cf6'  // Starflight
  };
  return colors[projNum] || '#94a3b8';
};

export const computeStats = (employees, jobs, projects, assignments) => {
  const totalCharge = assignments.reduce((sum, a) => sum + a.assign_charge, 0);
  const totalHours = assignments.reduce((sum, a) => sum + a.assign_hours, 0);
  const assignedEmployees = new Set(assignments.map(a => a.emp_num));

  return {
    totalProjects: projects.length,
    totalEmployees: employees.length,
    totalAssignments: assignments.length,
    totalCharge,
    totalHours,
    activeEmployees: assignedEmployees.size
  };
};

export const chargesPerProject = (projects, assignments) => {
  return projects.map(p => {
    const total_charge = assignments
      .filter(a => a.proj_num === p.proj_num)
      .reduce((sum, a) => sum + a.assign_charge, 0);
    return {
      proj_num: p.proj_num,
      proj_name: p.proj_name,
      total_charge,
      fill: getProjectColor(p.proj_num)
    };
  });
};

export const hoursPerProject = (projects, assignments) => {
  return projects.map(p => {
    const total_hours = assignments
      .filter(a => a.proj_num === p.proj_num)
      .reduce((sum, a) => sum + a.assign_hours, 0);
    return {
      name: p.proj_name,
      value: total_hours,
      fill: getProjectColor(p.proj_num)
    };
  });
};

export const assignmentsPerEmployee = (employees, jobs, assignments) => {
  return employees.map(e => {
    const empAssignments = assignments.filter(a => a.emp_num === e.emp_num);
    const job = jobs.find(j => j.job_code === e.job_code);
    const total_hours = empAssignments.reduce((sum, a) => sum + a.assign_hours, 0);
    const total_charge = empAssignments.reduce((sum, a) => sum + a.assign_charge, 0);
    const assignedProjects = [...new Set(empAssignments.map(a => a.proj_num))];

    return {
      ...e,
      fullName: `${e.emp_fname} ${e.emp_initial ? e.emp_initial + ' ' : ''}${e.emp_lname}`,
      job_description: job?.job_description || '—',
      job_chg_hour: job?.job_chg_hour || 0,
      total_hours,
      total_charge,
      assign_count: empAssignments.length,
      assignedProjects
    };
  });
};

export const jobDistribution = (employees, jobs, assignments) => {
  const assignedEmpNums = new Set(assignments.map(a => a.emp_num));
  const distribution = {};

  assignedEmpNums.forEach(empNum => {
    const emp = employees.find(e => e.emp_num === empNum);
    const job = jobs.find(j => j.job_code === emp?.job_code);
    const jobDesc = job?.job_description || 'Other';
    distribution[jobDesc] = (distribution[jobDesc] || 0) + 1;
  });

  return Object.entries(distribution).map(([name, value]) => ({ name, value }));
};

export const topEarningEmployees = (employees, jobs, assignments) => {
  const empData = assignmentsPerEmployee(employees, jobs, assignments);
  return empData
    .filter(e => e.assign_count > 0)
    .sort((a, b) => b.total_charge - a.total_charge)
    .slice(0, 5);
};

export const employeesPerProject = (projNum, employees, jobs, assignments) => {
  const projAssignments = assignments.filter(a => a.proj_num === projNum);
  const employeeSet = new Set(projAssignments.map(a => a.emp_num));
  return Array.from(employeeSet).map(empNum => {
    const emp = employees.find(e => e.emp_num === empNum);
    const job = jobs.find(j => j.job_code === emp?.job_code);
    const empAssignments = projAssignments.filter(a => a.emp_num === empNum);
    const totalHours = empAssignments.reduce((sum, a) => sum + a.assign_hours, 0);
    const totalCharge = empAssignments.reduce((sum, a) => sum + a.assign_charge, 0);

    return {
      emp_num: empNum,
      fullName: emp ? `${emp.emp_fname} ${emp.emp_lname}` : 'Unknown',
      job_description: job?.job_description || '—',
      assign_count: empAssignments.length,
      total_hours: totalHours,
      total_charge: totalCharge
    };
  });
};

export const getAvgHourlyRate = (projNum, assignments) => {
  const projAssignments = assignments.filter(a => a.proj_num === projNum);
  const totalCharge = projAssignments.reduce((sum, a) => sum + a.assign_charge, 0);
  const totalHours = projAssignments.reduce((sum, a) => sum + a.assign_hours, 0);
  return totalHours > 0 ? totalCharge / totalHours : 0;
};
