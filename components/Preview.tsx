
import React from 'react';
import Button from './Button';
import { ZipIcon, ResetIcon, FileListIcon } from './icons';

interface ConversionPanelProps {
    files: File[];
    isConvertingLow: boolean;
    isConvertingHigh: boolean;
    conversionProgress: string;
    onConvertLow: () => void;
    onConvertHigh: () => void;
    onReset: () => void;
}

const ConversionPanel: React.FC<ConversionPanelProps> = ({ 
    files,
    isConvertingLow, 
    isConvertingHigh, 
    conversionProgress,
    onConvertLow,
    onConvertHigh,
    onReset
}) => {
    const isConverting = isConvertingLow || isConvertingHigh;

    return (
        <div className="w-full max-w-2xl p-6 bg-slate-800 rounded-xl shadow-lg flex flex-col gap-6 animate-fade-in">
            <div className="flex items-center gap-3">
                <FileListIcon className="w-8 h-8 text-teal-400" />
                <h3 className="text-xl font-bold text-slate-100">{files.length} SVG file(s) ready for conversion</h3>
            </div>
            
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 max-h-48 overflow-y-auto">
                <ul className="space-y-2 text-sm text-slate-300">
                    {files.map((file) => (
                        <li key={file.name + file.lastModified} className="truncate" title={file.name}>
                            - {file.name}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex flex-col justify-center flex-grow">
                <p className="text-slate-400 mb-6">Choose a quality option to convert and download all files as a ZIP archive.</p>
                <div className="space-y-4">
                    <div>
                        <Button 
                            onClick={onConvertLow} 
                            isLoading={isConvertingLow} 
                            disabled={isConvertingHigh}
                            icon={<ZipIcon />}
                            className="w-full"
                            variant="secondary"
                        >
                            Download Low Quality ZIP
                        </Button>
                        <p className="text-xs text-slate-500 mt-2 text-center">Good for web use (min. 720px width/height)</p>
                    </div>
                     <div>
                        <Button 
                            onClick={onConvertHigh} 
                            isLoading={isConvertingHigh} 
                            disabled={isConvertingLow}
                            icon={<ZipIcon />}
                            variant="primary"
                            className="w-full"
                        >
                            Download High Quality ZIP
                        </Button>
                        <p className="text-xs text-slate-500 mt-2 text-center">Best for printing (min. 500KB file size per image)</p>
                    </div>
                </div>

                {isConverting && (
                    <div className="mt-4 text-center text-teal-300 text-sm h-5">
                        <p>{conversionProgress}</p>
                    </div>
                )}
                
                <div className="mt-8 pt-4 border-t border-slate-700">
                     <Button 
                        onClick={onReset} 
                        variant="secondary"
                        icon={<ResetIcon />}
                        className="w-full bg-slate-700 hover:bg-slate-600"
                        disabled={isConverting}
                    >
                        Convert Other Files
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ConversionPanel;
