import { useState } from 'react';
import type { Property, PropertyFilters } from '../types';
import PropertyCard from './PropertyCard';

interface PropertyGridProps {
    properties: Property[];
    onPropertyClick: (propertyId: number) => void;
    showFilters?: boolean;
}

export default function PropertyGrid({ properties, onPropertyClick, showFilters = false }: PropertyGridProps) {
    const [filters, setFilters] = useState<PropertyFilters>({});

    const handleFilterChange = (key: keyof PropertyFilters, value: string | number) => {
        setFilters(prev => ({
            ...prev,
            [key]: value === '' ? undefined : value
        }));
    };

    const filteredProperties = properties.filter(property => {
        if (filters.type && property.type !== filters.type && property.type !== 'both') {
            return false;
        }

        if (filters.minPrice) {
            const price = property.salePrice || property.rentPrice || 0;
            if (price < filters.minPrice) return false;
        }

        if (filters.maxPrice) {
            const price = property.salePrice || property.rentPrice || 0;
            if (price > filters.maxPrice) return false;
        }

        if (filters.rooms && property.rooms < filters.rooms) {
            return false;
        }

        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            return property.title.toLowerCase().includes(searchLower) ||
                property.location.toLowerCase().includes(searchLower);
        }

        return true;
    });

    return (
        <>
            {showFilters && (
                <div className="flex gap-6 mb-16 flex-wrap p-8 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-3xl border border-white/10 shadow-2xl">
                    <div className="flex-1 min-w-[220px]">
                        <label className="block mb-3 font-bold text-slate-200 text-sm uppercase tracking-wide" htmlFor="filter-type">
                            <span className="flex items-center gap-2">
                                <span>🏠</span>
                                <span>Property Type</span>
                            </span>
                        </label>
                        <select
                            id="filter-type"
                            className="w-full p-4 bg-slate-700/80 backdrop-blur-sm border-2 border-white/10 rounded-xl text-slate-50 font-medium transition-all duration-300 focus:outline-none focus:border-[var(--primary-color)] focus:shadow-[0_0_0_4px_rgba(37,99,235,0.2)] hover:border-white/20"
                            onChange={(e) => handleFilterChange('type', e.target.value)}
                        >
                            <option value="">All Types</option>
                            <option value="sale">For Sale</option>
                            <option value="rent">For Rent</option>
                            <option value="both">Sale & Rent</option>
                        </select>
                    </div>
                    <div className="flex-1 min-w-[220px]">
                        <label className="block mb-3 font-bold text-slate-200 text-sm uppercase tracking-wide" htmlFor="filter-min-price">
                            <span className="flex items-center gap-2">
                                <span>💰</span>
                                <span>Min Price</span>
                            </span>
                        </label>
                        <input
                            type="number"
                            id="filter-min-price"
                            placeholder="Minimum price"
                            className="w-full p-4 bg-slate-700/80 backdrop-blur-sm border-2 border-white/10 rounded-xl text-slate-50 font-medium transition-all duration-300 focus:outline-none focus:border-[var(--primary-color)] focus:shadow-[0_0_0_4px_rgba(37,99,235,0.2)] hover:border-white/20"
                            onChange={(e) => handleFilterChange('minPrice', e.target.value ? Number(e.target.value) : '')}
                        />
                    </div>
                    <div className="flex-1 min-w-[220px]">
                        <label className="block mb-3 font-bold text-slate-200 text-sm uppercase tracking-wide" htmlFor="filter-max-price">
                            <span className="flex items-center gap-2">
                                <span>💵</span>
                                <span>Max Price</span>
                            </span>
                        </label>
                        <input
                            type="number"
                            id="filter-max-price"
                            placeholder="Maximum price"
                            className="w-full p-4 bg-slate-700/80 backdrop-blur-sm border-2 border-white/10 rounded-xl text-slate-50 font-medium transition-all duration-300 focus:outline-none focus:border-[var(--primary-color)] focus:shadow-[0_0_0_4px_rgba(37,99,235,0.2)] hover:border-white/20"
                            onChange={(e) => handleFilterChange('maxPrice', e.target.value ? Number(e.target.value) : '')}
                        />
                    </div>
                    <div className="flex-1 min-w-[220px]">
                        <label className="block mb-3 font-bold text-slate-200 text-sm uppercase tracking-wide" htmlFor="filter-rooms">
                            <span className="flex items-center gap-2">
                                <span>🛏️</span>
                                <span>Rooms</span>
                            </span>
                        </label>
                        <select
                            id="filter-rooms"
                            className="w-full p-4 bg-slate-700/80 backdrop-blur-sm border-2 border-white/10 rounded-xl text-slate-50 font-medium transition-all duration-300 focus:outline-none focus:border-[var(--primary-color)] focus:shadow-[0_0_0_4px_rgba(37,99,235,0.2)] hover:border-white/20"
                            onChange={(e) => handleFilterChange('rooms', e.target.value ? Number(e.target.value) : '')}
                        >
                            <option value="">Any</option>
                            <option value="1">1+</option>
                            <option value="2">2+</option>
                            <option value="3">3+</option>
                            <option value="4">4+</option>
                            <option value="5">5+</option>
                        </select>
                    </div>
                    <div className="flex-1 min-w-[220px]">
                        <label className="block mb-3 font-bold text-slate-200 text-sm uppercase tracking-wide" htmlFor="filter-search">
                            <span className="flex items-center gap-2">
                                <span>🔍</span>
                                <span>Search</span>
                            </span>
                        </label>
                        <input
                            type="text"
                            id="filter-search"
                            placeholder="Search by title or location..."
                            className="w-full p-4 bg-slate-700/80 backdrop-blur-sm border-2 border-white/10 rounded-xl text-slate-50 font-medium transition-all duration-300 focus:outline-none focus:border-[var(--primary-color)] focus:shadow-[0_0_0_4px_rgba(37,99,235,0.2)] hover:border-white/20"
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                        />
                    </div>
                </div>
            )}

            {filteredProperties.length > 0 ? (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(380px,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(340px,1fr))] md:grid-cols-1 gap-10 mb-16">
                    {filteredProperties.map(property => (
                        <PropertyCard
                            key={property.id}
                            property={property}
                            onClick={() => onPropertyClick(property.id)}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center p-20 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-3xl border border-white/10">
                    <div className="text-6xl mb-6">🔍</div>
                    <h3 className="text-3xl font-bold mb-4 text-slate-200">No properties found</h3>
                    <p className="text-slate-400 text-xl">Try adjusting your filters to see more results</p>
                </div>
            )}
        </>
    );
}
