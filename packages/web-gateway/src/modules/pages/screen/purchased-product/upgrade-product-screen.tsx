import { motion } from "framer-motion";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { ImageView } from "src/base/base-temp/ImageView";
import { fadeIn } from "src/base/base-temp/fadeIn";
import { DetailUpgradeProductProvider, useDetailUpgradeProductContext } from "src/context/purchased/detail-upgrade-product-context";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { PriceListUpgradeProduct } from "../../containers/purchased-product/price-list-upgrade-product";
import { TrialProduct } from "../../containers/purchased-product/trial";
export const UpgradeProductScreen = observer(() => {
    const params = useParams();
    return <DetailUpgradeProductProvider id={params.id}>
        <UpgradeProductContainer />
    </DetailUpgradeProductProvider>
})



const UpgradeProductContainer = observer(() => {
    const { data } = useDetailUpgradeProductContext();
    const [t,] = useTranslation("login");
    const [tHome,] = useTranslation("home-public", { keyPrefix: "part3" });
    const navigate = useNavigate();
    const description = [
        {
            id: 1,
            title: tHome("c1_label1"),
            desc: tHome("c1_desc1"),
            icon: "settings-outline",
            color: Colors.orange[400]
        },
        {
            id: 2,
            title: tHome("c1_label4"),
            desc: tHome("c1_desc4"),
            icon: "pricing-outline",
            color: Colors.yellow[400]
        },
        {
            id: 3,
            title: tHome("c1_label3"),
            desc: tHome("c1_desc3"),
            icon: "storehouse-outline",
            color: Colors.purple[400]
        },
        {
            id: 4,
            title: tHome("c1_label5"),
            desc: tHome("c1_desc5"),
            icon: "delivery-outline",
            color: Colors.blue[400]
        },
        {
            id: 5,
            title: tHome("c1_label2"),
            desc: tHome("c1_desc2"),
            icon: "saler-outline",
            color: Colors.orange[400]
        },
    ]


    return <div className="  w-full flex flex-col justify-center items-center px-4 ">
        <div className=" w-full max-w-[1200px]">
            <button className=" text-lxl  font-medium"> <button className="" onClick={() => { }}>{t("purchased_product")} </button>  {">"} {t("vip")}</button>
            <div className=" flex-col flex mt-5 w-full bg-white p-3 md:p-6 lg:flex-row gap-x-10 ">
                <div className="  flex space-x-4">
                    {data.image_ids && data.image_ids!.length > 0 ?
                        <ImageView id={data.image_ids![0]} className=' object-contain w-10 h-10 md:w-20 md:h-20' />
                        :
                        <img src={'/images/no-data.png'} className=' object-contain  w-5 h-5 md:w-20 md:h-20 border' />
                    }
                    <div className=" flex-col flex">
                        <motion.span
                            className=" font-medium text-llg md:text-2xl"
                            variants={fadeIn("up", 0.1)}
                            initial="hidden"
                            whileInView={"show"}
                            viewport={{ once: false, amount: 0.2 }}
                        >
                            {data && data.name}
                        </motion.span>

                        <motion.span
                            variants={fadeIn("up", 0.2)}
                            initial="hidden"
                            whileInView={"show"}
                            viewport={{ once: false, amount: 0.3 }}
                            className=" text-gray-500 md:pt-2 lg:text-lxl whitespace-nowrap"
                        >
                            {"SKU"}: {data && data.description}
                        </motion.span>
                    </div>
                </div>
                <div className="max-lg:pt-3 grid  gap-4 grid-cols-1 md:grid-cols-2">
                    {
                        description.map(temp =>
                            <div key={Math.random()}
                                className=" flex flex-row hover:text-green-400 space-x-2 ">
                                <div className="hidden md:block transition-all transform hover:scale-110">
                                    <IconBase icon={temp.icon} size={"44px"} color={temp.color} />
                                </div>
                                <div className="block md:hidden">
                                    <IconBase className={" w-[24px] md:w-[44px]"} icon={temp.icon} color={temp.color} />
                                </div>

                                <div className="flex flex-col">
                                    <span className="text-md md:text-lxl font-medium">{temp.title}</span>
                                    <motion.span
                                        className="text-lxs text-gray-500 " >
                                        {temp.desc}
                                    </motion.span>
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
            <PriceListUpgradeProduct />
            <TrialProduct />
        </div>
    </div>
})


