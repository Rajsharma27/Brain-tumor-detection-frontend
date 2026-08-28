import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image, X } from 'lucide-react';
import toast from 'react-hot-toast';

const ImageUpload = ({ onImageSelect, selectedImage, onClear }) => {
  const [preview, setPreview] = useState(null);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      toast.error('Please upload a valid image file (PNG, JPG, JPEG, TIFF)');
      return;
    }

    const file = acceptedFiles[0];
    if (!file) return;

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size too large. Maximum size is 10MB.');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
    };
    reader.readAsDataURL(file);

    onImageSelect(file);
    toast.success('Image uploaded successfully!');
  }, [onImageSelect]);

  const { getRootProps, getInputProps, isDragActive, isDragAccept, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/tiff': ['.tiff', '.tif']
    },
    multiple: false,
    maxSize: 10 * 1024 * 1024
  });

  const handleClear = () => {
    setPreview(null);
    onClear();
  };

  const getDropzoneClass = () => {
    let baseClass = 'dropzone p-8 text-center cursor-pointer transition-all duration-300 ';
    
    if (isDragReject) {
      baseClass += 'reject border-red-400 bg-red-50';
    } else if (isDragAccept) {
      baseClass += 'accept border-green-400 bg-green-50';
    } else if (isDragActive) {
      baseClass += 'active border-blue-400 bg-blue-50';
    } else {
      baseClass += 'border-white/80 hover:border-[#b98bd1] hover:bg-white/55';
    }
    
    return baseClass;
  };

  if (preview || selectedImage) {
    return (
      <div className="relative">
        <div className="border border-white rounded-2xl overflow-hidden bg-white/40 shadow-inner">
          <img 
            src={preview || selectedImage} 
            alt="MRI Scan Preview" 
            className="w-full h-72 object-contain bg-white/35"
          />
        </div>
        <button
          onClick={handleClear}
          className="absolute top-3 right-3 p-2 bg-[#ce78a9] text-white rounded-full hover:bg-[#b85c91] transition-colors shadow-lg"
        >
          <X className="h-4 w-4" />
        </button>
        <p className="mt-3 text-sm text-[#77738f] text-center truncate">
          {selectedImage?.name || 'MRI scan uploaded'}
        </p>
      </div>
    );
  }

  return (
    <div {...getRootProps()} className={getDropzoneClass()}>
      <input {...getInputProps()} />
      <div className="space-y-4">
        <div className="mx-auto w-20 h-20 bg-white/65 border border-white rounded-[26px] flex items-center justify-center shadow-sm">
          {isDragActive ? (
            <Upload className="h-8 w-8 text-blue-500 animate-bounce" />
          ) : (
            <Image className="h-8 w-8 text-[#a47dbd]" />
          )}
        </div>
        
        <div>
          <p className="text-lg font-semibold text-[#40385f]">
            {isDragActive ? 'Drop your MRI scan here' : 'Upload MRI Scan'}
          </p>
          <p className="text-sm text-[#77738f] mt-1">
            Drag & drop or click to select
          </p>
          <p className="text-xs text-[#9b96aa] mt-2">
            Supports PNG, JPG, JPEG, TIFF (max 10MB)
          </p>
        </div>
        
        <div className="flex items-center justify-center">
          <button
            type="button"
            className="soft-button px-6 py-2.5 text-white rounded-xl transition-colors text-sm font-semibold"
          >
            Choose File
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;