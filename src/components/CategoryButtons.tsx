import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface CategoryButtonsProps {
  className?: string;
}

export const CategoryButtons: React.FC<CategoryButtonsProps> = ({ className = '' }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleCategoryClick = (category: string) => {
    if (category === 'Media') {
      navigate('/media');
    } else if (category === 'Dokumen') {
      navigate('/dokumen');
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      toast({
        title: "File uploaded successfully!",
        description: `${selectedFile.name} has been added.`,
      });
      setSelectedFile(null);
      setIsDialogOpen(false);
    }
  };

  return (
    <section className={`w-full mt-[19px] pl-[23px] max-md:max-w-full max-md:pl-5 ${className}`}>
      <div className="flex w-full max-w-[1077px] gap-5 text-gray-50 font-medium flex-wrap items-start mr-[27px] max-md:max-w-full max-md:mr-2.5">
        <div className="flex items-stretch gap-10 text-xl mt-[11px]">
          <button
            onClick={() => handleCategoryClick('Media')}
            className="bg-[#37A0EA] shadow-[1px_2px_5px_rgba(0,0,0,0.1)] flex min-h-[149px] items-center gap-2 w-[151px] justify-center h-[151px] px-5 rounded-[5px] hover:bg-[#2A8FD7] transition-colors cursor-pointer"
          >
            <span className="text-gray-50 self-stretch my-auto">Media</span>
          </button>
          <button
            onClick={() => handleCategoryClick('Dokumen')}
            className="bg-[#37A0EA] shadow-[1px_2px_5px_rgba(0,0,0,0.1)] flex min-h-[149px] items-center gap-2 w-[151px] justify-center h-[151px] px-5 rounded-[5px] hover:bg-[#2A8FD7] transition-colors cursor-pointer"
          >
            <span className="text-gray-50 self-stretch my-auto">Dokumen</span>
          </button>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <button className="bg-[#37A0EA] shadow-[1px_2px_5px_rgba(0,0,0,0.1)] flex items-center gap-1 text-xs justify-center px-3 py-1.5 rounded-[5px] hover:bg-[#2A8FD7] transition-colors cursor-pointer ml-auto">
              <img
                src="https://api.builder.io/api/v1/image/assets/8615fd4f3c8b4229bf95bd3714cd6f7e/abee3ad92d8351b6fc5ff9759b4b7f3ba1b6fe9f?placeholderIfAbsent=true"
                alt="New icon"
                className="aspect-[1] object-contain w-3.5 self-stretch shrink-0 my-auto"
              />
              <span className="text-gray-50 self-stretch my-auto">New</span>
            </button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload New File</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-[#37A0EA] transition-colors">
                <input
                  type="file"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <svg
                    className="w-12 h-12 text-gray-400 mb-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <span className="text-sm text-gray-600">
                    Click to select a file
                  </span>
                </label>
              </div>
              {selectedFile && (
                <div className="text-sm text-gray-700 bg-gray-50 p-3 rounded">
                  Selected: <span className="font-medium">{selectedFile.name}</span>
                </div>
              )}
              <Button
                onClick={handleUpload}
                disabled={!selectedFile}
                className="w-full bg-[#37A0EA] hover:bg-[#2A8FD7]"
              >
                Upload File
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};
