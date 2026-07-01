import { observer } from "mobx-react"
import Slider from "react-slick"

interface IProps {
    dataImage
}

export const BaseCarousel = observer(({ dataImage }: IProps) => {

    var settings = {
        dots: true,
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
    return <Slider {...settings} className="w-full">
        {dataImage.map(item => <img className="w-full h-full " src={item.img} />)}
    </Slider>
})