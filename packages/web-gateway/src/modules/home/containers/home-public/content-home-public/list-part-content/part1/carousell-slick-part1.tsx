import Slider from "react-slick"

export const CarouselSlickPart1 = () => {
    var settings = {
        dots: true,
        arrows: false,
        infinite: true,
        slidesToShow: 1,
        autoplay: true,
        dotsClass: "button__bar",
        slidesToScroll: 1,
        speed: 2000,
        autoplaySpeed: 3000,
        cssEase: "linear",
    }
    return (
        <div className=" py-20 w-full flex justify-center">
            <div className="lg:w-[1200px] w-full bg-white">
                <Slider {...settings} className="">
                    <img className="w-full h-full " src="/images/img1.png" />
                    <img className="w-full h-full " src="/images/img1.png" />
                    <img className="w-full h-full " src="/images/img1.png" />
                    <img className="w-full h-full " src="/images/img1.png" />
                    <img className="w-full h-full " src="/images/img1.png" />
                </Slider>
            </div>
        </div>

    )
}