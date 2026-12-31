import type { VideoEmbedProps } from '@/types';

export function VideoEmbed({ src, title, caption }: VideoEmbedProps) {
  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(src);

  return (
    <figure className="my-10 bg-background">
      <div className="aspect-video w-full overflow-hidden rounded-xl border border-rule bg-black">
        {isDirectVideo ? (
          <video controls className="h-full w-full object-contain" title={title}>
            <source src={src} />
            Your browser does not support video playback.
          </video>
        ) : (
          <iframe
            src={src}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        )}
      </div>
      {caption ? (
        <figcaption className="mt-3 text-xs leading-relaxed text-subtle">
          <span className="mr-2 font-mono">Video</span>
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
