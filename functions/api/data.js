export async function onRequestGet() {
  const profileData = {
    profile: {
      name: "@msakiya",
      bio: "Welcome to my digital space! ✨\nCheck out my latest content and projects.",
      avatar: "https://ui-avatars.com/api/?name=msakiya&background=1a1a1a&color=fafafa&size=256",
    },
    widgets: [
      {
        id: "video-1",
        type: "video",
        title: "My latest TikTok",
        url: "https://www.tiktok.com/embed/v2/7165628675127020846", // Placeholder video embed URL
      },
      {
        id: "link-1",
        type: "link",
        title: "Visit my Website",
        url: "https://example.com",
      },
      {
        id: "image-1",
        type: "image",
        title: "My Setup",
        url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
        alt: "Desk setup with laptop and plants",
      },
      {
        id: "contact-1",
        type: "email",
        title: "Business Inquiries",
        url: "mailto:hello@example.com",
      },
      {
        id: "contact-2",
        type: "phone",
        title: "Call Me",
        url: "tel:+1234567890",
      },
    ],
  };

  return new Response(JSON.stringify(profileData), {
    headers: {
      "Content-Type": "application/json",
      // Add CORS headers just in case we need local testing cross-origin
      "Access-Control-Allow-Origin": "*",
    },
  });
}
