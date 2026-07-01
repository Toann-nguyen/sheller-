import { QRCode } from "antd";
import { motion } from "framer-motion";
import { observer } from "mobx-react";
import { useMemo, useReducer, useState } from "react";
import { Collapse } from "react-collapse";
import { useTranslation } from "react-i18next";
import { fadeIn } from "src/base/base-temp/fadeIn";
import { useBuyPackageContext } from "src/context/pages-setup/buy-package-context";
import { createStringQRBanking } from "./QRCode";

export const MethodPaymentBuy = observer(({ }) => {
    const [t,] = useTranslation("login");
    const [valueQR, setValueQR] = useState<string>();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const { data } = useBuyPackageContext()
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


    useMemo(async () => {
        let res = await createStringQRBanking(String((Number(data.totalAmount)) || 0), "970432", "1015159999999", "DH0982559832"); // số tiền, mã bin, stk, mã đơn hàng
        setValueQR(res);
    }, [data.duration])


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
                    <div className="space-x-2 flex" onClick={() => {
                        data.payment_method = (item.key);
                        forceUpdate()
                    }}>
                        <input
                            type="radio"
                            id={item.label}
                            name="business_type"
                            value={item.key}
                            checked={data.payment_method === item.key}
                            onChange={() => data.payment_method = (item.key)}
                            className="accent-green-400"
                        />
                        <img src={item.img} className=" w-5 md:w-7 md:h-7 object-contain" />
                        <label htmlFor={item.label} className="">{item.label}</label>
                    </div>
                    <Collapse isOpened={item.key === 2 && data.payment_method === 2 ? true : false}>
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
                                <QRCode value={valueQR || ''} className="border-none" style={{ width: 120, height: 120 }} />
                            </div>
                        </div>
                    </Collapse>
                </motion.div>
            ))}
        </div>
    </div>
})
