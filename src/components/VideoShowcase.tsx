'use client';

import { useTranslation } from 'react-i18next';
import { Video } from '@/data/videos';
import { Play } from 'lucide-react';
import { useState } from 'react';

interface VideoShowcaseProps {
  videos: Video[];
}

export default function VideoShowcase({ videos }: VideoShowcaseProps) {
  const { i18n } = useTranslation();
  const locale = (i18n.language?.startsWith('zh') ? 'zh' : 'en') as 'en' | 'zh';
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#002B5B] mb-4">
            {locale === 'zh' ? '产品视频展示' : 'Product Video Showcase'}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {locale === 'zh'
              ? '观看我们的智能机器人在实际应用中的表现'
              : 'Watch our intelligent robots in action'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative aspect-video bg-gray-900">
                {playingVideo === video.id ? (
                  <video
                    controls
                    autoPlay
                    className="w-full h-full object-cover"
                    onEnded={() => setPlayingVideo(null)}
                  >
                    <source src={video.videoUrl} type="video/mp4" />
                    {locale === 'zh'
                      ? '您的浏览器不支持视频播放。'
                      : 'Your browser does not support the video tag.'}
                  </video>
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center cursor-pointer bg-gradient-to-br from-[#002B5B] to-[#004080]"
                    onClick={() => setPlayingVideo(video.id)}
                  >
                    {video.thumbnailUrl ? (
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title[locale]}
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                      />
                    ) : (
                      <div className="flex flex-col items-center">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
                          <Play className="w-10 h-10 text-white ml-1" fill="white" />
                        </div>
                        <p className="text-white mt-4 text-sm font-medium">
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
                <h3 className="text-xl font-bold text-[#002B5B] mb-3">
                  {video.title[locale]}
                </h3>
                <p className="text-gray-600 leading-relaxed">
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
