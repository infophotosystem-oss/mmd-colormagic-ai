
export enum ProcessState {
    IDLE = 'IDLE',
    PROCESSING = 'PROCESSING',
    DONE = 'DONE',
    ERROR = 'ERROR'
}
  
export interface AppState {
    processState: ProcessState;
    originalFile: File | null;
    originalImageSrc: string;
    colorizedImageSrc: string;
    error: string | null;
}
