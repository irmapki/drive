import React from 'react';

interface FileItem {
  id: string;
  name: string;
  tag: string;
  created: string;
  owner: {
    name: string;
    initials: string;
    color: string;
  };
  lastModified: string;
  icon: string;
}

interface FileTableProps {
  className?: string;
}

export const FileTable: React.FC<FileTableProps> = ({ className = '' }) => {
  const files: FileItem[] = [
    {
      id: '1',
      name: 'Assets',
      tag: '#3dgltf',
      created: '14 Feb 2022',
      owner: {
        name: 'Shuichi Akai',
        initials: 'SA',
        color: '#DB4040'
      },
      lastModified: '2 days ago',
      icon: 'https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/19220f9d4888d4ef710c33777543f3a063830597?placeholderIfAbsent=true'
    }
  ];

  const handleFileAction = (fileId: string, action: string) => {
    console.log(`${action} action for file: ${fileId}`);
  };

  return (
    <section className={`${className}`}>
      <div className="w-full text-xl text-black font-medium mt-4 max-md:max-w-full">
        <h2 className="py-2">My Files</h2>
      </div>

      {/* Table Container */}
      <div className="w-full overflow-x-auto mt-4">
        <div className="min-w-[800px]">
          {/* Table Header */}
          <div className="bg-neutral-50 rounded-t-[5px] p-4">
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-4 items-center text-sm font-semibold text-[#272727]">
              <div>Asset Name</div>
              <div>Tag</div>
              <div>Created</div>
              <div>Owner</div>
              <div>Last Modified</div>
              <div className="w-8"></div>
            </div>
          </div>

          {/* Table Rows */}
          {files.map((file) => (
            <div 
              key={file.id} 
              className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-4 items-center p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"
            >
              {/* Asset Name */}
              <div className="flex items-center gap-3">
                <div className="bg-[#9EB0BD] flex items-center justify-center w-10 h-10 rounded-[5px] flex-shrink-0">
                  <img
                    src={file.icon}
                    alt="File icon"
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <span className="text-sm font-medium text-[#272727] cursor-pointer hover:text-blue-600 truncate">
                  {file.name}
                </span>
              </div>

              {/* Tag */}
              <div className="text-sm text-[#272727] truncate">
                {file.tag}
              </div>

              {/* Created */}
              <div className="text-sm text-[#272727] truncate">
                {file.created}
              </div>

              {/* Owner */}
              <div className="flex items-center gap-2">
                <div 
                  className="flex items-center justify-center w-5 h-5 rounded-full text-[8px] text-white font-medium shadow-sm flex-shrink-0"
                  style={{ backgroundColor: file.owner.color }}
                >
                  {file.owner.initials}
                </div>
                <span className="text-sm text-[#272727] truncate">
                  {file.owner.name}
                </span>
              </div>

              {/* Last Modified */}
              <div className="text-sm text-[#272727] truncate">
                {file.lastModified}
              </div>

              {/* Actions */}
              <button
                onClick={() => handleFileAction(file.id, 'menu')}
                className="hover:bg-gray-200 p-1 rounded transition-colors w-8 h-8 flex items-center justify-center flex-shrink-0"
              >
                <img
                  src="https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/db9d93afc4879254dda140a27c3360165abaa136?placeholderIfAbsent=true"
                  alt="File actions"
                  className="w-6 h-6 object-contain cursor-pointer"
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
