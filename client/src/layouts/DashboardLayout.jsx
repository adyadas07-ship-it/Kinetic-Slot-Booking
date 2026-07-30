import React from 'react';
import MainLayout from './MainLayout';
import Sidebar from '../components/Sidebar/Sidebar';

const DashboardLayout = ({ children }) => {
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row gap-8">
          <Sidebar />
          <div className="flex-1 space-y-6">{children}</div>
        </div>
      </div>
    </MainLayout>
  );
};

export default DashboardLayout;
