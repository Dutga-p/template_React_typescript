interface HeroProps {
    image: string;
    title: string;
    subtitle: string;
}

export default function Hero({ image, title, subtitle }: HeroProps) {
    return (
        <section className="mt-[70px] h-[600px] md:h-[500px] sm:h-[400px] relative overflow-hidden flex items-center justify-center">
            <img className="absolute inset-0 w-full h-full object-cover brightness-[0.4] scale-105" src={image} alt="Company presentation" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-purple-900/30 to-blue-900/40"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>

            <div className="relative z-10 text-center max-w-5xl px-8 animate-fadeInUp">
                <h1 className="text-6xl lg:text-5xl md:text-4xl sm:text-3xl font-black mb-6 drop-shadow-[0_8px_24px_rgba(0,0,0,0.8)] leading-tight">
                    <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                        {title}
                    </span>
                </h1>
                <p className="text-2xl text-center md:text-xl sm:text-lg font-medium text-blue-100 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] leading-relaxed mx-auto mb-10">
                    {subtitle}
                </p>

                <div className="flex gap-4 justify-center flex-wrap">
                    <button className="px-8 py-4 rounded-xl font-bold text-base bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] text-white shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 hover:scale-105 transition-all duration-300 border-2 border-white/20">
                        Explore Properties
                    </button>
                    <button className="px-8 py-4 rounded-xl font-bold text-base bg-white/10 backdrop-blur-md text-white shadow-xl border-2 border-white/30 hover:bg-white/20 hover:scale-105 transition-all duration-300">
                        Learn More
                    </button>
                </div>
            </div>

            {/* Animated gradient orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </section>
    );
}
