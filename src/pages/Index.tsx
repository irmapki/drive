import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { CategoryButtons } from '@/components/CategoryButtons';
import { RecentFiles } from '@/components/RecentFiles';
import { FileTable } from '@/components/FileTable';

const Index = () => {
  return (
    <div className="bg-white overflow-hidden pr-[41px] max-md:pr-5 min-h-screen">
      <div className="gap-5 flex max-md:flex-col max-md:items-stretch">
        {/* Sidebar */}
        <div className="w-[19%] max-md:w-full max-md:ml-0">
          <div className="grow max-md:mt-2">
            <Sidebar />
          </div>
        </div>

        {/* Main Content */}
        <main className="w-[81%] ml-5 max-md:w-full max-md:ml-0">
          <div className="w-full max-md:max-w-full">
            {/* Header with Search */}
            <Header />

            {/* Category Buttons */}
            <CategoryButtons />

            {/* Recent Files Section */}
            <RecentFiles className="pl-[23px] max-md:pl-5" />

            {/* File Table */}
            <FileTable className="pl-[23px] max-md:pl-5" />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
