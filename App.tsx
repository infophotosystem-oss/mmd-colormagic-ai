
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { UploadPanel } from './components/UploadPanel';
import { ResultPanel } from './components/ResultPanel';
import { Toast } from './components/Toast';
import { colorizeImage } from './services/geminiService';
import { AppState, ProcessState } from './types';
import { fileToGenerativePart } from './utils/fileUtils';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    processState: ProcessState.IDLE,
    originalFile: null,
    originalImageSrc: '',
    colorizedImageSrc: '',
    error: null,
  });

  const handleImageUpload = useCallback(async (file: File) => {
    setAppState({
      processState: ProcessState.PROCESSING,
      originalFile: file,
      originalImageSrc: URL.createObjectURL(file),
      colorizedImageSrc: '',
      error: null,
    });

    try {
      const imagePart = await fileToGenerativePart(file);
      const colorizedBase64 = await colorizeImage(imagePart);
      
      setAppState(prevState => ({
        ...prevState,
        processState: ProcessState.DONE,
        colorizedImageSrc: `data:image/png;base64,${colorizedBase64}`,
      }));
    } catch (err) {
      console.error('Colorization failed:', err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred during colorization.';
      setAppState(prevState => ({
        ...prevState,
        processState: ProcessState.ERROR,
        error: `Failed to colorize image. ${errorMessage}`,
        colorizedImageSrc: '',
      }));
    }
  }, []);

  const handleRecolor = useCallback(() => {
    if (appState.originalFile) {
      handleImageUpload(appState.originalFile);
    }
  }, [appState.originalFile, handleImageUpload]);

  const handleRemove = useCallback(() => {
    if (appState.originalImageSrc) {
      URL.revokeObjectURL(appState.originalImageSrc);
    }
    setAppState({
      processState: ProcessState.IDLE,
      originalFile: null,
      originalImageSrc: '',
      colorizedImageSrc: '',
      error: null,
    });
  }, [appState.originalImageSrc]);
  
  const clearError = useCallback(() => {
    setAppState(prevState => ({
      ...prevState,
      error: null,
      processState: prevState.originalFile ? ProcessState.DONE : ProcessState.IDLE,
    }));
  }, []);


  return (
    <div className="min-h-screen bg-light font-sans text-dark">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <UploadPanel 
              onImageUpload={handleImageUpload}
              originalFile={appState.originalFile}
              originalImageSrc={appState.originalImageSrc}
              onRemove={handleRemove}
              processState={appState.processState}
            />
            <ResultPanel
              processState={appState.processState}
              originalImageSrc={appState.originalImageSrc}
              colorizedImageSrc={appState.colorizedImageSrc}
              onRecolor={handleRecolor}
            />
          </div>
        </div>
      </main>
      {appState.error && (
        <Toast message={appState.error} onClose={clearError} />
      )}
    </div>
  );
};

export default App;
