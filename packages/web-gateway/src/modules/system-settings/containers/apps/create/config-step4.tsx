import { Modal } from "antd";
import { motion } from "framer-motion";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { fadeIn } from "src/base/base-temp/fadeIn";
import { useCreateAppContext } from "src/context/systerm/app/create-app-context";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalAddAreaContainer } from "./modal-add-area/modal-add-area";
import { SettingAppStep4Container } from "./setting-app-step4";

export const ConfigStep4Container = observer(() => {
    const [t,] = useTranslation("app");
    const { data } = useCreateAppContext();
    const [open, setOpen] = useState<boolean>(false);
    const [open1, setOpen1] = useState<boolean>(false);
    const [open2, setOpen2] = useState<boolean>(false);
    const [isOpenModal, setIsOPenModal] = useState<boolean>(false)
    return <div className=" gap-x-6 flex flex-row w-full mt-5 bg-white p-6">
        <div className=" w-full flex flex-col">
            <div className=" relative">
                <div className=" w-full h-[489px] bg-green-100"></div>
                <div>
                    <div className=" absolute bottom-6 right-6 space-y-4 flex flex-col">
                        {open && <motion.div
                            className="self-end flex flex-row gap-x-2 mr-1"
                            variants={fadeIn("up", 0.1)}
                            initial="hidden"
                            whileInView={"show"}
                            viewport={{ once: false, amount: 0.2 }}
                        >
                            {open1 && <button
                                className="  px-2 py-1  bg-white rounded hover:bg-white ">
                                {t("add_area")}
                            </button>}
                            <button
                                onClick={() => setIsOPenModal(true)}
                                onMouseEnter={() => setOpen1(true)}
                                onMouseLeave={() => setOpen1(false)}
                                className="  px-2 py-1  bg-white rounded-full hover:bg-white ">
                                <IconBase icon="square" size={14} color={Colors.gray[700]} />
                            </button>
                        </motion.div>}
                        {open && <motion.div
                            className="self-end flex flex-row gap-x-2 mr-1"
                            variants={fadeIn("up", 0)}
                            initial="hidden"
                            whileInView={"show"}
                            viewport={{ once: false, amount: 0.2 }}
                        >
                            {
                                open2 && <button
                                    className="  px-2 py-1  bg-white rounded hover:bg-white ">
                                    {t("add_road")}
                                </button>
                            }

                            <button
                                onMouseEnter={() => setOpen2(true)}
                                onMouseLeave={() => setOpen2(false)}
                                className="  px-2 py-1  bg-white rounded-full hover:bg-white ">
                                <IconBase icon="minas-outline" size={14} color={Colors.gray[700]} />
                            </button>
                        </motion.div>}
                        <button
                            onClick={(e) => { setOpen(!open); e.stopPropagation() }}
                            className=" z-40 self-end  p-2 px-2.5 bg-green-400 rounded-full hover:bg-green-300 ">
                            <IconBase icon="add-outline" size={16} color={Colors.white} />
                        </button>
                    </div>
                </div>
            </div>
            <div className=" mt-6 w-full flex flex-col border">
                <div className=" font-medium px-5 py-4 w-full flex flex-row border-b ">
                    <span className=" w-1/3">{t("region")}</span>
                    <span className=" w-1/3">{t("Tags")}</span>
                    <span className=" w-1/4">{t("Id")}</span>
                    <span className=" w-1/12"> <IconBase icon="show-outline" size={14} color={Colors.gray[700]} /></span>
                </div>
                <div className=" px-5 py-4 w-full flex flex-row border-b ">
                </div>
            </div>
        </div>
        <SettingAppStep4Container />
        <Modal
            closable={false}
            open={isOpenModal}
            footer={null}
            className='ant-area'
        >
            <ModalAddAreaContainer onCloseModal={setIsOPenModal} />
        </Modal>

    </div>
});
