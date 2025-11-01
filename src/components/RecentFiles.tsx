import React from 'react';

interface RecentFilesProps {
  className?: string;
}

export const RecentFiles: React.FC<RecentFilesProps> = ({ className = '' }) => {
  const handleFileClick = (fileName: string) => {
    console.log(`File clicked: ${fileName}`);
  };

  return (
    <section className={`${className}`}>
      <div className="w-full text-xl text-black font-medium whitespace-nowrap mt-[27px] max-md:max-w-full">
        <div className="flex w-full items-center gap-2.5 py-[5px] max-md:max-w-full">
          <div className="self-stretch flex min-w-60 w-[640px] items-center gap-[5px] my-auto">
            <h2 className="self-stretch my-auto">Recent</h2>
          </div>
        </div>
      </div>
      <div 
        className="bg-white flex min-h-[182px] w-[248px] max-w-full flex-col overflow-hidden items-stretch pt-2.5 pb-[19px] px-2.5 rounded-[10px] cursor-pointer hover:shadow-lg transition-shadow"
        onClick={() => handleFileClick('Rating UI design.svg')}
      >
        <div className="flex items-center gap-[5px] text-base text-black font-normal">
          <img
            src="https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/b6d8a67e86e0ae50e1a2f5dc222cccf6e3215941?placeholderIfAbsent=true"
            alt="File icon"
            className="aspect-[1] object-contain w-5 self-stretch shrink-0 my-auto"
          />
          <span className="self-stretch my-auto">Rating UI design.svg</span>
        </div>
        <div className="bg-[#ECECEC] flex h-[118px] w-full gap-2.5 overflow-hidden justify-center mt-[15px] rounded-[10px]">
          <img
            src="https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/5c5cfb1a02e59fc0190683b0fe10f2b7598cd6a9?placeholderIfAbsent=true"
            alt="File preview"
            className="aspect-[1.93] object-contain w-full flex-1 shrink basis-[0%]"
          />
        </div>
      </div>
    </section>
  );
};
