function LinkWidget({ widget, index }) {
  return (
    <a 
      href={widget.url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="widget widget-link"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <span className="widget-title">{widget.title}</span>
    </a>
  );
}

function ContactWidget({ widget, index }) {
  return (
    <a 
      href={widget.url} 
      className="widget widget-contact"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <span className="widget-title">{widget.title}</span>
    </a>
  );
}

function ImageWidget({ widget, index }) {
  return (
    <a 
      href={widget.url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="widget widget-image"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="widget-image-container">
        <img src={widget.url} alt={widget.alt || widget.title} />
        {widget.title && (
          <div className="widget-image-title">{widget.title}</div>
        )}
      </div>
    </a>
  );
}

function VideoWidget({ widget, index }) {
  // Determine if it's a vertical video (like tiktok/shorts) or horizontal
  // For this example, we assume tiktok embeds are vertical (default)
  const isHorizontal = widget.url.includes("youtube.com/embed") && !widget.url.includes("shorts");
  
  return (
    <div 
      className="widget widget-video"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {widget.title && (
        <div className="widget-video-title">{widget.title}</div>
      )}
      <div className={`widget-video-container ${isHorizontal ? 'horizontal' : ''}`}>
        <iframe 
          src={widget.url} 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export function Widgets({ widgets }) {
  if (!widgets || widgets.length === 0) return null;

  return (
    <div className="widgets-container">
      {widgets.map((widget, index) => {
        switch (widget.type) {
          case 'link':
            return <LinkWidget key={widget.id} widget={widget} index={index} />;
          case 'email':
          case 'phone':
            return <ContactWidget key={widget.id} widget={widget} index={index} />;
          case 'image':
            return <ImageWidget key={widget.id} widget={widget} index={index} />;
          case 'video':
            return <VideoWidget key={widget.id} widget={widget} index={index} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
