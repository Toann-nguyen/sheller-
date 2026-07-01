import { Modal } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalAdvise } from "../modules/home/containers/home-public/content-home-public/list-part-content/part5/modal-advise/modal-advise";
import { BaseScrollAnimation } from "./base-scroll-animation";

interface IProps {
    header: string
    header2?: string
    description: string

}

export const BaseContentBannerTab = ({ header, header2, description }: IProps) => {
    const { t, } = useTranslation("tab-solution-edu-view", { keyPrefix: "header" })
    const [closeModal, setCloseModal] = useState(false);
    const boxVariant = {
        visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
        hidden: { opacity: 0, x: 50, }
    };
    return <div className="bg-[rgb(5,140,82)] w-full flex flex-col justify-center items-center">
        <div className="w-full flex flex-col items-center md:px-[70px] px-4 py-7 md:py-10">
            <div className=" max-w-[1200px] w-full flex flex-row text-white lg:space-x-[84px]">
                <div className="w-full flex flex-col">
                    <div className=" flex flex-col w-full">
                        <BaseScrollAnimation children={<>
                            <span className=" font-medium text-2xl md:text-[42px]  md:leading-[56px]">{header}</span>
                            {header2 && <span className="md:text-[42px] md:leading-[56px] font-medium text-2xl">{header2}</span>} </>} />
                        <BaseScrollAnimation className=" pt-4 md:pt-[30px]" children={<span className="  md:text-xl text-[14px]">{description}</span>} />
                    </div>
                    <BaseScrollAnimation className=" pt-8 md:pt-[60px] md:pb-10" children={
                        <div className="  space-x-3  md:space-x-6  flex ">
                            <button onClick={() => setCloseModal(!closeModal)} className=" whitespace-nowrap  px-5 py-2.5 rounded-sm  bg-orange-400   hover:bg-orange-300  md:px-9 md:py-[10px] md:text-xl">
                                {t("advise")}
                            </button>
                            <button onClick={() => setCloseModal(true)} className=" whitespace-nowrap  px-5 py-2.5 rounded-sm hover:bg-green-300 border md:px-9 md:py-[10px] md:text-xl ">
                                {t("register_demo")}
                            </button>
                        </div>
                    } />

                </div>
                <BaseScrollAnimation className="hidden lg:block aspect-[4/3] lg:w-[525px] lg:h-[323px] md:w-[440px] md:h-[312px]" boxVariantCustom={boxVariant} children={<img src="/images/image27.png" className="object-cover w-full h-full" />} />
            </div>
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