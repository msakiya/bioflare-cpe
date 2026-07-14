import { useState, useEffect } from 'react';
import { Profile } from './components/Profile';
import { Widgets } from './components/Widgets';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // In local development with Vite without Wrangler, this might fail because /api/data doesn't exist.
    // For local dev fallback, we can use a mock if fetch fails.
    const fetchData = async () => {
      try {
        const response = await fetch('/api/data');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        console.warn("API fetch failed, falling back to mock data (useful for local dev without Wrangler).", err);
        // Fallback data for local development if /api/data isn't running
        setData({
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
              url: "https://www.tiktok.com/embed/v2/7165628675127020846",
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
              alt: "Desk setup",
            },
            {
              id: "contact-1",
              type: "email",
              title: "Business Inquiries",
              url: "mailto:hello@example.com",
            },
          ]
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error && !data) {
    return <div className="error">Error loading profile data.</div>;
  }

  return (
    <>
      <Profile profile={data?.profile} />
      <Widgets widgets={data?.widgets} />
    </>
  );
}

export default App;
