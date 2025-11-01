import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { FileTable } from '@/components/FileTable';
import { useNavigate } from 'react-router-dom';

const Dokumen = () => {
  const navigate = useNavigate();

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

            {/* Back Button */}
            <div className="pl-[23px] max-md:pl-5 mt-6">
              <button 
                onClick={() => navigate('/')}
                className="text-[#37A0EA] hover:text-[#2A8FD7] flex items-center gap-2 text-sm font-medium transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Storage
              </button>
            </div>

            {/* Page Title */}
            <div className="pl-[23px] max-md:pl-5 mt-6">
              <h1 className="text-2xl text-black font-semibold">Document Files</h1>
              <p className="text-sm text-gray-600 mt-2">Browse and manage your documents</p>
            </div>

            {/* File Table */}
            <FileTable className="pl-[23px] max-md:pl-5 mt-6" />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dokumen;
