import classNames from "classnames";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { InfoCompany } from "../../modules/home/components/info-company";
import { fadeIn } from "./fadeIn";

interface IProps {
    app: string
    header?: string,
    solution?: boolean
}
export const BaseSuportContainer = ({ app, header, solution }: IProps) => {
    const [t,] = useTranslation("tabs-products", { keyPrefix: "suport" });

    const boxVariant = {
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        hidden: { opacity: 0, y: 30, }
    };

    return <div className=" w-full flex flex-col justify-center items-center">
        <div className=" space-y-4 pt-5 pb-[28px] bg-[#058C52] flex flex-col w-full justify-center items-center text-white font-medium md:py-20 md:pace-y-6">
            <motion.span
                className=" text-2xl md:text-[44px]"
                variants={fadeIn("up", 0.1)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}
            >
                {header || t("header")}
            </motion.span>
            <motion.span
                className="text-md md:text-xl"
                variants={fadeIn("up", 0.3)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}
            >
                {solution ? app : <span>{" Ứng dụng " + app}</span>}
            </motion.span>

        </div>
        <div className=" w-full flex flex-col justify-center items-center px-4 py-5 md:py-10 md:px-[70px] lg:py-20 ">
            <div className=" w-full flex flex-col  md:flex-row md:space-x-5 lg:max-w-[1200px]  lg:space-x-[100px] ">
                <div className=" w-full  flex flex-col">
                    <span className=" font-medium text-gray-400 text-2xl md:text-3xl  ">{t("Hotline")}</span>
                    <span className="pt-1  text-[#ED6E33] text-xl font-medium md:text-[32px]">{InfoCompany.PHONE_NUMBER}</span>
                    <div className="w-full border-b my-6 md:my-[30px]" />
                    <span className=" text-lxl  text-gray-400  font-medium md:text-xl">{t("contact_down")}</span>
                    <div className=" pt-6 space-y-5 font-medium">
                        <div className="w-full flex flex-col space-y-2">
                            <span className=" text-[#058C52]">{t("at_Hanoi")}</span>
                            <span className=" text-md md:text-llg" >{InfoCompany.ADDRESS_AT_HANOI}</span>
                        </div>
                        <div className="w-full flex flex-col space-y-2">
                            <span className=" text-[#058C52] font-medium">{t("Hotline")}</span>
                            <span className=" text-md md:text-llg" >{InfoCompany.PHONE_NUMBER}</span>
                        </div>
                        <div className="w-full flex flex-col space-y-2">
                            <span className=" text-[#058C52] ">{t("address_email")}</span>
                            <span className=" text-md md:text-llg" >{InfoCompany.EMAIL}</span>
                        </div>
                    </div>
                </div>
                <div className=" w-full flex flex-col pt-10 space-y-4 md:pt-0">
                    <span className=" font-medium text-xl md:text-2xl">{t("ask_us_questions")}</span>
                    <input className={classNames("caret-green-300 focus:border-green-300 outline-none md:p-3 p-[10px] text-md border rounded")}
                        placeholder={t("your_name") || ""}
                    />
                    <input className={classNames("caret-green-300 focus:border-green-300 outline-none md:p-3 p-[10px] text-md border rounded")}
                        placeholder={t("your_phone") || ""}
                    />
                    <input className={classNames("caret-green-300 focus:border-green-300 outline-none md:p-3 p-[10px] text-md border rrounded")}
                        placeholder={t("your_email") || ""}
                    />
                    <textarea className={classNames(" h-[120px] caret-green-300 focus:border-green-300 outline-none md:p-3 p-[10px] text-md border rounded")}
                        placeholder={t("contents_question") || ""}
                    />
                    <button className=" hover:bg-orange-300 bg-orange-400 text-llg md:text-llg font-medium py-[10px] md:py-[10px] w-full rounded text-white">{t("question")}</button>
                </div>
            </div>
        </div>
    </div>
}