export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center p-16">
            <div className="w-[50px] h-[50px] border-4 border-white/10 border-t-[var(--primary-color)] rounded-full animate-spin mb-6"></div>
            <p>Loading amazing properties...</p>
        </div>
    );
}
