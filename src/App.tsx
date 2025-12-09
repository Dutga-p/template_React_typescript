import { useState, useEffect } from 'react';
import type { ApiData } from './types';
import { fetchApiData } from './api';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertyGrid from './components/PropertyGrid';
import PropertyModal from './components/PropertyModal';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loading from './components/Loading';
import './App.css';

type View = 'home' | 'properties' | 'about' | 'contact';

function App() {
  const [apiData, setApiData] = useState<ApiData | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<number | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await fetchApiData();
      setApiData(data);

      // Apply dynamic theming
      applyTheme(data.company.primaryColor, data.company.secondaryColor);

      // Update page title
      document.title = data.company.name;
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyTheme = (primaryColor: string, secondaryColor: string) => {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', primaryColor);
    root.style.setProperty('--secondary-color', secondaryColor);

    // Generate lighter and darker variants
    root.style.setProperty('--primary-light', adjustColor(primaryColor, 20));
    root.style.setProperty('--primary-dark', adjustColor(primaryColor, -20));
    root.style.setProperty('--secondary-light', adjustColor(secondaryColor, 20));
    root.style.setProperty('--secondary-dark', adjustColor(secondaryColor, -20));

    // Update shadow glow to use primary color
    const rgb = hexToRgb(primaryColor);
    root.style.setProperty('--shadow-glow', `0 0 30px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.4)`);
  };

  const adjustColor = (color: string, percent: number): string => {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255))
      .toString(16).slice(1);
  };

  const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
    const num = parseInt(hex.replace('#', ''), 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  };

  const handleViewChange = (view: View) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePropertyClick = (propertyId: number) => {
    setSelectedPropertyId(propertyId);
  };

  const handleCloseModal = () => {
    setSelectedPropertyId(null);
  };

  if (loading || !apiData) {
    return <Loading />;
  }

  const selectedProperty = selectedPropertyId
    ? apiData.properties.find(p => p.id === selectedPropertyId)
    : null;

  const recentProperties = apiData.properties.slice(0, 3);

  return (
    <div className="app">
      <Navbar
        logo={apiData.company.logo}
        companyName={apiData.company.name}
        currentView={currentView}
        onViewChange={handleViewChange}
      />

      {currentView === 'home' && (
        <>
          <Hero
            image={apiData.company.presentationImage}
            title={`Welcome to ${apiData.company.name}`}
            subtitle="Find Your Dream Property"
          />

          <section className="section">
            <div className="container">
              <div className="section-header">
                <h2 className="section-title">Featured Properties</h2>
                <p className="section-subtitle">Explore our most recent and exclusive listings</p>
              </div>
              <PropertyGrid
                properties={recentProperties}
                onPropertyClick={handlePropertyClick}
              />
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => handleViewChange('properties')}
                >
                  View All Properties
                </button>
              </div>
            </div>
          </section>

          <About company={apiData.company} />

          <section className="section blog-section">
            <div className="container">
              <div className="section-header">
                <h2 className="section-title">Latest Insights</h2>
                <p className="section-subtitle">Stay informed with our real estate news and tips</p>
              </div>
              <div className="blog-grid">
                <article className="blog-card">
                  <img className="blog-image" src="https://via.placeholder.com/400x200/64748b/ffffff?text=Real+Estate+Trends" alt="Blog post" />
                  <div className="blog-content">
                    <p className="blog-date">December 5, 2025</p>
                    <h3 className="blog-title">2025 Real Estate Market Trends</h3>
                    <p className="blog-excerpt">Discover the latest trends shaping the real estate market.</p>
                    <button className="btn btn-secondary">Read More</button>
                  </div>
                </article>
                <article className="blog-card">
                  <img className="blog-image" src="https://via.placeholder.com/400x200/475569/ffffff?text=Investment+Tips" alt="Blog post" />
                  <div className="blog-content">
                    <p className="blog-date">December 3, 2025</p>
                    <h3 className="blog-title">Smart Property Investment Tips</h3>
                    <p className="blog-excerpt">Learn how to make informed investment decisions.</p>
                    <button className="btn btn-secondary">Read More</button>
                  </div>
                </article>
                <article className="blog-card">
                  <img className="blog-image" src="https://via.placeholder.com/400x200/64748b/ffffff?text=Home+Buying+Guide" alt="Blog post" />
                  <div className="blog-content">
                    <p className="blog-date">December 1, 2025</p>
                    <h3 className="blog-title">First-Time Home Buyer's Guide</h3>
                    <p className="blog-excerpt">Everything you need to know about your first home.</p>
                    <button className="btn btn-secondary">Read More</button>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <Contact company={apiData.company} />
        </>
      )}

      {currentView === 'properties' && (
        <section className="section properties-view">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">All Properties</h2>
              <p className="section-subtitle">Browse our complete collection of {apiData.properties.length} available properties</p>
            </div>
            <PropertyGrid
              properties={apiData.properties}
              onPropertyClick={handlePropertyClick}
              showFilters={true}
            />
          </div>
        </section>
      )}

      {currentView === 'about' && (
        <About company={apiData.company} />
      )}

      {currentView === 'contact' && (
        <Contact company={apiData.company} fullPage={true} />
      )}

      <Footer company={apiData.company} onViewChange={handleViewChange} />

      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
