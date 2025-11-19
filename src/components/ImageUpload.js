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
      baseClass += 'border-gray-300 hover:border-blue-400 hover:bg-gray-50';
    }
    
    return baseClass;
  };

  if (preview || selectedImage) {
    return (
      <div className="relative">
        <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
          <img 
            src={preview || selectedImage} 
            alt="MRI Scan Preview" 
            className="w-full h-64 object-contain bg-gray-50"
          />
        </div>
        <button
          onClick={handleClear}
          className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
        <p className="mt-2 text-sm text-gray-600 text-center">
          {selectedImage?.name || 'MRI scan uploaded'}
        </p>
      </div>
    );
  }

  return (
    <div {...getRootProps()} className={getDropzoneClass()}>
      <input {...getInputProps()} />
      <div className="space-y-4">
        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
          {isDragActive ? (
            <Upload className="h-8 w-8 text-blue-500 animate-bounce" />
          ) : (
            <Image className="h-8 w-8 text-gray-400" />
          )}
        </div>
        
        <div>
          <p className="text-lg font-medium text-gray-900">
            {isDragActive ? 'Drop your MRI scan here' : 'Upload MRI Scan'}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Drag & drop or click to select
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Supports PNG, JPG, JPEG, TIFF (max 10MB)
          </p>
        </div>
        
        <div className="flex items-center justify-center">
          <button
            type="button"
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            Choose File
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;