import { motion } from "framer-motion";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { fadeIn } from "src/base/base-temp/fadeIn";
import { useStores } from "web-gateway-store";
export const CheckoutSuccessUpgradeScreen = observer(() => {
    const { id, idPack } = useParams();

    return <CheckoutSuccessUpgradeContainer />
})


const CheckoutSuccessUpgradeContainer = observer(() => {
    const [t,] = useTranslation("login");
    const navigate = useNavigate()
    const { id, idPack } = useParams()
    const location = useLocation();
    const { uiStore } = useStores();
    const total_new = Number(location.state.price * location.state.duration!)
    const total_old = Number(uiStore.selectedProduct.deviced.price_settings[0].price * uiStore.selectedProduct.duration!)
    const sumOldNew = total_new - total_old

    return <div className=" w-full flex flex-col items-center px-4">
        <div className=" w-full flex flex-col max-w-[1200px]">
            <div className=" self-start space-x-1 text-lxl  font-medium w-full">
                <button className="" onClick={() => navigate("/pages/purchased")}>{t("purchased_product")} </button>
                <span>{">"} </span>
                <button onClick={() => { }}>{uiStore.selectedProduct.name}</button>
                <span>{">"} </span>
                <button
                    onClick={() => navigate(`/pages/purchased/product/${id}/buy/${idPack}`)}
                >{t("buy_service")}</button>
            </div>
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
                            <span className=" font-semibold ">Tuan Khai</span>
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
                    <span className="text-gray-500">Tuấn Khải - 0982559832</span>
                    <span className="text-gray-500">14 Nguyễn Cảnh Dị</span>
                    <div className=" w-full overflow-x-auto mx-auto">
                        <div className=" mt-[17px] max-lg:min-w-[800px] lg:w-full ">
                            <div className="w-full flex font-medium text-llg bg-gray-50 px-5 py-[14px]">
                                <span className="  w-1/2">{t("name_service")}</span>
                                <span className="  w-1/4">{t("unit_price")}</span>
                                <span className="  w-1/4">{t("duration")}</span>
                                <span className="  text-end w-1/4">{t("money")}</span>
                            </div>
                            <div className="w-full flex   px-5 py-[14px]">
                                <span className="  w-1/2">{t("name_service")} mới:</span>
                                <span className="  w-1/4">{Number(location.state.price).toLocaleString('en-US').replace(/,/g, '.')}  VNĐ/tháng</span>
                                <span className="  w-1/4">{Number(location.state.duration)} tháng</span>
                                <span className="  text-end w-1/4">{total_new.toLocaleString('en-US').replace(/,/g, '.')} VNĐ</span>
                            </div>
                            <div className="w-full flex   px-5 py-[14px]">
                                <span className="  w-1/2">{t("name_service")} cũ:</span>
                                <span className="  w-1/4">{Number(uiStore.selectedProduct.deviced.price_settings[0].price).toLocaleString('en-US').replace(/,/g, '.')}  VNĐ/tháng</span>
                                <span className="  w-1/4">{Number(uiStore.selectedProduct.duration)} tháng</span>
                                <span className="  text-end w-1/4">{total_old.toLocaleString('en-US').replace(/,/g, '.')} VNĐ</span>
                            </div>
                        </div>
                    </div>

                    <div className=" bg-gray-50 mt-10 space-y-4 w-full px-5 py-4  flex flex-col ">
                        <div className=" w-full flex justify-between">
                            <span>{t("amount_product")}: </span>
                            <span>{sumOldNew.toLocaleString('en-US').replace(/,/g, '.')} VNĐ </span>
                        </div>
                        <div className=" w-full flex justify-between">
                            <span>{t("tax_vat")}: </span>
                            <span>{Number(location.state.vat)!.toLocaleString('en-US').replace(/,/g, '.')}  VNĐ</span>
                        </div>
                        <div className=" w-full flex justify-between">
                            <span>{t("voucher")}: </span>
                            <span>{Number(location.state.voucher)!.toLocaleString('en-US').replace(/,/g, '.')}  VNĐ</span>
                        </div>
                        <div className=" w-full h-[1px] border-b border-[#333] border-dashed " />
                        <div className="font-semibold text-llg w-full flex justify-between">
                            <span>{t("payment_amount")}: </span>
                            <span>{sumOldNew.toLocaleString('en-US').replace(/,/g, '.')} VNĐ</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
})