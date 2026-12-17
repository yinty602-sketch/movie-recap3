import React, { useState } from 'react';
import { Upload, Film, Mic, Scissors, Check, Loader2 } from 'lucide-react';

const steps = [
  { id: 1, label: 'Upload', icon: Upload },
  { id: 2, label: 'Process', icon: Film },
  { id: 3, label: 'Voice', icon: Mic },
  { id: 4, label: 'Export', icon: Scissors },
];

export default function CreateRecap() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  return (
    <div className="min-h-screen px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Create Recap</h1>
        <p className="text-sm text-gray-500">Turn any movie into a viral recap</p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const done = currentStep > step.id;
          const active = currentStep === step.id;
          return (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    done
                      ? 'bg-purple-500 text-white'
                      : active
                      ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white ring-4 ring-purple-500/20'
                      : 'bg-white/5 text-gray-500'
                  }`}
                >
                  {done ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <span className={`text-[10px] font-medium ${active ? 'text-white' : 'text-gray-500'}`}>
                  {step.label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-1 ${done ? 'bg-purple-500' : 'bg-white/10'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Upload Area */}
      {currentStep === 1 && (
        <div className="space-y-4">
          <div className="border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center bg-white/[0.02]">
            <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
              <Upload className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="font-semibold mb-1">Upload Movie</h3>
            <p className="text-xs text-gray-500 text-center mb-4">
              MP4, MKV, MOV up to 5GB
            </p>
            <button className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-500 rounded-xl text-sm font-semibold active:scale-95 transition-transform">
              Choose File
            </button>
          </div>

          <div className="bg-white/[0.03] rounded-xl p-4 border border-white/5">
            <h4 className="text-sm font-semibold mb-2">FFmpeg Processing</h4>
            <p className="text-xs text-gray-500">
              Local FFmpeg will analyze and extract key scenes automatically
            </p>
          </div>

          <button
            onClick={() => setCurrentStep(2)}
            className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-pink-500 rounded-xl font-semibold active:scale-95 transition-transform"
          >
            Continue
          </button>
        </div>
      )}

      {/* Processing */}
      {currentStep === 2 && (
        <div className="space-y-4">
          <div className="bg-white/[0.03] rounded-2xl p-6 border border-white/5 text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-purple-500/20 flex items-center justify-center">
              {isProcessing ? (
                <Loader2 className="w-10 h-10 text-purple-400 animate-spin" />
              ) : (
                <Film className="w-10 h-10 text-purple-400" />
              )}
            </div>
            <h3 className="font-bold text-lg mb-1">
              {isProcessing ? 'Processing...' : 'Ready to Process'}
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              {isProcessing ? 'Extracting key scenes with FFmpeg' : 'Tap to start scene extraction'}
            </p>

            {isProcessing && (
              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>

          <button
            onClick={() => {
              setIsProcessing(true);
              let p = 0;
              const interval = setInterval(() => {
                p += 10;
                setProgress(p);
                if (p >= 100) {
                  clearInterval(interval);
                  setIsProcessing(false);
                  setCurrentStep(3);
                }
              }, 300);
            }}
            className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-pink-500 rounded-xl font-semibold active:scale-95 transition-transform"
          >
            {isProcessing ? 'Processing...' : 'Start Processing'}
          </button>
        </div>
      )}

      {/* Voice */}
      {currentStep === 3 && (
        <div className="space-y-3">
          <h3 className="font-semibold mb-3">Choose Voice</h3>
          {['Narrator A', 'Narrator B', 'Cinematic', 'Casual'].map((voice, i) => (
            <button
              key={voice}
              className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all ${
                i === 0
                  ? 'bg-purple-500/10 border-purple-500/50'
                  : 'bg-white/[0.03] border-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <Mic className="w-5 h-5 text-purple-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-sm">{voice}</p>
                  <p className="text-xs text-gray-500">Preview available</p>
                </div>
              </div>
              {i === 0 && <Check className="w-5 h-5 text-purple-400" />}
            </button>
          ))}
          <button
            onClick={() => setCurrentStep(4)}
            className="w-full py-3.5 mt-4 bg-gradient-to-r from-purple-600 to-pink-500 rounded-xl font-semibold active:scale-95 transition-transform"
          >
            Generate Recap
          </button>
        </div>
      )}

      {/* Export */}
      {currentStep === 4 && (
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30 text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
              <Check className="w-10 h-10 text-green-400" />
            </div>
            <h3 className="font-bold text-lg mb-1">Recap Ready!</h3>
            <p className="text-xs text-gray-400">2:34 • 1080p • 24MB</p>
          </div>
          <button className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-pink-500 rounded-xl font-semibold active:scale-95 transition-transform">
            Save to GitHub
          </button>
          <button className="w-full py-3.5 bg-white/5 border border-white/10 rounded-xl font-semibold active:scale-95 transition-transform">
            Share Recap
          </button>
        </div>
      )}
    </div>
  );
}