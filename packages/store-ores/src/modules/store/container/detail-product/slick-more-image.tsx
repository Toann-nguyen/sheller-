import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import Slider from "react-slick";
import { useDetailProductContext } from "src/context/detail-product-context";

function SampleNextArrow(props) {
    const { className, style, onClick } = props;
    return (
        <div
            className={className}
            style={{ ...style, display: "block", background: "gray", marginRight: "30px", zIndex: "100" }}
            onClick={onClick}
        />
    );
}

function SamplePrevArrow(props) {
    const { className, style, onClick } = props;
    return (
        <div
            className={className}
            style={{ ...style, display: "block", background: "gray", marginLeft: "30px", zIndex: "100" }}
            onClick={onClick}
        />
    );
}

const SlickMultiImages = observer(() => {

    const [sliderSettings] = useState({
        dots: false,
        infinite: true,
        slidesToShow: 5,
        slidesToScroll: 1,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 5,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 832,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1,
                    infinite: true,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1
                }
            }
        ]
    });
    const { data } = useDetailProductContext();
    const handleImageHover = (id: number) => {
        data.select_image = (id);
    };


    return (
        <div>
            <Slider {...sliderSettings}>
                {data.list_images.map(item => <img
                    onMouseEnter={() => handleImageHover(item.id)}
                    className={classNames(" hover:border-orange-400 hover:border object-contain w-[110px] h-[100px]",
                        { "border border-orange-400": data.select_image == item.id })}
                    src={item.img}
                    key={Math.random()} />)}
            </Slider>
        </div>
    );
});

export default SlickMultiImages;
