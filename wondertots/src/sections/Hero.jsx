export default function Hero() {
    return (
        <section className="relative overflow-hidden">
            {/* ===== Floating circles background ===== */}

            <div className="absolute top-20 left-12 w-14 h-14 bg-pink-300/40 rounded-full float float-slow"></div>

            <div className="absolute top-32 right-24 w-12 h-12 bg-sky-300/40 rounded-full float"></div>

            <div className="absolute top-56 left-1/3 w-20 h-20 bg-purple-200/30 rounded-full float float-slow"></div>

            <div className="absolute top-72 right-1/4 w-16 h-16 bg-emerald-200/30 rounded-full float"></div>

            <div className="absolute bottom-44 left-20 w-14 h-14 bg-yellow-200/40 rounded-full float float-fast"></div>

            <div className="absolute bottom-32 right-16 w-10 h-10 bg-pink-200/50 rounded-full float"></div>

            <div className="absolute top-40 left-2/3 w-8 h-8 bg-sky-200/50 rounded-full float"></div>

            <div className="absolute bottom-24 left-1/2 w-10 h-10 bg-yellow-100/60 rounded-full float"></div>


            <div className="absolute top-16 left-1/4 w-4 h-4 bg-pink-200 rounded-full float float-tiny"></div>

            <div className="absolute top-48 right-1/3 w-3 h-3 bg-sky-200 rounded-full float float-tiny"></div>

            <div className="absolute top-64 left-16 w-4 h-4 bg-yellow-200 rounded-full float float-tiny"></div>

            <div className="absolute bottom-52 right-1/3 w-3 h-3 bg-emerald-200 rounded-full float float-tiny"></div>

            <div className="absolute bottom-40 left-1/4 w-4 h-4 bg-pink-100 rounded-full float float-tiny"></div>

            <div className="absolute bottom-20 right-1/2 w-3 h-3 bg-sky-100 rounded-full float float-tiny"></div>

            <div className="absolute top-1/3 right-12 w-2.5 h-2.5 bg-yellow-100 rounded-full float float-tiny"></div>

            <div className="absolute bottom-1/4 left-2/3 w-3 h-3 bg-purple-100 rounded-full float float-tiny"></div>


            {/* soft blobs */}
            <div className="absolute -top-16 -left-16 w-72 h-72 bg-accent/90 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-80 h-80  rounded-full blur-3xl" />

            <div className="relative min-h-[72vh] flex items-center justify-center text-center px-6">
                <div className="max-w-2xl">
                    <p className="inline-block bg-white/70 px-4 py-2 rounded-full text-sm font-medium text-gray-700 mb-5">
                        Ages 2–5 • Safe • Fun • Learning
                    </p>

                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-5">
                        Wonder Tots{" "}
                        <span className="text-primary">🌈</span>
                    </h2>

                    <p className="text-gray-600 text-lg mb-8">
                        A joyful preschool environment with caring teachers, playful
                        activities, and strong early learning foundations.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a
                            href="#contact"
                            className="inline-block bg-primary text-white px-7 py-3 rounded-full font-semibold shadow"
                        >
                            Book a Visit
                        </a>

                        <a
                            href="#programs"
                            className="inline-block bg-white text-gray-800 px-7 py-3 rounded-full font-semibold border border-gray-200"
                        >
                            View Programs
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
