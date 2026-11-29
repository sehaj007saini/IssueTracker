import React, { useState, useEffect } from 'react';
import { MicrophoneIcon, StopIcon, LanguageIcon, CheckIcon } from '@heroicons/react/24/outline';

interface Language {
  code: string;
  name: string;
  flag: string;
  speechCode: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇬🇧', speechCode: 'en-IN' },
  { code: 'hi', name: 'हिंदी (Hindi)', flag: '🇮🇳', speechCode: 'hi-IN' },
  { code: 'ta', name: 'தமிழ் (Tamil)', flag: '🇮🇳', speechCode: 'ta-IN' },
  { code: 'te', name: 'తెలుగు (Telugu)', flag: '🇮🇳', speechCode: 'te-IN' },
  { code: 'kn', name: 'ಕನ್ನಡ (Kannada)', flag: '🇮🇳', speechCode: 'kn-IN' },
  { code: 'ml', name: 'മലയാളം (Malayalam)', flag: '🇮🇳', speechCode: 'ml-IN' },
  { code: 'mr', name: 'मराठी (Marathi)', flag: '🇮🇳', speechCode: 'mr-IN' },
  { code: 'gu', name: 'ગુજરાતી (Gujarati)', flag: '🇮🇳', speechCode: 'gu-IN' },
  { code: 'bn', name: 'বাংলা (Bengali)', flag: '🇮🇳', speechCode: 'bn-IN' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ (Punjabi)', flag: '🇮🇳', speechCode: 'pa-IN' }
];

interface MultiLanguageVoiceProps {
  onTranscript?: (text: string, language: string) => void;
}

const MultiLanguageVoice: React.FC<MultiLanguageVoiceProps> = ({ onTranscript }) => {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    // Check if browser supports speech recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const recognitionInstance = new SpeechRecognition();
    recognitionInstance.continuous = true;
    recognitionInstance.interimResults = true;
    recognitionInstance.lang = selectedLanguage.speechCode;

    recognitionInstance.onresult = (event: any) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptPiece = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcriptPiece + ' ';
        } else {
          interimTranscript += transcriptPiece;
        }
      }

      setTranscript(prev => prev + finalTranscript);
    };

    recognitionInstance.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsRecording(false);
    };

    recognitionInstance.onend = () => {
      setIsRecording(false);
    };

    setRecognition(recognitionInstance);
  }, [selectedLanguage]);

  const startRecording = () => {
    if (recognition) {
      setTranscript('');
      recognition.start();
      setIsRecording(true);
    }
  };

  const stopRecording = () => {
    if (recognition) {
      recognition.stop();
      setIsRecording(false);
    }
  };

  const submitTranscript = () => {
    if (onTranscript && transcript) {
      onTranscript(transcript, selectedLanguage.code);
      setTranscript('');
    }
  };

  const changeLanguage = (lang: Language) => {
    setSelectedLanguage(lang);
    setShowLanguageSelector(false);
    if (recognition) {
      recognition.lang = lang.speechCode;
    }
  };

  if (!isSupported) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
        <p className="text-red-700 dark:text-red-300 text-sm">
          Speech recognition is not supported in your browser. Please use Chrome, Edge, or Safari.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg">
      {/* Header with Language Selector */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MicrophoneIcon className="w-6 h-6 text-royal-600 dark:text-royal-400" />
            <h3 className="text-lg font-semibold text-navy-900 dark:text-white">
              Voice Input - Multi-Language
            </h3>
          </div>
          
          <button
            onClick={() => setShowLanguageSelector(!showLanguageSelector)}
            className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-slate-700 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
          >
            <span className="text-xl">{selectedLanguage.flag}</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {selectedLanguage.name}
            </span>
            <LanguageIcon className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Language Selector Dropdown */}
      {showLanguageSelector && (
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-slate-900">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Select your language:</p>
          <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang)}
                className={`flex items-center gap-2 p-3 rounded-lg transition-all ${
                  selectedLanguage.code === lang.code
                    ? 'bg-royal-600 text-white'
                    : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
                }`}
              >
                <span className="text-2xl">{lang.flag}</span>
                <span className="text-sm font-medium flex-1 text-left">{lang.name}</span>
                {selectedLanguage.code === lang.code && (
                  <CheckIcon className="w-5 h-5" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Recording Area */}
      <div className="p-6">
        <div className="flex flex-col items-center gap-4">
          {/* Microphone Button */}
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`p-8 rounded-full transition-all shadow-2xl ${
              isRecording
                ? 'bg-red-600 hover:bg-red-700 animate-pulse'
                : 'bg-gradient-to-r from-royal-600 to-sky-600 hover:scale-110'
            }`}
          >
            {isRecording ? (
              <StopIcon className="w-12 h-12 text-white" />
            ) : (
              <MicrophoneIcon className="w-12 h-12 text-white" />
            )}
          </button>

          {/* Status */}
          <div className="text-center">
            {isRecording ? (
              <div className="flex items-center gap-2 text-red-600 font-medium">
                <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
                <span>Recording in {selectedLanguage.name}...</span>
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-400">
                Tap microphone to start speaking
              </p>
            )}
          </div>

          {/* Transcript Display */}
          {transcript && (
            <div className="w-full mt-4">
              <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-4 border-2 border-royal-200 dark:border-royal-800">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Transcript:
                </label>
                <p className="text-navy-900 dark:text-white text-lg leading-relaxed min-h-[60px]">
                  {transcript}
                </p>
              </div>

              {/* Submit Button */}
              <button
                onClick={submitTranscript}
                className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-medium hover:scale-105 transition-transform shadow-lg"
              >
                <CheckIcon className="w-5 h-5 inline-block mr-2" />
                Use This Text
              </button>
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">
            💡 Tips for better recognition:
          </h4>
          <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
            <li>• Speak clearly and at a moderate pace</li>
            <li>• Find a quiet environment</li>
            <li>• Hold your device close to your mouth</li>
            <li>• Pause briefly between sentences</li>
            <li>• Select the correct language before recording</li>
          </ul>
        </div>

        {/* Supported Languages Info */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-500">
            Supports 10 Indian languages including Hindi, Tamil, Telugu, and more
          </p>
        </div>
      </div>
    </div>
  );
};

export default MultiLanguageVoice;
