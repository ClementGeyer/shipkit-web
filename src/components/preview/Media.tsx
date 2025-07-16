"use client";

import Image from "next/image";

interface MediaContent {
  type: "video" | "image";
  alt: string;
  url: string;
}


interface MediaProps extends MediaContent {
  className?: string;
  aspect?: "square" | "video" | "circle" | "logo";
}

const Media: React.FC<MediaProps> = ({
  type,
  alt = "",
  url,
  className = "",
  aspect = "video",
}) => {
  if (!url) return null;

  const aspectClass = {
    square: "aspect-square",
    video: "aspect-video",
    circle: "aspect-square rounded-full",
    logo: "aspect-[5/1]",
  }[aspect || "square"];

  if (type === "video") {
    const isYouTube = url.includes("youtube.com") || url.includes("youtu.be");

    if (isYouTube) {
      const embedUrl = url
        .replace("watch?v=", "embed/")
        .replace("youtu.be/", "www.youtube.com/embed/");

      return (
        <div className={`relative w-full ${aspectClass}`}>
          <iframe
            src={embedUrl}
            className={`absolute inset-0 w-full h-full ${className}`}
            title={alt}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    }
    return (
      <div className={`relative w-full ${aspectClass}`}>
        <video
          autoPlay
          loop
          muted
          playsInline
          className={`w-full h-full object-cover absolute inset-0 ${className}`}
          src={url}
        />
      </div>
    );
  }

  if (type === "image") {
    return (
      <div className={`relative w-full ${aspectClass}`}>
        <Image
          src={url}
          alt={alt}
          fill
          sizes="100vw"
          className={`object-cover ${className}`}
          priority
        />
      </div>
    );
  }

  return null;
};

export default Media;
