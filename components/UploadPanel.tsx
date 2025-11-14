
import React, { useState, useCallback, DragEvent } from 'react';
import { ImageIcon, TrashIcon } from './icons';
import { ProcessState } from '../types';

interface UploadPanelProps {
  onImageUpload: (file: File) => void;
  originalFile: File | null;
  originalImageSrc: string;
  onRemove: () => void;
  processState: ProcessState;
}

const GlassCard: React.FC<{children: React.ReactNode, className?: string}> = ({ children, className }) => (
    <div className={`bg-white/60 backdrop-blur-xl border border-white/30 rounded-2xl shadow-lg p-6 ${className}`}>
      {children}
    </div>
);

export const UploadPanel: React.FC<UploadPanelProps> = ({ 
    onImageUpload, 
    originalFile, 
    originalImageSrc,
    onRemove,
    processState
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file: File | null | undefined) => {
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      onImageUpload(file);
    } else {
      alert('Please upload a valid JPG or PNG image.');
    }
  }, [onImageUpload]);

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  }, [handleFile]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0]);
    e.target.value = ''; // Reset input to allow re-uploading the same file
  }, [handleFile]);

  return (
    <GlassCard>
      <h2 className="text-2xl font-bold text-dark mb-4">Upload B&W Photo</h2>
      <div className="space-y-6">
        {!originalFile ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${isDragging ? 'border-primary bg-indigo-50' : 'border-gray-300'}`}
          >
            <input
              type="file"
              id="file-upload"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleFileChange}
              accept="image/jpeg,image/png"
              disabled={processState === ProcessState.PROCESSING}
            />
            <label htmlFor="file-upload" className="flex flex-col items-center justify-center space-y-4 cursor-pointer">
              <ImageIcon className={`w-16 h-16 transition-colors ${isDragging ? 'text-primary' : 'text-gray-400'}`} />
              <p className="text-gray-600">
                <span className="font-semibold text-primary">Upload a file</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
            </label>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative group overflow-hidden rounded-xl shadow-md">
                <img src={originalImageSrc} alt="Original upload" className="w-full h-auto object-cover max-h-80" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                        onClick={onRemove} 
                        disabled={processState === ProcessState.PROCESSING}
                        className="p-3 bg-white/20 text-white rounded-full backdrop-blur-sm hover:bg-accent hover:scale-110 transition-all transform disabled:opacity-50 disabled:cursor-not-allowed">
                        <TrashIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
            <div className="text-sm text-gray-700 bg-gray-100 p-3 rounded-lg flex justify-between items-center">
                <span className="font-medium truncate pr-4">{originalFile.name}</span>
                <span className="font-mono text-gray-500 whitespace-nowrap">{(originalFile.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  );
};
