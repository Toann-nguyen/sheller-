import { observer } from "mobx-react"
import { useStoreHomeContext } from "src/context/store-home-conext"
import { CarouselStore } from "./carousel-store"

export const BannerStoreContainer = observer(() => {
    const { data } = useStoreHomeContext()
    console.log("data", data);


    return <div className="px-4 flex w-full justify-center">
        <div className=" mt-20 pt-10 w-full max-w-[1200px] flex space-x-5 ">
            <div className=" w-full lg:w-3/4 self-center">
                <CarouselStore />
            </div>
            <div className=" max-lg:hidden max-md:w-[300px] flex flex-col lg:space-y-4">
                {data.images_promo.map(image =>
                    <img key={Math.random()} className="w-full lg:h-[89px]  object-contain" src={image.image} />)
                }
            </div>
        </div>
    </div>

})