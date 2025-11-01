import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface HeaderProps {
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      toast({
        title: "Searching files...",
        description: `Looking for "${searchQuery}"`,
      });
      console.log('Search query:', searchQuery);
    }
  };

  return (
    <header className={`w-full mt-[21px] max-md:max-w-full max-md:mt-[29px] ${className}`}>
      <div className="flex items-stretch max-md:mr-[5px] max-md:pr-5">
        <div className="z-10 flex mr-[-450px] w-full items-center gap-[40px_100px] whitespace-nowrap justify-between flex-wrap grow shrink basis-auto p-2.5 max-md:max-w-full">
          <div className="self-stretch flex min-w-60 items-center gap-[5px] text-xl text-black font-semibold flex-wrap w-[640px] my-auto max-md:max-w-full">
            <img
              src="https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/4cc12cb9b8bdb515d67527e17b9fe611be03e9f5?placeholderIfAbsent=true"
              alt="Stormet logo"
              className="aspect-[1.04] object-contain w-[23px] self-stretch shrink-0 my-auto"
            />
            <h1 className="self-stretch my-auto">Stormet</h1>
          </div>
          <div className="self-stretch flex items-center gap-1.5 font-medium my-auto">
            <div className="self-stretch flex flex-col text-[13px] text-white leading-none justify-center w-[34px] my-auto px-[9px] py-2.5">
              <span>US</span>
            </div>
            <span className="text-[#2E2E2E] text-sm self-stretch my-auto">User</span>
            <img
              src="https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/db9d93afc4879254dda140a27c3360165abaa136?placeholderIfAbsent=true"
              alt="User avatar"
              className="aspect-[1] object-contain w-[30px] self-stretch shrink-0 my-auto cursor-pointer"
            />
          </div>
        </div>
        <div className="text-sm text-[#757575] font-normal leading-none grow-0 shrink-0 basis-0 w-fit mt-1">
          <form onSubmit={handleSearchSubmit} className="w-full">
            <div className="items-center border flex w-full gap-2.5 bg-white px-4 py-3 rounded-[5px] border-solid border-[#BDBDBD] focus-within:border-[#37A0EA] transition-colors">
              <div className="self-stretch flex min-w-60 w-full items-center gap-2.5 flex-1 shrink basis-[0%] my-auto">
                <button type="submit" className="hover:opacity-70 transition-opacity">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/7c7ec4ae4e219388b37aee2b29ee5787252d875a?placeholderIfAbsent=true"
                    alt="Search icon"
                    className="aspect-[1] object-contain w-4 self-stretch shrink-0 my-auto cursor-pointer"
                  />
                </button>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search here..."
                  className="text-[#757575] self-stretch flex-1 shrink basis-[0%] my-auto bg-transparent border-none outline-none placeholder:text-[#BDBDBD]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </header>
  );
};
