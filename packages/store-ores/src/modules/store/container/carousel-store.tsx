import { observer } from "mobx-react"
import Slider from "react-slick"
import { useStoreHomeContext } from "src/context/store-home-conext"

export const CarouselStore = observer(() => {
    const { data } = useStoreHomeContext()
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
    return <Slider {...settings} className="">
        {data.images_banner.map(item =>
            <img key={Math.random()} className="w-full h-full " src={item.image} />)}
    </Slider>
})