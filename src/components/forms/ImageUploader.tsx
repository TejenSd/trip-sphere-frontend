import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { cn } from '@/utils/cn';

interface ImageUploaderProps {
  value: File[];
  onChange: (files: File[]) => void;
  accept?: string;
  maxFiles?: number;
  label?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ value, onChange, accept = 'image/*', maxFiles = 10, label }) => {
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith('image/'));
    if (files.length > 0) {
      onChange([...value, ...files].slice(0, maxFiles));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/'));
    if (files.length > 0) {
      onChange([...value, ...files].slice(0, maxFiles));
    }
  };

  const removeFile = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      {label && <label className="text-sm font-medium text-slate-700">{label}</label>}

      <div
        onDragEnter={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={(e) => { e.preventDefault(); setDragOver(false); }}
        onDrop={handleDrop}
        className={cn(
          'relative border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-200',
          dragOver ? 'border-primary-500 bg-primary-50' : 'border-slate-300 hover:border-primary-400 hover:bg-slate-50'
        )}
      >
        <input type="file" multiple accept={accept} onChange={handleFileSelect} className="hidden" />
        <div className="flex flex-col items-center justify-center pointer-events-none">
          <Plus className={cn('h-8 w-8 mb-2', dragOver ? 'text-primary-600' : 'text-slate-400')} />
          <p className={cn('text-sm font-medium', dragOver ? 'text-primary-700' : 'text-slate-600')}>
            {dragOver ? 'Drop images here' : 'Click to upload or drag and drop'}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Max {maxFiles} images • JPG, PNG, WEBP • Max 10MB each
          </p>
        </div>
      </div>

      {value.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {value.map((file, index) => (
            <div key={index} className="relative group">
              <img
                src={URL.createObjectURL(file)}
                alt={`Preview ${index + 1}`}
                className="w-full h-32 object-cover rounded-xl border border-slate-200"
              />
              <button
                onClick={() => removeFile(index)}
                className="absolute -top-2 -right-2 bg-rose-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove image"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <span className="absolute bottom-1 left-1 bg-black/60 text-white text-xs rounded px-2 py-0.5">
                {file.size > 1024 * 1024 ? (file.size / (1024 * 1024)).toFixed(1) + 'MB' : (file.size / 1024).toFixed(0) + 'KB'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};