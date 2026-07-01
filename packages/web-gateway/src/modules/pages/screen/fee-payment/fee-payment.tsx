import { motion } from "framer-motion";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { fadeIn } from "src/base/base-temp/fadeIn";

export const FeePaymentScreen = observer(() => {
    const [t,] = useTranslation("login");
    const data = [
        {
            id: 1,
            title: t("cash"),
            icon: "/images/cash.png",
            description: t("cash"),
        },
        {
            id: 2,
            title: t("bank_atm"),
            icon: "/images/code.png",
            description: t("bank_atm"),
        },
        {
            id: 3,
            title: t("momo"),
            icon: "/images/momo.png",
            description: t("momo"),
        },
    ]


    return <div className=" w-full flex flex-col items-center px-4">
        <div className=" w-full max-w-[1200px]">
            <span className=" text-lxl">{t("fee_pay")}</span>
            <div className="mt-6 rounded bg-white w-full lg:p-6 lg:h-[800px]">
                <div className=" w-full flex flex-col space-y-4">
                    {
                        data.map((item, index) =>
                            <motion.div
                                variants={fadeIn("up", item.id === 1 ? 0.1 : item.id === 2 ? 0.2 : 0.3)}
                                initial="hidden"
                                whileInView={"show"}
                                viewport={{ once: false, amount: 0.2 }}
                                className=" flex  justify-between items-center w-full p-3 lg:p-5 border rounded space-x-3 "
                                key={index}
                            >
                                <div className=" flex space-x-3">
                                    <img src={item.icon} className="w-[46px] h-[46px] object-contain" />
                                    <div className=" flex flex-col">
                                        <span className=" text-llg font-medium">{item.title} </span>
                                        <span className=" text-gray-500">{item.description}</span>
                                    </div>
                                </div>
                                <button className=" self-start whitespace-nowrap text-white rounded-full py-1.5 px-[14px] bg-green-400 hover:bg-green-300 md:self-center">{t("connect")}</button>
                            </motion.div>

                        )
                    }
                </div>
            </div>
        </div>
    </div>
})