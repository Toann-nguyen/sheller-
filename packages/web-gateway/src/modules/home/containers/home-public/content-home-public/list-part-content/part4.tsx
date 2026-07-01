import { Modal } from "antd";
import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { fadeIn } from "src/base/base-temp/fadeIn";
import { InfoCompany } from "src/modules/home/components/info-company";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalAdvise } from "./part5/modal-advise/modal-advise";

export const Part4Container = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "part4" });
    const [closeModal, setCloseModal] = useState(false)
    const data = [
        {
            id: 1,
            label: t("label1")
        },
        {
            id: 2,
            label: t("label2")
        },
        {
            id: 3,
            label: t("label3")
        },
        {
            id: 4,
            label: t("label4")
        },
        {
            id: 5,
            label: t("label5")
        },
        {
            id: 6,
            label: t("label6")
        },
        {
            id: 7,
            label: t("label7")
        },
        {
            id: 8,
            label: t("label8")
        },
    ]

    return <div className="bg-[url('/images/bg-part4-1.png')] md:bg-[url('/images/bg-part4-2.png')] lg:bg-[url('/images/image-part4.png')] bg-cover bg-center md:pb-[60px] pb-2 img-bg w-full h-full text-white flex justify-center lg:pb-20">
        <div className="lg:px-[0px] max-w-[1200px] px-4 w-full flex flex-col">
            <div className="md:pt-8 md:space-x-0 pt-5 pb-5 w-full lg:pt-20 lg:pb-10 flex justify-center lg:space-x-20 border-b">
                <div className=" pt-6 hidden lg:block">
                    <motion.img
                        variants={fadeIn("right", 0.1)}
                        initial="hidden"
                        whileInView={"show"}
                        viewport={{ once: false, amount: 0.2 }}
                        src="/images/image32.png" className="w-[526px] h-[400px] object-cover "
                    />
                    <div className="flex pt-8 w-[508px] space-x-4">
                        <div className="flex w-1/2">
                            <IconBase icon={"star"} size={24} color={Colors.yellow[400]} />
                            <IconBase icon={"star"} size={24} color={Colors.yellow[400]} />
                            <IconBase icon={"star"} size={24} color={Colors.yellow[400]} />
                            <IconBase icon={"star"} size={24} color={Colors.yellow[400]} />
                            <IconBase icon={"star"} size={24} color={Colors.yellow[400]} />
                        </div>
                        <span>{t("rate_comment")}</span>
                    </div>
                </div>
                <motion.div
                    variants={fadeIn("left", 0.1)}
                    initial="hidden"
                    whileInView={"show"}
                    viewport={{ once: false, amount: 0.2 }}
                >
                    <div className=" flex flex-col justify-start items-start pb-8">
                        <span className="text-3xl py-2 font-medium  ">{t("header")}</span>
                        <span className=" pt-8 text-md lg:text-lxl">{t("desc")}</span>
                        <div className="space-y-4 pt-3 w-full flex flex-col justify-start items-start md:space-y-5 md:pt-8 ">
                            {data.map((item, index) => (
                                <div key={index}
                                    className="text-lxs flex flex-row  items-start md:text-llg space-x-2">
                                    <div className="hidden md:block">
                                        <IconBase icon="complete" size={20} color={Colors.white} />
                                    </div>
                                    <div className="md:hidden block">
                                        <IconBase icon="complete" size={16} color={Colors.white} />
                                    </div>
                                    <span className=" pt-0 md:pt-0.5">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
            <motion.div
                className="md:pt-10 py-5 flex flex-row w-full lg:pt-[60px]"
            >
                <div className="md:w-2/3 w-1/2 flex flex-col space-y-3 items-start">
                    <span className="md:text-lxl text-md">{t("call")}</span>
                    <span className="text-xl md:text-3xl text-start">{InfoCompany.PHONE_NUMBER}</span>
                </div>
                <div className="md:w-1/3 items-start w-1/2 flex justify-center md:items-center">
                    <button onClick={() => setCloseModal(!closeModal)}
                        className=" md:py-3 md:px-6 py-2 px-3 text-md lg:py-4 lg:px-9 border rounded-sm md:text-xl ">{t("advise")}</button>
                </div>
            </motion.div>

        </div>
        <Modal
            closable={false}
            open={closeModal}
            footer={null}
            onCancel={() => {
                setCloseModal(false);
            }}
            className='ant-advise'
        >
            <ModalAdvise onCloseModal={(value) => setCloseModal(value)} />
        </Modal>
    </div>
}