import { motion } from "framer-motion";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { hideLoading, showLoading } from "src/base/base-temp/action-loading";
import { fadeIn } from "src/base/base-temp/fadeIn";
import { CheckoutSuccessProvider, useCheckoutSuccessContext } from "src/context/pages-setup/checkout-success-context";
export const CheckoutSuccessScreen = observer(() => {
    const { idPack } = useParams();

    return <CheckoutSuccessProvider id={idPack}  >
        <CheckoutSuccessContainer />
    </CheckoutSuccessProvider>
})


const CheckoutSuccessContainer = observer(() => {
    const [t,] = useTranslation("login");
    const { data } = useCheckoutSuccessContext();
    console.log("data.id", data.id);

    useEffect(() => {
        showLoading();
        if (data.id) hideLoading();
    }, [data.id])

    return <div className=" w-full flex flex-col items-center px-4">
        <div className=" w-full flex flex-col max-w-[1200px]">
            <div className="mt-6 w-full bg-white rounded md:px-6 md:py-[30px]">
                <div className="max-md:pt-5 max-md:px-3  w-full flex justify-center items-center flex-col md:flex-row md:space-x-[60px]">
                    <div className=" flex flex-col space-y-4">
                        <motion.img
                            variants={fadeIn("up", 0.1)}
                            initial="hidden"
                            whileInView={"show"}
                            viewport={{ once: false, amount: 0.2 }}
                            src="/images/flag.png"
                            className=" w-[180px] h-[180px] object-contain"
                        />
                        <motion.span
                            variants={fadeIn("up", 0.2)}
                            initial="hidden"
                            viewport={{ once: false, amount: 0.1 }}
                            whileInView={"show"}
                            className=" text-[#058C52] font-medium text-2xl"

                        >
                            {t("payment_success")}
                        </motion.span>
                        <motion.span
                            variants={fadeIn("up", 0.4)}
                            initial="hidden"
                            viewport={{ once: false, amount: 0.1 }}
                            whileInView={"show"}
                            className=" whitespace-nowrap self-start rounded-full py-2 px-3 text-white bg-green-400"
                        >
                            {t("code_order")}: 202325120001
                        </motion.span>
                    </div>
                    <div className=" max-md:pt-10 w-full flex flex-col space-y-4 md:w-[567px] md:space-y-6">
                        <motion.div
                            variants={fadeIn("left", 0.1)}
                            initial="hidden"
                            viewport={{ once: false, amount: 0.1 }}
                            whileInView={"show"}
                            className=" space-x-1"

                        >
                            <span>{t("thanks_customer1")}</span>
                            <span className=" font-semibold "> {data.buyer_information && data.buyer_information.name}</span>
                            <span>{t("thanks_customer2")}</span>
                        </motion.div>
                        <motion.div
                            variants={fadeIn("left", 0.2)}
                            initial="hidden"
                            viewport={{ once: false, amount: 0.1 }}
                            whileInView={"show"}

                        >
                            {t("thanks_customer3")}
                        </motion.div>
                        <motion.div
                            variants={fadeIn("left", 0.3)}
                            initial="hidden"
                            viewport={{ once: false, amount: 0.1 }}
                            whileInView={"show"}

                        >
                            {t("thanks_customer4")}
                        </motion.div>
                    </div>
                </div>
                <div className=" mt-[50px] w-full  rounded border flex flex-col p-3 md:p-6">
                    <span className=" pb-2 text-lxl font-medium"> {t("info_customer")}</span>
                    <span className="text-gray-500">{data.buyer_information && data.buyer_information.name} - {data.buyer_information && data.buyer_information.phone || data.buyer_information && data.buyer_information.email}</span>
                    <span className="text-gray-500">{data.buyer_information && data.buyer_information.address}</span>
                    <div className=" w-full overflow-x-auto mx-auto">
                        <div className=" mt-[17px] max-lg:min-w-[800px] lg:w-full ">
                            <div className="w-full flex font-medium text-llg bg-gray-50 px-5 py-[14px]">
                                <span className="  w-1/2">{t("name_service")}</span>
                                <span className="  w-1/4">{t("unit_price")}</span>
                                <span className="  w-1/4">{t("duration")}</span>
                                <span className="  text-end w-1/4">{t("money")}</span>
                            </div>
                            <div className="w-full flex   px-5 py-[14px]">
                                <span className="  w-1/2">{t("name_service")}</span>
                                <span className="  w-1/4">{Number(data.monthy_fee).toLocaleString('en-US').replace(/,/g, '.')}  VNĐ/tháng</span>
                                <span className="  w-1/4">{data.products?.length! > 0 && data.products![0].product_group.param.find(p => p.product_id == data.products![0].id).label || "0 tháng"}  </span>
                                <span className="  text-end w-1/4">{Number(data.price).toLocaleString('en-US').replace(/,/g, '.')} VNĐ</span>
                            </div>
                        </div>
                    </div>
                    <div className=" bg-gray-50 mt-10 space-y-4 w-full px-5 py-4  flex flex-col ">
                        <div className=" w-full flex justify-between">
                            <span>{t("amount_product")}: </span>
                            <span>{Number(data.price).toLocaleString('en-US').replace(/,/g, '.')} VNĐ </span>
                        </div>
                        <div className=" w-full flex justify-between">
                            <span>{t("tax_vat")}: </span>
                            <span>{Number(data.tax_money)!.toLocaleString('en-US').replace(/,/g, '.')}  VNĐ</span>
                        </div>
                        <div className=" w-full flex justify-between">
                            <span>{t("voucher")}: </span>
                            <span>{Number(data.discount_amount)!.toLocaleString('en-US').replace(/,/g, '.')}  VNĐ</span>
                        </div>
                        <div className=" w-full h-[1px] border-b border-[#333] border-dashed " />
                        <div className="font-semibold text-llg w-full flex justify-between">
                            <span>{t("payment_amount")}: </span>
                            <span>{Number(data.grand_total).toLocaleString('en-US').replace(/,/g, '.')} VNĐ</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
})