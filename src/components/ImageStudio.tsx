import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Image as ImageIcon, Sparkles, Loader2, Download, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

// TypeScript declaration for window.aistudio
declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export default function ImageStudio() {
  const [hasKey, setHasKey] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio && window.aistudio.hasSelectedApiKey) {
        const keySelected = await window.aistudio.hasSelectedApiKey();
        setHasKey(keySelected);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
      // Assume success to avoid race condition
      setHasKey(true);
      setError(null);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [{ text: prompt }]
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
            imageSize: "1K"
          }
        }
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          const imageUrl = `data:image/png;base64,${base64EncodeString}`;
          setGeneratedImage(imageUrl);
          foundImage = true;
          break;
        }
      }

      if (!foundImage) {
        setError('이미지를 생성하지 못했습니다. 프롬프트를 변경해 보세요.');
      }
    } catch (err: any) {
      console.error('Image generation error:', err);
      if (err.message && err.message.includes('Requested entity was not found')) {
        setHasKey(false);
        setError('API 키가 유효하지 않습니다. 다시 선택해 주세요.');
      } else {
        setError(err.message || '이미지 생성 중 오류가 발생했습니다.');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  if (!hasKey) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto mt-20 text-center"
      >
        <div className="bg-white p-10 rounded-3xl shadow-xl shadow-blue-500/5 border border-slate-100">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-10 h-10 text-blue-600" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-4">Nano Banana 2 이미지 스튜디오</h2>
          <p className="text-slate-500 mb-8">
            고품질 AI 이미지를 생성하려면 Gemini API 키(유료 결제 계정)가 필요합니다.
          </p>
          <button
            onClick={handleSelectKey}
            className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
          >
            API 키 선택하기
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-6"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-600" />
            Nano Banana 2 스튜디오
          </h2>
          <p className="text-sm text-slate-500 font-medium mt-1">텍스트 프롬프트로 고품질 부동산/건축 이미지를 생성하세요.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <label className="block text-sm font-bold text-slate-700 mb-2">프롬프트 입력</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="예: 현대적인 디자인의 고급스러운 아파트 거실 인테리어, 밝은 자연광, 파노라마 창문..."
              className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            
            {error && (
              <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-2xl flex items-start gap-3 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full mt-6 bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  생성 중...
                </>
              ) : (
                <>
                  <ImageIcon className="w-5 h-5" />
                  이미지 생성하기
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 h-full min-h-[500px] flex flex-col">
            <h3 className="text-sm font-bold text-slate-700 mb-4">생성된 결과물</h3>
            <div className="flex-1 bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden flex items-center justify-center relative group">
              {isGenerating ? (
                <div className="text-center">
                  <Loader2 className="w-10 h-10 text-blue-500 animate-spin mx-auto mb-4" />
                  <p className="text-sm text-slate-500 font-medium animate-pulse">AI가 이미지를 그리고 있습니다...</p>
                </div>
              ) : generatedImage ? (
                <>
                  <img src={generatedImage} alt="Generated" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <a 
                      href={generatedImage} 
                      download="generated-image.png"
                      className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-50 transition-colors"
                    >
                      <Download className="w-5 h-5" />
                      다운로드
                    </a>
                  </div>
                </>
              ) : (
                <div className="text-center text-slate-400">
                  <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-20" />
                  <p className="text-sm font-medium">프롬프트를 입력하고 생성 버튼을 눌러주세요.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
