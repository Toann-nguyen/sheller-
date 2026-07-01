import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { ImageView } from "src/base/base-temp/ImageView";
import { hideLoading, showLoading } from "src/base/base-temp/action-loading";
import { DetailProductProvider, useDetailProductContext } from "src/context/pages-setup/detail-product-context";
import { TrialProduct } from "../../purchased-product/trial";
import { PriceListProduct } from "./product-step1/price-list-product";

export const DetailProductScreen = observer(() => {
    const params = useParams();

    return <DetailProductProvider id={params.id}>
        <DetailProductContainer />
    </DetailProductProvider>

})

export const DetailProductContainer = observer(() => {
    const [t,] = useTranslation("setup");
    const navigate = useNavigate();
    const { data } = useDetailProductContext();

    useEffect(() => {
        showLoading();
        if (data.id) hideLoading();
    }, [data.id]);

    return <div className="  w-full flex flex-col justify-center items-center px-4 ">
        <div className=" w-full max-w-[1200px]">
            <div className=" flex-col flex mt-5 w-full bg-white p-3 md:p-6 lg:flex-row gap-x-10 ">
                <div className="  flex space-x-4">
                    {data.image_ids && data.image_ids.length > 0 ?
                        <ImageView id={data.image_ids[0]} className=' object-cover w-10 h-10 md:w-20 md:h-20' /> :
                        <img src={'/images/no-data.png'} className=' object-contain  w-5 h-5 md:w-20 md:h-20 border' />
                    }
                    <div className=" flex-col flex">
                        <span className=" font-medium text-llg md:text-2xl" >
                            {data.name}
                        </span>
                        <span className=" max-w-[315px] text-gray-500 md:pt-2 lg:text-lxl ">
                            {data.description}
                        </span>
                    </div>
                </div>
                <div className="max-lg:pt-3 grid  gap-4 grid-cols-1 md:grid-cols-2">
                    {/* {
                        data.package_info && data.package_info!.map(temp =>
                            <div key={Math.random()}
                                className=" flex flex-row hover:text-green-400 space-x-2 ">
                                <div className="hidden md:block transition-all transform hover:scale-110">
                                    <ImageView id={temp.image} className=' object-cover w-[27px] h-[27px] ' />
                                </div>
                                <div className="block md:hidden">
                                    <IconBase icon={"clock-outline"} className={" w-[24px] md:w-[44px]"} color={Colors.green[300]} />
                                </div>

                                <div className="flex flex-col">
                                    <span className="text-md md:text-lxl font-medium">{temp.title}</span>
                                    <motion.span
                                        className="text-lxs text-gray-500 " >
                                        {temp.description}
                                    </motion.span>
                                </div>
                            </div>
                        )
                    } */}
                </div>
            </div>
            <PriceListProduct />
            <TrialProduct />
        </div>
    </div>

})