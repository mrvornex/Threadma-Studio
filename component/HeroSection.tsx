"use client";

export default function HeroSection() {
    return (
        <section className="w-full bg-black text-white overflow-hidden relative">
            <div
                className="absolute inset-0 bg-center bg-cover opacity-90"
                style={{
                    backgroundImage: "url('/hero-logo.png')",
                }}
            ></div>

            {/* MAIN CONTENT */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-10">

                <div className="grid lg:grid-cols-2 gap-10 items-center">

                    {/* LEFT SIDE */}
                    <div>

                        {/* TOP SMALL TEXT */}
                        <div className="flex items-center gap-3 mb-6">

                            <div className="w-10 h-[2px] bg-orange-500"></div>

                            <p className="uppercase tracking-wider text-sm text-gray-300">
                                Professional Embroidery Digitizing
                            </p>

                        </div>

                        {/* HEADING */}
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight">

                            Stitching Your Ideas

                            <br />

                            Into{" "}

                            <span className="text-orange-500">
                                Perfection
                            </span>

                        </h1>

                        {/* DESCRIPTION */}
                        <p className="text-gray-300 text-2xl mt-8 max-w-xl leading-8">

                            High quality embroidery digitizing with pixel-perfect
                            accuracy, fast turnaround and affordable pricing.

                        </p>

                        {/* BUTTONS */}
                        <div className="flex flex-wrap gap-5 mt-10">

                            <button className="cursor-pointer bg-orange-500 hover:bg-orange-600 transition-all duration-300 px-8 py-4 rounded-lg font-semibold flex items-center gap-3">
                                GET STARTED
                                <span>→</span>
                            </button>

                            <button className="cursor-pointer border border-orange-500 hover:bg-orange-500 transition-all duration-300 px-8 py-4 rounded-lg font-semibold flex items-center gap-3">
                                VIEW PORTFOLIO
                                <span>→</span>
                            </button>

                        </div>

                        {/* FEATURES */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">

                            <div className="flex items-start gap-2">

                                <div className="w-5 h-5 rounded-full border border-orange-500 flex items-center justify-center text-orange-500 text-xs mt-1">
                                    ✓
                                </div>

                                <div>

                                    <h3 className="font-semibold text-[12px]">
                                        Fast Turnaround
                                    </h3>

                                    <p className="text-gray-400 text-sm">
                                        24-48 Hours
                                    </p>

                                </div>

                            </div>

                            <div className="flex items-start gap-2">

                                <div className="w-5 h-5 rounded-full border border-orange-500 flex items-center justify-center text-orange-500 text-xs mt-1">
                                    ✓
                                </div>

                                <div>

                                    <h3 className="font-semibold text-[12px]">
                                        Top Quality
                                    </h3>

                                    <p className="text-gray-400 text-sm">
                                        Stitching
                                    </p>

                                </div>

                            </div>

                            <div className="flex items-start gap-2">

                                <div className="w-5 h-5 rounded-full border border-orange-500 flex items-center justify-center text-orange-500 text-xs mt-1">
                                    ✓
                                </div>

                                <div>

                                    <h3 className="font-semibold text-[12px]">
                                        Affordable
                                    </h3>

                                    <p className="text-gray-400 text-sm">
                                        Pricing
                                    </p>

                                </div>

                            </div>

                            <div className="flex items-start gap-2">

                                <div className="w-5 h-5 rounded-full border border-orange-500 flex items-center justify-center text-orange-500 text-xs mt-1">
                                    ✓
                                </div>

                                <div>

                                    <h3 className="font-semibold text-[12px]">
                                        100% Satisfaction
                                    </h3>

                                    <p className="text-gray-400 text-sm">
                                        Guaranteed
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT SIDE EMPTY */}
                    <div></div>

                </div>

            </div>
           {/* BOTTOM BOXES */}
<div className="relative z-10 max-w-7xl mx-auto px-6 pb-14">

    <div className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-[30px] grid md:grid-cols-4 overflow-hidden">

        {/* CARD 1 */}
        <div className="
        group p-8
        border-b md:border-b-0 md:border-r border-[#1f1f1f]
        hover:bg-[#151515]
        transition-all duration-500
        hover:-translate-y-3
        hover:border-orange-500
        hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]">

            <div className="flex items-center gap-4">

                <img
                    src="/Logo/logo1.png"
                    alt="logo"
                    className="
                    w-14 h-14 object-cover rounded-full
                    border border-orange-500
                    transition-all duration-500
                    group-hover:scale-110
                    group-hover:rotate-12
                    group-hover:shadow-[0_0_20px_rgba(249,115,22,0.7)]
                    "
                />

                <div>

                    <h3 className="
                    text-white font-bold text-[15px]
                    transition-all duration-300
                    group-hover:text-orange-500">
                        FAST TURNAROUND
                    </h3>

                    <p className="text-gray-400 mt-2">
                        24-48 Hours Delivery
                    </p>

                </div>

            </div>

        </div>

        {/* CARD 2 */}
        <div className="
        group p-8
        border-b md:border-b-0 md:border-r border-[#1f1f1f]
        hover:bg-[#151515]
        transition-all duration-500
        hover:-translate-y-3
        hover:border-orange-500
        hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]">

            <div className="flex items-center gap-4">

                <img
                    src="/Logo/logo2.png"
                    alt="logo"
                    className="
                    w-14 h-14 object-cover rounded-full
                    border border-orange-500
                    transition-all duration-500
                    group-hover:scale-110
                    group-hover:rotate-12
                    group-hover:shadow-[0_0_20px_rgba(249,115,22,0.7)]
                    "
                />

                <div>

                    <h3 className="
                    text-white font-bold text-[15px]
                    transition-all duration-300
                    group-hover:text-orange-500">
                        PREMIUM QUALITY
                    </h3>

                    <p className="text-gray-400 mt-2">
                        Pixel Perfect Digitizing
                    </p>

                </div>

            </div>

        </div>

        {/* CARD 3 */}
        <div className="
        group p-8
        border-b md:border-b-0 md:border-r border-[#1f1f1f]
        hover:bg-[#151515]
        transition-all duration-500
        hover:-translate-y-3
        hover:border-orange-500
        hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]">

            <div className="flex items-center gap-4">

                <img
                    src="/Logo/logo3.png"
                    alt="logo"
                    className="
                    w-14 h-14 object-cover rounded-full
                    border border-orange-500
                    transition-all duration-500
                    group-hover:scale-110
                    group-hover:rotate-12
                    group-hover:shadow-[0_0_20px_rgba(249,115,22,0.7)]
                    "
                />

                <div>

                    <h3 className="
                    text-white font-bold text-[15px]
                    transition-all duration-300
                    group-hover:text-orange-500">
                        24/7 SUPPORT
                    </h3>

                    <p className="text-gray-400 mt-2">
                        We’re Always Here
                    </p>

                </div>

            </div>

        </div>

        {/* CARD 4 */}
        <div className="
        group p-8
        hover:bg-[#151515]
        transition-all duration-500
        hover:-translate-y-3
        hover:border-orange-500
        hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]
        cursor-pointer">

            <div className="flex items-center gap-4">

                <img
                    src="/Logo/logo4.png"
                    alt="logo"
                    className="
                    w-14 h-14 object-cover rounded-full
                    border border-orange-500
                    transition-all duration-500
                    group-hover:scale-110
                    group-hover:rotate-12
                    group-hover:shadow-[0_0_20px_rgba(249,115,22,0.7)]
                    "
                />

                <div>

                    <h3 className="
                    text-white font-bold text-[15px]
                    transition-all duration-300
                    group-hover:text-orange-500">
                        AFFORDABLE PRICES
                    </h3>

                    <p className="text-gray-400 mt-2">
                        Best Price Guarantee
                    </p>

                </div>

            </div>

        </div>

    </div>

</div>
        </section>
    );
}