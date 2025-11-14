
import React from 'react';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import { DownloadIcon, Wand2Icon } from './icons';
import { ProcessState } from '../types';
import { Button } from './Button';

interface ResultPanelProps {
  processState: ProcessState;
  originalImageSrc: string;
  colorizedImageSrc: string;
  onRecolor: () => void;
}

const LoadingState: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-2.5 rounded-full animate-shimmer"
          style={{ backgroundSize: '2000px 100%' }}
        ></div>
      </div>
      <h3 className="text-lg font-semibold text-gray-700 mt-6">Colorizing your masterpiece...</h3>
      <p className="text-gray-500 mt-1">The AI is painting with digital brushes. This might take a moment.</p>
    </div>
);

const IdleState: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center bg-gray-50 p-8 rounded-xl border border-gray-200">
      <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-pink-100 rounded-full flex items-center justify-center">
        <Wand2Icon className="w-10 h-10 text-primary" />
      </div>
      <h3 className="text-xl font-bold text-dark mt-6">Your Colorized Photo Will Appear Here</h3>
      <p className="text-gray-500 mt-2 max-w-sm">Upload a black and white image, and let our AI work its magic to bring it to life with vibrant colors.</p>
    </div>
);

export const ResultPanel: React.FC<ResultPanelProps> = ({ 
    processState, 
    originalImageSrc, 
    colorizedImageSrc, 
    onRecolor 
}) => {
    
  const handleDownload = () => {
    if (!colorizedImageSrc) return;
    const link = document.createElement('a');
    link.href = colorizedImageSrc;
    link.download = `ColorMagic_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderContent = () => {
    switch (processState) {
      case ProcessState.PROCESSING:
        return <LoadingState />;
      case ProcessState.DONE:
        return (
          <div className="w-full h-full rounded-xl overflow-hidden shadow-lg border-2 border-primary">
            <ReactCompareSlider
              itemOne={<ReactCompareSliderImage src={originalImageSrc} alt="Black and White" />}
              itemTwo={<ReactCompareSliderImage src={colorizedImageSrc} alt="Colorized" />}
              className="w-full h-full"
            />
          </div>
        );
      case ProcessState.IDLE:
      case ProcessState.ERROR:
      default:
        return <IdleState />;
    }
  };

  return (
    <div className="bg-white/60 backdrop-blur-xl border border-white/30 rounded-2xl shadow-lg p-6 flex flex-col h-full">
      <h2 className="text-2xl font-bold text-dark mb-4 flex-shrink-0">Colorized Result</h2>
      <div className="flex-grow flex items-center justify-center min-h-[300px] lg:min-h-[400px]">
        {renderContent()}
      </div>
      {processState === ProcessState.DONE && (
        <div className="flex flex-col sm:flex-row gap-4 mt-6 flex-shrink-0">
          <Button onClick={handleDownload} variant="primary" className="w-full">
            <DownloadIcon className="w-5 h-5 mr-2" />
            Download
          </Button>
          <Button onClick={onRecolor} variant="secondary" className="w-full">
            <Wand2Icon className="w-5 h-5 mr-2" />
            Recolor
          </Button>
        </div>
      )}
    </div>
  );
};
