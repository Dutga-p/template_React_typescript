import type { Property } from '../types';

interface PropertyCardProps {
    property: Property;
    onClick: () => void;
}

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0
        }).format(price);
    };

    const getPrice = () => {
        if (property.salePrice && property.rentPrice) {
            return `${formatPrice(property.salePrice)} / ${formatPrice(property.rentPrice)}/mo`;
        } else if (property.salePrice) {
            return formatPrice(property.salePrice);
        } else if (property.rentPrice) {
            return `${formatPrice(property.rentPrice)}/mo`;
        }
        return 'Contact for price';
    };

    return (
        <div
            className="backdrop-blur-sm rounded-2xl bg-gradient-to-t from-gray-100 to-gray-200 overflow-hidden transition-all duration-500 border border-white/10 relative cursor-pointer hover:-translate-y-3 hover:shadow-2xl hover:shadow-blue-500/20 hover:border-[var(--primary-color)] group"
            onClick={onClick}
        >
            <div className="overflow-hidden relative h-[260px]">
                <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={property.photos[0]}
                    alt={property.title}
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-3 left-3 flex gap-2 flex-wrap z-10">
                    {(property.type === 'sale' || property.type === 'both') && (
                        <span className="px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border border-white/30 bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg">
                            FOR SALE
                        </span>
                    )}
                    {(property.type === 'rent' || property.type === 'both') && (
                        <span className="px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border border-white/30 bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg">
                            FOR RENT
                        </span>
                    )}
                    {property.administration && (
                        <span className="px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border border-white/30 bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg">
                            ${(property.administration / 1000).toFixed(1)}K/mo
                        </span>
                    )}
                </div>
            </div>

            <div className="p-6">
                <div className="text-2xl font-extrabold bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] bg-clip-text text-transparent mb-2">
                    {getPrice()}
                </div>
                <h3 className="text-lg font-bold mb-4 text-slate-50 line-clamp-2 leading-snug">{property.title}</h3>

                <div className="flex gap-5 flex-wrap">
                    <div className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                        <span className="text-lg">🛏️</span>
                        <span>{property.rooms}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                        <span className="text-lg">🛁</span>
                        <span>{property.bathrooms}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                        <span className="text-lg">📐</span>
                        <span>{property.builtArea}m²</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                        <span className="text-lg">🚗</span>
                        <span>{property.parking}</span>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/95 to-transparent p-6 translate-y-full transition-all duration-500 flex justify-center items-end group-hover:translate-y-0">
                <button className="px-8 py-3.5 rounded-xl font-bold cursor-pointer border-none transition-all duration-300 inline-flex items-center gap-2.5 text-sm bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] text-white shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 hover:scale-105">
                    <span>View Details</span>
                    <span className="text-base">→</span>
                </button>
            </div>
        </div>
    );
}
