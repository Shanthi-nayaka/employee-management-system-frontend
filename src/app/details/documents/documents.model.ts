export interface Documents {

  id?: number;
  userId?: number;

  documentName?: string;
  fileName?: string;
  fileType?: string;
  fileSize?: number;

  fileData?: any; // used for upload
}