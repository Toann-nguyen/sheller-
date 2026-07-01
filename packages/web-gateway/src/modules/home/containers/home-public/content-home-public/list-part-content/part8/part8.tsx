import Marquee from 'react-fast-marquee';

export const Part8Container = () => {
    const data = [
        {
            img: "/images/home.png"
        },
        {
            img: "/images/alphabooks.png"
        },
        {
            img: "/images/baobiet.png"
        },
        {
            img: "/images/mobifone.png"
        },
        {
            img: "/images/edura.png"
        },
        {
            img: "/images/logo/logo1.png"
        },
        {
            img: "/images/logo/logo3.png"
        },
        {
            img: "/images/logo/logo4.png"
        },
        {
            img: "/images/logo/logo2.png"
        },
    ]
    return <div className=" md:py-3  w-full lg:py-10 bg-gray-50 ">
        <Marquee pauseOnHover gradient={false}>
            <div className=" w-full flex justify-center items-center space-x-20  overflow-hidden whitespace-normal">
                {data.map((item, index) => (
                    <img
                        key={index}
                        src={item.img}
                        className="lg:w-[162px] lg:h-[100px]"
                    />
                ))}
            </div>
        </Marquee>
    </div>
}