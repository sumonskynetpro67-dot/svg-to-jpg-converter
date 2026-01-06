
import React, { useState, useCallback, useRef } from 'react';
import { SvgFileIcon } from './icons';

interface DropzoneProps {
    onFileSelect: (files: File[]) => void;
    onError: (message: string) => void;
}

const Dropzone: React.FC<DropzoneProps> = ({ onFileSelect, onError }) => {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFiles = useCallback((files: FileList | null | undefined) => {
        if (files && files.length > 0) {
            const svgFiles = Array.from(files).filter(file => file.type === 'image/svg+xml');
            if (svgFiles.length > 0) {
                if (svgFiles.length < files.length) {
                    onError('Some files were not SVGs and have been ignored.');
                } else {
                    onError(''); // Clear previous errors
                }
                onFileSelect(svgFiles);
            } else {
                onError('Invalid file type. Please upload SVG files.');
            }
        }
    }, [onFileSelect, onError]);

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const droppedFiles = e.dataTransfer.files;
        handleFiles(droppedFiles);
    };
    
    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = e.target.files;
        handleFiles(selectedFiles);
        if(e.target) e.target.value = '';
    };

    const dragClass = isDragging ? 'border-teal-400 bg-slate-800' : 'border-slate-600 hover:border-slate-500 bg-slate-800/50';

    return (
        <div
            className={`w-full max-w-2xl p-8 text-center border-2 border-dashed rounded-xl transition-all duration-300 cursor-pointer ${dragClass}`}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={handleClick}
        >
            <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept="image/svg+xml"
                multiple
                onChange={handleFileChange}
            />
            <div className="flex flex-col items-center justify-center gap-4 text-slate-400 pointer-events-none">
                <SvgFileIcon className="w-16 h-16 text-slate-500" />
                <p className="text-lg font-medium">
                    <span className="text-teal-400 font-semibold">Click to browse</span> or drag and drop your SVG files here
                </p>
                <p className="text-sm">Only *.svg files are supported</p>
            </div>
        </div>
    );
};

export default Dropzone;
