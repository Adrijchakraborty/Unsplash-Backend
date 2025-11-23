
// @details Interface for upload images
// @location controllers/images/upload
export interface UploadImagesReq {
    url?: string;
    urls: [string];
    imageObject?: object;
    uploader: string;
    uploaderEmail: string;
    tags: string[],
    date: Date;
}