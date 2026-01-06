
import React, { useState, useCallback } from 'react';
import Dropzone from './components/Dropzone';
import ConversionPanel from './components/Preview';
import { convertSvgToJpg } from './services/converter';
import { ConversionOptions } from './types';

declare var JSZip: any;

const App: React.FC = () => {
    const [svgFiles, setSvgFiles] = useState<File[]>([]);
    const [isConvertingLow, setIsConvertingLow] = useState(false);
    const [isConvertingHigh, setIsConvertingHigh] = useState(false);
    const [conversionProgress, setConversionProgress] = useState('');
    const [error, setError] = useState<string | null>(null);

    const resetState = useCallback(() => {
        setSvgFiles([]);
        setError(null);
        setIsConvertingLow(false);
        setIsConvertingHigh(false);
        setConversionProgress('');
    }, []);

    const handleFilesSelect = useCallback((files: File[]) => {
        resetState();
        setSvgFiles(files);
    }, [resetState]);

    const handleConversion = async (quality: 'low' | 'high') => {
        if (svgFiles.length === 0) {
            setError("No SVG files to convert.");
            return;
        }

        const setIsLoading = quality === 'low' ? setIsConvertingLow : setIsConvertingHigh;
        setIsLoading(true);
        setError(null);
        setConversionProgress('Initializing conversion...');

        const options: ConversionOptions = quality === 'low'
            ? { quality: 0.7, minLongerSide: 720 }
            : { quality: 0.98, targetLongerSide: 3840 };

        try {
            const zip = new JSZip();
            
            for (const [index, file] of svgFiles.entries()) {
                setConversionProgress(`Processing ${index + 1} of ${svgFiles.length}: ${file.name}`);
                
                const svgText = await file.text();
                const jpgBlob = await convertSvgToJpg(svgText, options);

                if (quality === 'high' && jpgBlob.size < 500 * 1024) {
                     console.warn(`High quality image for ${file.name} is only ${Math.round(jpgBlob.size / 1024)}KB.`);
                }
                
                const jpgFileName = file.name.replace(/\.svg$/i, '.jpg');
                zip.file(jpgFileName, jpgBlob);
            }

            setConversionProgress('Compressing files into a ZIP archive...');
            const zipBlob = await zip.generateAsync({ type: "blob" });
            
            const downloadUrl = URL.createObjectURL(zipBlob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = `svg-to-jpg-conversion-${quality}.zip`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(downloadUrl);

        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "An unknown conversion error occurred.";
            setError(errorMessage);
        } finally {
            setIsLoading(false);
            setConversionProgress('');
        }
    };

    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
            <header className="text-center mb-8">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500">
                    SVG to JPG Converter
                </h1>
                <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
                    Effortlessly convert your vector graphics to JPG images, right in your browser. Supports batch processing.
                </p>
            </header>
            
            <main className="w-full flex-grow flex items-center justify-center">
                {svgFiles.length === 0 ? (
                    <div className="w-full flex flex-col items-center gap-4 animate-fade-in">
                        <Dropzone onFileSelect={handleFilesSelect} onError={setError} />
                    </div>
                ) : (
                    <ConversionPanel 
                        files={svgFiles}
                        isConvertingLow={isConvertingLow}
                        isConvertingHigh={isConvertingHigh}
                        conversionProgress={conversionProgress}
                        onConvertLow={() => handleConversion('low')}
                        onConvertHigh={() => handleConversion('high')}
                        onReset={resetState}
                    />
                )}
            </main>

            {error && (
                <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-red-500/90 text-white py-3 px-6 rounded-lg shadow-lg animate-fade-in-up transform">
                    <p>{error}</p>
                    <button onClick={() => setError(null)} className="absolute top-1 right-2 text-red-100 hover:text-white text-2xl leading-none">&times;</button>
                </div>
            )}

            <footer className="w-full text-center mt-8 text-sm text-slate-500">
                <p>&copy; {new Date().getFullYear()} SVG to JPG Converter. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default App;
