"use client";

const data = [
    { img: "/Logo/logo5.png" },
    { img: "/Logo/logo6.png" },
    { img: "/Logo/logo7.png" },
    { img: "/Logo/logo8.png" },
];

export default function AboutSection() {
    return (
        <section className="bg-black py-8 px-6">

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-5">

                {/* LEFT BOX */}
                <div className="bg-[#090909] border border-[#1c1c1c] rounded-3xl p-8">

                    <h2 className="text-center text-white text-2xl font-bold ">
                        BEFORE & AFTER
                    </h2>

                    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6">

                        {/* BEFORE */}
                        <div className="text-center">
                            <h3 className="text-white text-xl mb-4">BEFORE</h3>
                            <img src="/before.png" alt="before" className="w-full rounded" />
                        </div>

                        <div className="text-orange-500 text-7xl">→</div>

                        {/* AFTER */}
                        <div className="text-center">
                            <h3 className="text-white text-xl mb-4">AFTER</h3>
                            <img src="/after.png" alt="after" className="w-full rounded" />
                        </div>

                    </div>

                    {/* BUTTON */}
                    <button className="
            relative group mt-2 w-[390px] mx-auto
            border border-orange-500 py-2.5 rounded-md
            text-white font-semibold flex items-center justify-center gap-3
            overflow-hidden transition-all duration-300
          ">

                        <span className="relative z-10 flex items-center gap-2 cursor-pointer">
                            VIEW MORE WORK
                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </span>

                        <span className="
              absolute inset-0 bg-orange-500
              translate-x-[-100%]
              group-hover:translate-x-0
              transition-transform duration-300
              z-0
            "></span>

                    </button>

                </div>

                {/* RIGHT BOX */}
                <div className="bg-[#090909] border border-[#1c1c1c] rounded-3xl p-8">

                    <h2 className="text-2xl font-bold text-white mb-5">
                        ABOUT <span className="text-orange-500">THREADMA STUDIO</span>
                    </h2>

                    <p className="text-gray-400">
                        We are professional embroidery digitizers with years of experience.
                        <br />
                        We turn your logos, artwork and ideas into stunning embroidery designs with perfection and care.
                    </p>

                    {/* ICONS GRID */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 ">

                        {data.map((item, i) => (
                            <div key={i} className="text-center group">

                                <div className="
            mx-auto
            flex items-center justify-center
          ">

                                    <img
                                        src={item.img}
                                        alt="icon"
                                        className="w-full h-full object-contain transition "
                                    />

                                </div>

                            </div>
                        ))}

                    </div>

                    {/* BUTTON */}
                    <button className="
             bg-orange-500 px-10 py-2.5 
            rounded-[5px] text-white font-bold
            hover:bg-orange-600 transition cursor-pointer
          ">
                        LEARN MORE →
                    </button>

                </div>

            </div>

            {/* BOTTOM SECTION */}
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-5 mt-5">

                {/* WHATSAPP */}
                <div className="bg-[#FF7E11] rounded-2xl py-0 px-5 flex items-center justify-between">

                    <div className="flex items-center gap-5">

                        <div><img width={60} src="./W.png" alt="" /></div>

                        <h3 className="text-black font-bold text-[16px]">
                            NEED HELP? CHAT WITH US ON WHATSAPP
                        </h3>

                    </div>

                    <button className="bg-black text-white px-6 py-2 rounded cursor-pointer">
                        CHAT NOW →
                    </button>

                </div>

                {/* UPLOAD */}
                <div className="bg-[#090909] border border-[#1c1c1c] rounded-2xl p-6 flex items-center justify-between">

                    <div className="flex gap-5">

                        <div><img width={60} src="./Wea.png" alt="" /></div>

                        <div>
                            <h3 className="text-white font-bold">UPLOAD YOUR LOGO</h3>
                            <p className="text-gray-400">Get Instant Quote</p>
                        </div>

                    </div>

                    <button className="bg-orange-500 px-10 py-2 rounded-[5px] text-white cursor-pointer">
                        UPLOAD ↑
                    </button>

                </div>

            </div>

        </section>
    );
}