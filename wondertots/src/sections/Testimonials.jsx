export default function Testimonials() {
    return (
        <section className="relative py-16 px-6">
            <div className="absolute top-48 right-1/3 w-3 h-3 bg-sky-200 rounded-full float float-tiny"></div>

            <div className="absolute top-64 left-16 w-4 h-4 bg-yellow-200 rounded-full float float-tiny"></div>

            <div className="absolute top-72 right-1/4 w-16 h-16 bg-emerald-200/30 rounded-full float"></div>

            <div className="absolute bottom-44 left-20 w-14 h-14 bg-yellow-200/40 rounded-full float float-fast"></div>

            <div className="absolute bottom-32 right-16 w-10 h-10 bg-pink-200/50 rounded-full float"></div>

            <div className="absolute top-40 left-2/3 w-8 h-8 bg-sky-200/50 rounded-full float"></div>

            <div className="absolute bottom-24 left-1/2 w-10 h-10 bg-yellow-100/60 rounded-full float"></div>

            <div className="absolute top-16 left-1/4 w-4 h-4 bg-pink-200 rounded-full float float-tiny"></div>


            <div className="absolute bottom-52 right-1/3 w-3 h-3 bg-emerald-200 rounded-full float float-tiny"></div>


            <h3 className="text-3xl font-bold text-center mb-10">
                What Parents Say
            </h3>

            <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
                <div className="bg-white p-6 rounded-xl shadow">
                    <p className="text-gray-600 mb-3">
                        “My child loves going to WonderTots every day. The teachers are so caring!”
                    </p>
                    <p className="font-semibold">— Parent of Nursery student</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <p className="text-gray-600 mb-3">
                        “A wonderful environment for early learning. Highly recommended.”
                    </p>
                    <p className="font-semibold">— Kindergarten parent</p>
                </div>
            </div>
        </section>
    );
}
