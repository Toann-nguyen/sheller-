

import { useState } from "react";
import { useTranslation } from "react-i18next";
import Slider from "react-slick";
import { BaseScrollAnimation } from "src/base/base-temp/base-scroll-animation";
import './part8.css';


export const SlickMultiPart8 = () => {
    const [t,] = useTranslation("home-public", { keyPrefix: "part8" })

    const [settings, setSettings] = useState({
        dots: true,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        pauseOnHover: true,
        // arrows: false,
        // prevArrow: <PrevArrow />,
        // nextArrow: <NextArrow />,
    });

    return (
        <div className="mt-10 lg:mt-0 w-full max-w-[1200px] self-center justify-center items-center flex-col flex">
            <div className="pb-10 w-full relative items-center justify-center flex text-center">
                {/* <div className="w-full absolute h-[1px] flex flex-row  bg-gray-400" /> */}
                <div className="bg-white max-w-[280px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[900px] absolute px-4 z-10">
                    <BaseScrollAnimation children={
                        <span className=" md:text-xl text-llg lg:text-2xl font-medium ">
                            {t("header")}
                        </span>
                    } />
                </div>
                <div className="absolute w-full left-0 right-0 h-[1px] bg-gray-400" />
            </div>

            <div className="max-w-[1200px] w-full  xl:px-0">
                <Slider {...settings} arrows={undefined}>
                    <div className="relative w-[150px] h-[40px]">
                        <a href="https://ngoinhachung.vn/">
                            <img src="/images/home.png" className=" w-[150px] h-[50px] object-contain absolute top-0 left-0 transition-opacity duration-500 opacity-100 hover:opacity-0" />
                            <img src="/images/home.png" className=" w-[150px] h-[50px] object-contain absolute top-0 left-0 transition-opacity duration-500 opacity-0 hover:opacity-100" />

                        </a>

                    </div>
                    <div className="relative w-[150px] h-[40px]">
                        <a href="https://alphabooks.vn/">
                            <img src="/images/alphabooks.png" className=" w-[150px] h-[50px] object-contain absolute top-0 left-0 transition-opacity duration-500 opacity-100 hover:opacity-0" />
                            <img src="/images/alphabooks_c.png" className=" w-[150px] h-[50px] object-contain absolute top-0 left-0 transition-opacity duration-500 opacity-0 hover:opacity-100" />
                        </a>

                    </div>
                    <div className="relative w-[150px] h-[40px]">
                        <a href="https://www.baoviet.com.vn/">
                            <img src="/images/baoviet.png" className=" w-[150px] h-[50px] object-contain absolute top-0 left-0 transition-opacity duration-500 opacity-100 hover:opacity-0" />
                            <img src="/images/baoviet_c.png" className=" w-[150px] h-[50px] object-contain absolute top-0 left-0 transition-opacity duration-500 opacity-0 hover:opacity-100" />
                        </a>

                    </div>
                    <div className="relative w-[150px] h-[40px]">
                        <a href="https://www.mobifone.vn/">
                            <img src="/images/mobifone.png" className=" w-[150px] h-[50px] object-contain absolute top-0 left-0 transition-opacity duration-500 opacity-100 hover:opacity-0" />
                            <img src="/images/mobifone_c.png" className=" w-[150px] h-[50px] object-contain absolute top-0 left-0 transition-opacity duration-500 opacity-0 hover:opacity-100" />
                        </a>

                    </div>
                    <div className="relative w-[150px] h-[40px]">
                        <a href="https://edura.vn/">
                            <img src="/images/edura.png" className=" w-[150px] h-[50px] object-contain absolute top-0 left-0 transition-opacity duration-500 opacity-100 hover:opacity-0" />
                            <img src="/images/edura_c.png" className=" w-[150px] h-[50px] object-contain absolute top-0 left-0 transition-opacity duration-500 opacity-0 hover:opacity-100" />
                        </a>

                    </div>
                    <div className="relative w-[150px] h-[40px]">
                        <a href="https://llv.edu.vn/vi/">
                            <img src="/images/lgl.png"
                                className=" w-[150px] h-[50px] object-contain absolute top-0 left-0 transition-opacity duration-500" />
                        </a>

                    </div>
                </Slider>
            </div>

        </div>
    );
};



