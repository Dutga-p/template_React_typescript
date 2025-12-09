// TypeScript types for the real estate application

export interface Company {
    name: string;
    primaryColor: string;
    secondaryColor: string;
    logo: string;
    presentationImage: string;
    mission: string;
    vision: string;
    location: string;
    phone: string;
    email: string;
    socialMedia: {
        facebook: string;
        instagram: string;
        twitter: string;
        linkedin: string;
        whatsapp: string;
    };
}

export interface Agent {
    name: string;
    photo: string;
    phone: string;
    email: string;
    position: string;
}

export interface Amenities {
    swimmingPool: boolean;
    internet: boolean;
    turkishBath: boolean;
    sauna: boolean;
    elevator: boolean;
    wineCellar: boolean;
    gym: boolean;
    garden: boolean;
    terrace: boolean;
    balcony: boolean;
}

export interface Property {
    id: number;
    title: string;
    type: 'sale' | 'rent' | 'both';
    salePrice: number | null;
    rentPrice: number | null;
    administration: number | null;
    rooms: number;
    bathrooms: number;
    parking: number;
    builtArea: number;
    totalArea: number;
    location: string;
    floors: number;
    description: string;
    photos: string[];
    amenities: Amenities;
    agent: Agent;
    createdAt: string;
}

export interface ApiData {
    company: Company;
    properties: Property[];
}

export interface PropertyFilters {
    type?: string;
    minPrice?: number;
    maxPrice?: number;
    rooms?: number;
    search?: string;
}
