
import { ConversionOptions } from '../types';

export const convertSvgToJpg = (svgContent: string, options: ConversionOptions): Promise<Blob> => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const svgBlob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(svgBlob);

        img.onload = () => {
            const originalWidth = img.naturalWidth || img.width;
            const originalHeight = img.naturalHeight || img.height;
            if (originalWidth === 0 || originalHeight === 0) {
                 reject(new Error('Invalid SVG dimensions. Could not determine width or height.'));
                 URL.revokeObjectURL(url);
                 return;
            }

            const aspectRatio = originalWidth / originalHeight;

            let canvasWidth = originalWidth;
            let canvasHeight = originalHeight;

            if (options.minLongerSide) {
                if (Math.max(originalWidth, originalHeight) < options.minLongerSide) {
                    if (aspectRatio >= 1) { // Landscape or square
                        canvasWidth = options.minLongerSide;
                        canvasHeight = canvasWidth / aspectRatio;
                    } else { // Portrait
                        canvasHeight = options.minLongerSide;
                        canvasWidth = canvasHeight * aspectRatio;
                    }
                }
            }

            if (options.targetLongerSide) {
                if (aspectRatio >= 1) { // Landscape or square
                    canvasWidth = options.targetLongerSide;
                    canvasHeight = canvasWidth / aspectRatio;
                } else { // Portrait
                    canvasHeight = options.targetLongerSide;
                    canvasWidth = canvasHeight * aspectRatio;
                }
            }

            const canvas = document.createElement('canvas');
            canvas.width = Math.round(canvasWidth);
            canvas.height = Math.round(canvasHeight);

            const ctx = canvas.getContext('2d');
            if (!ctx) {
                reject(new Error('Could not get canvas context.'));
                URL.revokeObjectURL(url);
                return;
            }

            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            canvas.toBlob(
                (blob) => {
                    URL.revokeObjectURL(url);
                    if (blob) {
                        resolve(blob);
                    } else {
                        reject(new Error('Failed to create JPG blob from canvas.'));
                    }
                },
                'image/jpeg',
                options.quality
            );
        };

        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error('The provided file could not be loaded as an SVG image. Please check the file format.'));
        };

        img.src = url;
    });
};
