
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './ui/Button';
import { GoogleGenAI } from '@google/genai';

const Hero: React.FC = () => {
  const navigate = useNavigate();
  const [imageUrl, setImageUrl] = useState("https://picsum.photos/1920/1080?grayscale&blur=2");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const generateImage = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: 'A dimly lit, luxurious and exclusive nightclub with a modern art deco style. Palm tree silhouettes are subtly visible. The mood is sophisticated and mysterious. Photorealistic, 8k, cinematic lighting.',
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '16:9',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
          const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
          const fullImageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;

          const img = new Image();
          img.src = fullImageUrl;
          img.onload = () => {
            setImageUrl(fullImageUrl);
            setIsLoading(false);
          };
        }
      } catch (error) {
        console.error("Failed to generate hero image:", error);
        setIsLoading(false);
      }
    };

    generateImage();
  }, []);

  const handleJoinWaitlistClick = () => {
    navigate('/waitlist');
  };

  return (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden palm-overlay">
       <div 
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000" 
        style={{
          backgroundImage: `url('${imageUrl}')`,
          opacity: isLoading ? 0.5 : 1,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent"></div>
      </div>
      
      <div className="relative z-10 text-center px-4">
        <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase chrome-text animate-shimmer">
          Cabana
        </h1>
        <p className="mt-4 text-lg md:text-xl text-neutral-300 tracking-wide font-light">
          Luxury. Exclusivity. Connection.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" onClick={handleJoinWaitlistClick}>
            Join Waitlist
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/membership')}>
            Apply for Membership
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
