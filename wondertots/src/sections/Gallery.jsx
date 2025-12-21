import img1 from "../assets/play1.jpg";
import img2 from "../assets/play2.jpg";
import img3 from "../assets/class1.jpg";
import img4 from "../assets/class2.jpeg";
import img5 from "../assets/class3.jpeg";
import img6 from "../assets/class4.jpg";
import img7 from "../assets/play3.jpg";
import img8 from "../assets/play4.jpg";

export default function Gallery() {
    return (
        <section className="relative py-16 px-6">
            <div className="absolute top-32 right-24 w-12 h-12 bg-sky-300/40 rounded-full float"></div>
            <div className="absolute top-56 left-1/3 w-20 h-20 bg-purple-200/30 rounded-full float float-slow"></div>
            <div className="absolute top-40 left-2/3 w-8 h-8 bg-sky-200/50 rounded-full float"></div>
            <div className="absolute bottom-24 left-1/2 w-10 h-10 bg-yellow-100/60 rounded-full float"></div>
            <div className="absolute top-16 left-1/4 w-4 h-4 bg-pink-200 rounded-full float float-tiny"></div>
            <div className="absolute top-72 right-1/4 w-16 h-16 bg-emerald-200/30 rounded-full float"></div>
            <div className="absolute top-20 left-1/2 w-6 h-6 bg-blue-200/40 rounded-full float"></div>
            <div className="absolute bottom-40 right-1/3 w-14 h-14 bg-pink-300/30 rounded-full float float-slow"></div>
            <div className="absolute top-96 left-1/4 w-10 h-10 bg-cyan-200/50 rounded-full float"></div>
            <div className="absolute bottom-16 right-1/2 w-8 h-8 bg-purple-300/40 rounded-full float"></div>
            <div className="absolute top-44 right-1/3 w-12 h-12 bg-yellow-200/50 rounded-full float float-slow"></div>
            <div className="absolute bottom-32 left-1/4 w-6 h-6 bg-emerald-300/60 rounded-full float float-tiny"></div>
            <div className="absolute top-64 left-1/2 w-18 h-18 bg-indigo-200/30 rounded-full float"></div>
            <div className="absolute bottom-56 right-2/3 w-5 h-5 bg-rose-200/70 rounded-full float"></div>
            <div className="absolute top-24 right-1/2 w-7 h-7 bg-teal-200/40 rounded-full float float-tiny"></div>
            <div className="absolute bottom-12 left-2/3 w-11 h-11 bg-violet-200/50 rounded-full float"></div>
            <div className="absolute top-80 right-1/4 w-9 h-9 bg-amber-200/40 rounded-full float float-slow"></div>
            <div className="absolute bottom-64 left-1/3 w-13 h-13 bg-lime-200/35 rounded-full float"></div>
            <h3 className="text-3xl font-bold text-center mb-10">
                Our Happy Moments
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
                <img src={img7} className="rounded-xl object-cover h-40 w-full" />
                <img src={img2} className="rounded-xl object-cover h-40 w-full" />
                <img src={img3} className="rounded-xl object-cover h-40 w-full" />
                <img src={img4} className="rounded-xl object-cover h-40 w-full" />
                <img src={img5} className="rounded-xl object-cover h-40 w-full" />
                <img src={img6} className="rounded-xl object-cover h-40 w-full" />
                <img src={img1} className="rounded-xl object-cover h-40 w-full" />
                <img src={img8} className="rounded-xl object-cover h-40 w-full" />
            </div>
        </section>
    );
}
