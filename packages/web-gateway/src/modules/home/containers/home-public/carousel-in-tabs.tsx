import Slider from "react-slick";

export const CarouselInTabs = () => {
    var settings = {
        // dots: true,
        arrows: false,
        infinite: true,
        slidesToShow: 1,
        autoplay: true,
        dotsClass: "button__bar",
        slidesToScroll: 1,
        speed: 1000,
        autoplaySpeed: 3000,
        cssEase: "linear",
    }
    return (
        <div className="w-[300px] h-[150px]  bg-white ">
            <Slider {...settings} className="">
                <img className="w-full h-full " src="/images/ultimate.png" />
                <img className="w-full h-full " src="/images/ultimate.png" />
                <img className="w-full h-full " src="/images/ultimate.png" />
            </Slider>
        </div>
    )
}