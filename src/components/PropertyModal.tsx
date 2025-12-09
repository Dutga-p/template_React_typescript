import { useState, useEffect } from 'react';
import type { Property } from '../types';

interface PropertyModalProps {
    property: Property;
    onClose: () => void;
}

export default function PropertyModal({ property, onClose }: PropertyModalProps) {
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0
        }).format(price);
    };

    const nextPhoto = () => {
        setCurrentPhotoIndex((prev) =>
            prev === property.photos.length - 1 ? 0 : prev + 1
        );
    };

    const prevPhoto = () => {
        setCurrentPhotoIndex((prev) =>
            prev === 0 ? property.photos.length - 1 : prev - 1
        );
    };

    const amenitiesList = [
        { key: 'swimmingPool', label: 'Swimming Pool', icon: '🏊' },
        { key: 'internet', label: 'Internet', icon: '📶' },
        { key: 'turkishBath', label: 'Turkish Bath', icon: '🛁' },
        { key: 'sauna', label: 'Sauna', icon: '🧖' },
        { key: 'elevator', label: 'Elevator', icon: '🛗' },
        { key: 'wineCellar', label: 'Wine Cellar', icon: '🍷' },
        { key: 'gym', label: 'Gym', icon: '💪' },
        { key: 'garden', label: 'Garden', icon: '🌳' },
        { key: 'terrace', label: 'Terrace', icon: '🏡' },
        { key: 'balcony', label: 'Balcony', icon: '🪟' }
    ];

    return (
        <div className="fixed top-0 left-0 w-full h-full bg-black/90 z-[2000] overflow-y-auto flex items-center justify-center p-8 animate-fadeIn" onClick={onClose}>
            <div className="bg-slate-800 rounded-2xl max-w-[1200px] w-full max-h-[90vh] overflow-y-auto relative animate-slideUp" onClick={(e) => e.stopPropagation()}>
                <button className="absolute top-6 right-6 bg-black/50 border-none text-white text-4xl w-10 h-10 rounded-full cursor-pointer flex items-center justify-center transition-all duration-150 z-10 hover:bg-[var(--primary-color)] hover:rotate-90" onClick={onClose}>
                    &times;
                </button>

                <div className="relative h-[500px] md:h-[300px] overflow-hidden">
                    <img
                        src={property.photos[currentPhotoIndex]}
                        alt={`${property.title} - Photo ${currentPhotoIndex + 1}`}
                        className="w-full h-full object-cover"
                    />
                    {property.photos.length > 1 && (
                        <>
                            <button className="absolute top-1/2 -translate-y-1/2 left-6 bg-black/50 border-none text-white text-4xl w-[50px] h-[50px] rounded-full cursor-pointer transition-all duration-150 hover:bg-[var(--primary-color)]" onClick={prevPhoto}>
                                &lt;
                            </button>
                            <button className="absolute top-1/2 -translate-y-1/2 right-6 bg-black/50 border-none text-white text-4xl w-[50px] h-[50px] rounded-full cursor-pointer transition-all duration-150 hover:bg-[var(--primary-color)]" onClick={nextPhoto}>
                                &gt;
                            </button>
                        </>
                    )}
                </div>

                <div className="p-12">
                    <div className="flex justify-between items-start mb-8 gap-8 flex-wrap">
                        <div className="flex-1">
                            <h2 className="mb-4">{property.title}</h2>
                            <p className="text-slate-300 mb-4 flex items-center gap-2">
                                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {property.location}
                            </p>
                            <div className="flex gap-2 flex-wrap">
                                {(property.type === 'sale' || property.type === 'both') && (
                                    <span className="px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-md border border-white/20 bg-green-500/90 text-white">For Sale</span>
                                )}
                                {(property.type === 'rent' || property.type === 'both') && (
                                    <span className="px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-md border border-white/20 bg-blue-500/90 text-white">For Rent</span>
                                )}
                            </div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-[var(--primary-color)] mb-2">
                                {property.salePrice && formatPrice(property.salePrice)}
                                {property.salePrice && property.rentPrice && ' / '}
                                {property.rentPrice && `${formatPrice(property.rentPrice)}/mo`}
                            </div>
                            {property.administration && (
                                <div className="text-slate-300">Admin: {formatPrice(property.administration)}/mo</div>
                            )}
                        </div>
                    </div>

                    <p className="mb-8 text-slate-300">{property.description}</p>

                    <h3 className="mb-4">Property Details</h3>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-6 mb-8 p-8 bg-slate-700 rounded-xl">
                        <div className="text-center">
                            <div className="text-slate-400 text-sm mb-2">Rooms</div>
                            <div className="text-xl font-semibold text-[var(--primary-color)]">{property.rooms}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-slate-400 text-sm mb-2">Bathrooms</div>
                            <div className="text-xl font-semibold text-[var(--primary-color)]">{property.bathrooms}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-slate-400 text-sm mb-2">Parking</div>
                            <div className="text-xl font-semibold text-[var(--primary-color)]">{property.parking}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-slate-400 text-sm mb-2">Built Area</div>
                            <div className="text-xl font-semibold text-[var(--primary-color)]">{property.builtArea} m²</div>
                        </div>
                        <div className="text-center">
                            <div className="text-slate-400 text-sm mb-2">Total Area</div>
                            <div className="text-xl font-semibold text-[var(--primary-color)]">{property.totalArea} m²</div>
                        </div>
                        <div className="text-center">
                            <div className="text-slate-400 text-sm mb-2">Floors</div>
                            <div className="text-xl font-semibold text-[var(--primary-color)]">{property.floors}</div>
                        </div>
                    </div>

                    <h3 className="mb-4">Amenities</h3>
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] md:grid-cols-1 gap-4 mb-8">
                        {amenitiesList.map(amenity => (
                            <div
                                key={amenity.key}
                                className={`flex items-center gap-2 p-4 bg-slate-700 rounded-lg text-slate-300 opacity-50 ${property.amenities[amenity.key as keyof typeof property.amenities] ? 'text-[var(--primary-color)] border border-[var(--primary-color)] opacity-100' : ''}`}
                            >
                                <span>{amenity.icon}</span>
                                <span>{amenity.label}</span>
                            </div>
                        ))}
                    </div>

                    <h3 className="mb-4">Contact Agent</h3>
                    <div className="flex md:flex-col md:text-center gap-6 p-8 bg-slate-700 rounded-xl items-center">
                        <img
                            className="w-20 h-20 rounded-full object-cover border-4 border-[var(--primary-color)]"
                            src={property.agent.photo}
                            alt={property.agent.name}
                        />
                        <div>
                            <h4 className="mb-2">{property.agent.name}</h4>
                            <p className="text-slate-400 mb-2">{property.agent.position}</p>
                            <div className="flex md:flex-col md:items-center gap-2 text-slate-300 text-sm">
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    {property.agent.phone}
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    {property.agent.email}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
