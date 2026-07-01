import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import './slick-carousel.css';

export const Carousel = () => {
    var settings = {
        dots: true,
        arrows: false,
        infinite: true,
        slidesToShow: 1,
        autoplay: true,
        dotsClass: "button__bar",
        slidesToScroll: 1,
        speed: 1000,
        autoplaySpeed: 2000,
        cssEase: "linear",
    }
    return (
        <div className="w-[652px] h-[400px] rounded-lg bg-white">
            <Slider {...settings} className="rounded-lg">
                <img className="w-full h-full rounded-lg" src="/images/app/login/carousel.png" />
                <img className="w-full h-full rounded-lg" src="/images/app/login/carousel.png" />
                <img className="w-full h-full rounded-lg" src="/images/app/login/carousel.png" />
                <img className="w-full h-full rounded-lg" src="/images/app/login/carousel.png" />
                <img className="w-full h-full rounded-lg" src="/images/app/login/carousel.png" />
                <img className="w-full h-full rounded-lg" src="/images/app/login/carousel.png" />
                <img className="w-full h-full rounded-lg" src="/images/app/login/carousel.png" />
            </Slider>
        </div>
    )
}