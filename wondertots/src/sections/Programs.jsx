export default function Programs() {
    return (
        <section id="programs" className="relative py-16 px-6">
            <div className="absolute top-32 right-24 w-12 h-12 bg-sky-300/40 rounded-full float"></div>

            <div className="absolute top-56 left-1/3 w-20 h-20 bg-purple-200/30 rounded-full float float-slow"></div>


            <div className="absolute top-40 left-2/3 w-8 h-8 bg-sky-200/50 rounded-full float"></div>
            <div className="absolute top-48 right-1/3 w-3 h-3 bg-sky-200 rounded-full float float-tiny"></div>

            <div className="absolute top-64 left-16 w-4 h-4 bg-yellow-200 rounded-full float float-tiny"></div>

            <div className="absolute bottom-52 right-1/3 w-3 h-3 bg-emerald-200 rounded-full float float-tiny"></div>


            <div className="absolute bottom-24 left-1/2 w-10 h-10 bg-yellow-100/60 rounded-full float"></div>


            <div className="absolute top-16 left-1/4 w-4 h-4 bg-pink-200 rounded-full float float-tiny"></div>

            <div className="absolute top-72 right-1/4 w-16 h-16 bg-emerald-200/30 rounded-full float"></div>

            <h3 className="text-3xl font-bold text-center mb-10">
                Our Programs
            </h3>

            <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
                <div className="p-6 rounded-xl bg-pink-50 text-center">
                    <h4 className="text-xl font-semibold mb-2">Play Group</h4>
                    <p className="text-sm text-gray-600">
                        Fun learning for ages 2–3
                    </p>
                </div>

                <div className="p-6 rounded-xl bg-pink-50 text-center">

                    <h4 className="text-xl font-semibold mb-2">Nursery</h4>
                    <p className="text-sm text-gray-600">
                        Creative activities for ages 3–4
                    </p>
                </div>

                <div className="p-6 rounded-xl bg-pink-50 text-center">

                    <h4 className="text-xl font-semibold mb-2">Kindergarten</h4>
                    <p className="text-sm text-gray-600">
                        Building strong foundations (4–5)
                    </p>
                </div>
            </div>
        </section>
    );
}
