
export interface ConversionOptions {
    quality: number; // 0-1 for JPG quality
    minLongerSide?: number; // For scaling up if the image is too small
    targetLongerSide?: number; // For scaling to a specific size
}
