import { QRCode } from "antd";
import { motion } from "framer-motion";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { Collapse } from "react-collapse";
import { useTranslation } from "react-i18next";
import { fadeIn } from "src/base/base-temp/fadeIn";
import { useBuyUpgradePackageContext } from "src/context/purchased/buy-upgrade-package-context";
import { useStores } from "web-gateway-store";
import { createStringQRBanking } from "../setup/detail-product/QRCode";

export const MethodUpgradePaymentBuy = observer(({ }) => {
    const [t,] = useTranslation("login");
    const [valueRadio, setValueRadio] = useState<number>(1);
    const [valueQR, setValueQR] = useState<string>();
    const { data } = useBuyUpgradePackageContext()
    const { uiStore } = useStores();
    const dataRadio = [
        {
            key: 1,
            label: t("cash"),
            img: '/images/cash.png',

        },
        {
            key: 2,
            label: t("bank_atm"),
            img: '/images/code.png',
        },
        {
            key: 3,
            label: t("momo"),
            img: '/images/momo.png',
        },
    ]
    const total_amount = (data.total_money - (uiStore.selectedProduct.deviced.price_settings[0].price * Number(uiStore.selectedProduct.duration)))
    useMemo(async () => {
        let res = await createStringQRBanking(String(total_amount), "970432", "1015159999999", "DH0982559832"); // số tiền, mã bin, stk, mã đơn hàng
        setValueQR(res);

    }, [total_amount])


    return <div className=" w-full flex flex-col bg-white rounded-sm border p-3 md:p-6 ">
        <span className=" font-medium text-llg  md:text-lxl"> {t("method_payment")}</span>
        <div className=" space-y-2 pt-4 md:pt-6 md:space-y-5">
            {dataRadio.map((item, index) => (
                <motion.div className="w-full flex flex-col" key={index}
                    variants={fadeIn("up", item.key == 1 ? 0.1 : item.key === 2 ? 0.2 : 0.3)}
                    initial="hidden"
                    whileInView={"show"}
                    viewport={{ once: false, amount: 0.2 }}
                >
                    <div className="space-x-2 flex" onClick={() => setValueRadio(item.key)}>
                        <input
                            type="radio"
                            id={item.label}
                            name="business_type"
                            value={item.key}
                            checked={valueRadio === item.key}
                            onChange={() => setValueRadio(item.key)}
                            className="accent-green-400"
                        />
                        <img src={item.img} className=" w-5 md:w-7 md:h-7 object-contain" />
                        <label htmlFor={item.label} className="">{item.label}</label>
                    </div>
                    <Collapse isOpened={item.key === 2 && valueRadio === 2 ? true : false}>
                        <div className=" justify-between max-md:space-y-3 mt-2 flex w-full bg-gray-50 p-2 md:p-4 flex-col md:flex-row">
                            <div className="space-y-3 flex flex-col">
                                <span>{t("number_acc")}:{"1015159999999 "}  </span>
                                <span>{t("name_acc")}:{"Trần Văn Nghĩa "}  </span>
                                <div className=" flex flex-row space-x-2   ">
                                    <img src="/images/vpbank.png" className=" w-[89px] h-5 object-contain" />
                                    <span className="mt-1 flex">{"Ngân hàng Thương mại cổ phần Việt Nam Thịnh Vượng "} </span>
                                </div>
                                <span className="">{t("content_bank")}: #Mã đơn hàng 0982559832 </span>
                            </div>
                            <div className="">
                                <QRCode value={valueQR! || ""} className=" border-none" style={{ width: 120, height: 120 }} />
                            </div>
                        </div>
                    </Collapse>
                </motion.div>
            ))}
        </div>
    </div>
})