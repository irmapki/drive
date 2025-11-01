import React, { useState } from 'react';

interface SidebarProps {
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ className = '' }) => {
  const [isStorageOpen, setIsStorageOpen] = useState(true);

  return (
    <aside className={`bg-[#2A8FD7] flex min-h-screen w-full flex-col ${className}`}>
      {/* Header */}
      <header className="bg-[#2A8FD7] flex min-h-[66px] w-full flex-col items-stretch text-xl text-white font-medium justify-center px-2.5 py-1.5">
        <div className="flex w-full items-center gap-2.5 p-2.5">
          <img
            src="https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/9261274de68187f13bc9ab559d1ddb880ee60ff4?placeholderIfAbsent=true"
            alt="Storage icon"
            className="aspect-[1] object-contain w-[34px] self-stretch shrink-0 my-auto rounded-md"
          />
          <h1 className="self-stretch my-auto">My Storage</h1>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-[#37A0EA] flex w-full flex-col items-stretch justify-between flex-1 p-5">
        <div className="w-full text-lg text-white font-medium whitespace-nowrap">
          <div 
            className="bg-[#60BBFB] flex w-full items-center gap-2.5 px-[5px] py-2.5 rounded-[5px] cursor-pointer hover:bg-[#4AABEB] transition-colors"
            onClick={() => setIsStorageOpen(!isStorageOpen)}
          >
            <img
              src="https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/f6e7f3a7efb83fce34cbead1fbde922b963e73e1?placeholderIfAbsent=true"
              alt="Storage icon"
              className="aspect-[2] object-contain w-[46px] self-stretch shrink-0 my-auto"
            />
            <span className="self-stretch my-auto flex-1">Storage</span>
            <svg 
              className={`w-4 h-4 transition-transform ${isStorageOpen ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          {isStorageOpen && (
            <div className="flex w-full items-center gap-2.5 mt-[5px] pl-7 pr-[5px] py-2.5 rounded-[5px] cursor-pointer hover:bg-[#4AABEB] transition-colors max-md:pl-5">
              <img
                src="https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/cc6fb43d03ddf4bb7b70a8bee5b52c4785502161?placeholderIfAbsent=true"
                alt="Favorite icon"
                className="aspect-[1] object-contain w-[23px] self-stretch shrink-0 my-auto"
              />
              <span className="self-stretch my-auto">Favorite</span>
            </div>
          )}
        </div>

        {/* Storage Usage */}
        <div className="self-center flex w-[188px] max-w-full flex-col items-stretch justify-center mt-[756px] max-md:mt-10">
          <div className="flex items-center gap-[5px] text-lg text-white font-medium justify-center">
            <img
              src="https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/79b17c491caff9785f20f97bf5db53c47005dbc5?placeholderIfAbsent=true"
              alt="Storage usage icon"
              className="aspect-[1] object-contain w-9 self-stretch shrink-0 my-auto"
            />
            <span className="self-stretch my-auto">My Storage</span>
          </div>
          <div className="bg-white flex min-h-[9px] w-full flex-col overflow-hidden justify-center mt-[5px] rounded-[13px]">
            <div className="bg-[#99D4FF] flex min-h-[9px] w-[66px] flex-1 rounded-[20px]" />
          </div>
          <p className="text-white text-[13px] font-normal mt-[5px]">
            You have used 5 GB out of 15 GB.
          </p>
        </div>
      </nav>
    </aside>
  );
};
