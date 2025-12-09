import type { ApiData } from './types';

// Mock API data structure
const mockApiData: ApiData = {
    company: {
        name: "Premium Real Estate Group",
        primaryColor: "#60A5FA", // Light sky blue - fresh and modern
        secondaryColor: "#A78BFA", // Light lavender - soft and elegant
        logo: "https://via.placeholder.com/200x80/64748b/ffffff?text=LOGO",
        presentationImage: "https://via.placeholder.com/1920x600/475569/ffffff?text=Premium+Real+Estate",
        mission: "To provide exceptional real estate services with integrity, professionalism, and a commitment to exceeding our clients' expectations in every transaction.",
        vision: "To be the most trusted and innovative real estate agency, transforming the way people buy, sell, and invest in properties through cutting-edge technology and personalized service.",
        location: "123 Main Street, Downtown Business District, City 12345",
        phone: "+1 (555) 123-4567",
        email: "info@premiumrealestate.com",
        socialMedia: {
            facebook: "https://facebook.com/premiumrealestate",
            instagram: "https://instagram.com/premiumrealestate",
            twitter: "https://twitter.com/premiumrealestate",
            linkedin: "https://linkedin.com/company/premiumrealestate",
            whatsapp: "https://wa.me/15551234567"
        }
    },
    properties: generateMockProperties(250)
};

// Function to generate mock properties
function generateMockProperties(count: number) {
    const properties = [];
    const propertyTypes: ('sale' | 'rent' | 'both')[] = ['sale', 'rent', 'both'];
    const propertyCategories = ['Apartment', 'House', 'Condo', 'Villa', 'Penthouse', 'Studio'];
    const locations = ['Downtown', 'Suburbs', 'Beachfront', 'Mountain View', 'City Center', 'Residential Area'];

    for (let i = 1; i <= count; i++) {
        const type = propertyTypes[Math.floor(Math.random() * propertyTypes.length)];
        const category = propertyCategories[Math.floor(Math.random() * propertyCategories.length)];
        const location = locations[Math.floor(Math.random() * locations.length)];
        const hasAdministration = Math.random() > 0.5;
        const rooms = Math.floor(Math.random() * 5) + 1;
        const bathrooms = Math.floor(Math.random() * 4) + 1;
        const parking = Math.floor(Math.random() * 3);
        const floors = Math.floor(Math.random() * 3) + 1;
        const builtArea = Math.floor(Math.random() * 200) + 50;
        const totalArea = builtArea + Math.floor(Math.random() * 100);

        properties.push({
            id: i,
            title: `Luxury ${category} in ${location}`,
            type: type,
            salePrice: type === 'sale' || type === 'both' ? Math.floor(Math.random() * 900000) + 100000 : null,
            rentPrice: type === 'rent' || type === 'both' ? Math.floor(Math.random() * 4000) + 500 : null,
            administration: hasAdministration ? Math.floor(Math.random() * 300) + 50 : null,
            rooms: rooms,
            bathrooms: bathrooms,
            parking: parking,
            builtArea: builtArea,
            totalArea: totalArea,
            location: `${Math.floor(Math.random() * 999) + 1} ${location} Street, City`,
            floors: floors,
            description: `Beautiful ${category.toLowerCase()} featuring modern design and premium finishes. Perfect for ${type === 'sale' ? 'investment' : 'comfortable living'}.`,
            photos: [
                `https://via.placeholder.com/800x600/64748b/ffffff?text=Property+${i}+Photo+1`,
                `https://via.placeholder.com/800x600/475569/ffffff?text=Property+${i}+Photo+2`,
                `https://via.placeholder.com/800x600/64748b/ffffff?text=Property+${i}+Photo+3`,
                `https://via.placeholder.com/800x600/475569/ffffff?text=Property+${i}+Photo+4`
            ],
            amenities: {
                swimmingPool: Math.random() > 0.6,
                internet: Math.random() > 0.3,
                turkishBath: Math.random() > 0.7,
                sauna: Math.random() > 0.7,
                elevator: floors > 1 ? Math.random() > 0.4 : false,
                wineCellar: Math.random() > 0.8,
                gym: Math.random() > 0.6,
                garden: Math.random() > 0.5,
                terrace: Math.random() > 0.5,
                balcony: Math.random() > 0.4
            },
            agent: {
                name: `Agent ${String.fromCharCode(65 + (i % 26))}`,
                photo: `https://via.placeholder.com/150x150/64748b/ffffff?text=Agent+${i % 10}`,
                phone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
                email: `agent${i % 10}@premiumrealestate.com`,
                position: i % 3 === 0 ? 'Senior Agent' : i % 3 === 1 ? 'Property Specialist' : 'Real Estate Consultant'
            },
            createdAt: new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000).toISOString()
        });
    }

    // Sort by creation date (most recent first)
    return properties.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

// Simulate API fetch
export async function fetchApiData(): Promise<ApiData> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // In production, replace this with actual API call:
    // const response = await fetch('YOUR_API_ENDPOINT');
    // return await response.json();

    return mockApiData;
}
