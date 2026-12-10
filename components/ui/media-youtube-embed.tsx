type MediaYoutubeEmbedProps = {
  videoId: string;
  title: string;
  className?: string;
};

export function MediaYoutubeEmbed({ videoId, title, className }: MediaYoutubeEmbedProps) {
  return (
    <div
      className={
        className ??
        "relative aspect-video overflow-hidden rounded-xl border border-border bg-black shadow-md ring-1 ring-black/5"
      }
    >
      <iframe
        title={title}
        src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`}
        className="absolute inset-0 size-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}