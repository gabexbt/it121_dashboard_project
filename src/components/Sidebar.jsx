import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  Users, 
  ClipboardList, 
  Home 
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Projects', icon: FolderKanban, path: '/projects' },
    { name: 'Employees', icon: Users, path: '/employees' },
    { name: 'Assignments', icon: ClipboardList, path: '/assignments' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-[240px] bg-white border-r border-border flex flex-col z-20 transition-all lg:w-[240px] w-[80px]">
      <div className="p-8 flex items-center gap-3">
        <div className="bg-accent p-2.5 rounded-xl shadow-soft">
          <Home className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-xl tracking-tight text-primary lg:block hidden">ConstructCo</span>
      </div>

      <nav className="flex-1 px-4 mt-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-accent/10 text-accent font-semibold' 
                    : 'text-secondary hover:bg-bg hover:text-primary'}
                `}
              >
                {({ isActive }) => (
                  <>
                    <item.icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-accent' : 'text-secondary group-hover:text-primary'}`} />
                    <span className="text-[14px] lg:block hidden">{item.name}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div style={{ 
        marginTop: 'auto', 
        padding: '16px', 
        borderTop: '1px solid rgba(0,0,0,0.07)' 
      }}> 
        <div style={{ 
          background: '#f7f7f5', 
          borderRadius: 8, 
          padding: '8px 12px', 
          fontSize: 12, 
          color: '#6b6b67', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: 12 
        }}> 
          <span style={{ fontWeight: 600, color: '#1a1a18' }}>Database</span> 
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 11 }}>Ch06_ConstructCo</span> 
        </div> 
        <p style={{ fontSize: 11, color: '#9b9b96', lineHeight: 1.6, margin: 0 }}> 
          A project by<br /> 
          <span style={{ color: '#6b6b67', fontWeight: 500 }}>Roj Gabriel P. Atanque</span> 
        </p> 
      </div> 
    </aside>
  );
};

export default Sidebar;
