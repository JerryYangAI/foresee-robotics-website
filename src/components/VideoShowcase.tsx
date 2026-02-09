'use client';

import { useTranslation } from 'react-i18next';
import { Video } from '@/data/videos';
import { Play, Loader2, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface VideoShowcaseProps {
  videos: Video[];
}

interface VideoState {
  loading: boolean;
  error: boolean;
  errorMessage?: string;
}

export default function VideoShowcase({ videos }: VideoShowcaseProps) {
  const { i18n } = useTranslation();
  const locale = (i18n.language?.startsWith('zh') ? 'zh' : 'en') as 'en' | 'zh';
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const [videoStates, setVideoStates] = useState<Record<string, VideoState>>({});

  return (
    <section style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {locale === 'zh' ? '产品视频展示' : 'Product Video Showcase'}
          </h2>
          <p className="text-lg text-space-body max-w-3xl mx-auto">
            {locale === 'zh'
              ? '观看我们的智能机器人在实际应用中的表现'
              : 'Watch our intelligent robots in action'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="group bg-[rgba(10,10,10,0.7)] backdrop-blur-[25px] border-[0.5px] border-white/[0.125] overflow-hidden transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]"
            >
              <div className="relative aspect-video" style={{ background: '#05070A' }}>
                {playingVideo === video.id ? (
                  <div className="relative w-full h-full">
                    {videoStates[video.id]?.loading && (
                      <div className="absolute inset-0 flex items-center justify-center z-10" style={{ background: '#05070A' }}>
                        <div className="text-center">
                          <Loader2 className="w-12 h-12 text-white animate-spin mx-auto mb-3" />
                          <p className="text-white text-sm">
                            {locale === 'zh' ? '视频加载中，请稍候...' : 'Loading video...'}
                          </p>
                        </div>
                      </div>
                    )}
                    {videoStates[video.id]?.error && (
                      <div className="absolute inset-0 flex items-center justify-center z-10" style={{ background: '#05070A' }}>
                        <div className="text-center px-4">
                          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                          <p className="text-white text-sm mb-2">
                            {locale === 'zh' ? '视频加载失败' : 'Failed to load video'}
                          </p>
                          <p className="text-space-secondary text-xs">
                            {videoStates[video.id]?.errorMessage || (locale === 'zh' ? '请检查网络连接或刷新页面重试' : 'Please check your connection or refresh the page')}
                          </p>
                          <button
                            onClick={() => {
                              setVideoStates(prev => ({ ...prev, [video.id]: { loading: false, error: false } }));
                              setPlayingVideo(null);
                            }}
                            className="mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 text-white text-sm transition-all duration-300 border-[0.5px] border-white/[0.125]"
                          >
                            {locale === 'zh' ? '返回' : 'Go Back'}
                          </button>
                        </div>
                      </div>
                    )}
                    <video
                      controls
                      autoPlay
                      preload="metadata"
                      className="w-full h-full object-cover"
                      onLoadStart={() => {
                        setVideoStates(prev => ({ ...prev, [video.id]: { loading: true, error: false } }));
                      }}
                      onCanPlay={() => {
                        setVideoStates(prev => ({ ...prev, [video.id]: { loading: false, error: false } }));
                      }}
                      onError={(e) => {
                        const videoElement = e.currentTarget;
                        const errorCode = videoElement.error?.code;
                        let errorMessage = '';
                        
                        if (errorCode === 1) errorMessage = locale === 'zh' ? '下载被中断' : 'Download aborted';
                        else if (errorCode === 2) errorMessage = locale === 'zh' ? '网络错误' : 'Network error';
                        else if (errorCode === 3) errorMessage = locale === 'zh' ? '视频解码失败' : 'Decode error';
                        else if (errorCode === 4) errorMessage = locale === 'zh' ? '不支持的视频格式' : 'Unsupported format';
                        else errorMessage = locale === 'zh' ? '未知错误' : 'Unknown error';
                        
                        setVideoStates(prev => ({ 
                          ...prev, 
                          [video.id]: { loading: false, error: true, errorMessage } 
                        }));
                      }}
                      onEnded={() => setPlayingVideo(null)}
                    >
                      <source src={video.videoUrl} type="video/mp4" />
                      {locale === 'zh'
                        ? '您的浏览器不支持视频播放。'
                        : 'Your browser does not support the video tag.'}
                    </video>
                  </div>
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center cursor-pointer"
                    style={{ background: '#05070A' }}
                    onClick={() => setPlayingVideo(video.id)}
                  >
                    {video.thumbnailUrl ? (
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title[locale]}
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-300"
                      />
                    ) : (
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 border-[0.5px] border-white/30 flex items-center justify-center group-hover:border-space-cold-blue group-hover:shadow-[0_0_5px_rgba(0,122,255,0.25)] transition-all duration-300">
                          <Play className="w-8 h-8 text-white ml-1" fill="white" />
                        </div>
                        <p className="text-white mt-4 text-sm font-mono uppercase tracking-wider">
                          {locale === 'zh' ? '点击播放' : 'Click to Play'}
                        </p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-lg mb-1">
                        {video.title[locale]}
                      </h3>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">
                  {video.title[locale]}
                </h3>
                <p className="text-space-body leading-relaxed">
                  {video.description[locale]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
