export default function About() {
    return (
        <section className="relative py-16 px-6">
            <div className="absolute top-16 left-10 w-10 h-10 bg-pink-200/30 rounded-full float float-slow"></div>

            <div className="absolute top-28 right-16 w-12 h-12 bg-sky-200/30 rounded-full float"></div>

            <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-emerald-200/25 rounded-full float float-slow"></div>

            <div className="absolute bottom-24 right-1/4 w-10 h-10 bg-yellow-100/40 rounded-full float"></div>

            <div className="absolute bottom-12 left-1/3 w-6 h-6 bg-pink-100/40 rounded-full float float-tiny"></div>

            <div className="absolute top-20 left-1/2 w-4 h-4 bg-sky-100/40 rounded-full float float-tiny"></div>

            <div className="max-w-5xl mx-auto text-center">
                <h3 className="text-3xl font-bold mb-6">About WonderTots</h3>

                <p className="text-gray-600 leading-relaxed">
                    WonderTots Preschool is a nurturing space designed to help children
                    grow emotionally, socially, and academically. Our caring teachers,
                    safe environment, and play-based learning approach ensure that every
                    child feels confident, happy, and ready for the future.
                </p>
            </div>
        </section>
    );
}
