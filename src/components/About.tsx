import type { Company } from '../types';

interface AboutProps {
    company: Company;
}

export default function About({ company }: AboutProps) {
    return (
        <section className="py-20 mt-[70px] relative">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent pointer-events-none"></div>

            <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-4xl sm:text-3xl font-black mb-5 bg-gradient-to-r from-[var(--primary-color)] via-purple-500 to-[var(--secondary-color)] bg-clip-text text-transparent leading-tight">
                        About Us
                    </h2>
                    <p className="text-slate-300 text-xl md:text-lg max-w-3xl mx-auto leading-relaxed">
                        Learn more about our company and values
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="group p-8 backdrop-blur-sm rounded-3xl border border-white/10 transition-all duration-500 hover:border-[var(--primary-color)] hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 mb-5 rounded-2xl bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)] flex items-center justify-center text-2xl shadow-lg shadow-blue-500/50">
                                🎯
                            </div>
                            <h3 className="text-2xl font-bold text-[var(--primary-color)] mb-5">Our Mission</h3>
                            <p className="text-slate-300 leading-relaxed text-base">{company.mission}</p>
                        </div>
                    </div>

                    <div className="group p-8 backdrop-blur-sm rounded-3xl border border-white/10 transition-all duration-500 hover:border-[var(--secondary-color)] hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 mb-5 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl shadow-lg shadow-purple-500/50">
                                🚀
                            </div>
                            <h3 className="text-2xl font-bold text-[var(--secondary-color)] mb-5">Our Vision</h3>
                            <p className="text-slate-300 leading-relaxed text-base">{company.vision}</p>
                        </div>
                    </div>

                    <div className="group p-8 backdrop-blur-sm rounded-3xl border border-white/10 transition-all duration-500 hover:border-cyan-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 mb-5 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/50">
                                📞
                            </div>
                            <h3 className="text-2xl font-bold text-cyan-400 mb-5">Contact Info</h3>
                            <div className="flex flex-col gap-4">
                                <div className="flex items-start gap-3 text-slate-300 text-base">
                                    <svg className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span className="leading-relaxed">{company.location}</span>
                                </div>
                                <div className="flex items-start gap-3 text-slate-300 text-base">
                                    <svg className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <span className="leading-relaxed">{company.phone}</span>
                                </div>
                                <div className="flex items-start gap-3 text-slate-300 text-base">
                                    <svg className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span className="leading-relaxed">{company.email}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
