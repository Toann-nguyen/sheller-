import { Modal } from "antd";
import classNames from "classnames";
import { useState } from "react";
import { Collapse } from "react-collapse";
import { useTranslation } from "react-i18next";
import { ModalAdvise } from "src/modules/home/containers/home-public/content-home-public/list-part-content/part5/modal-advise/modal-advise";
import { IconBase } from "web-components";
import { ContentModel } from "../modules/home/components/model/value-content-model";
import { BaseScrollAnimation } from "./base-scroll-animation";
interface IProps {
    data: ContentModel[]
    header?: string

}

export const BaseContents = ({ data, header }: IProps) => {
    const { t, } = useTranslation("tab-product-center", { keyPrefix: "contents" })
    const [closeModal, setCloseModal] = useState(false);
    const [openIndexes, setOpenIndexes] = useState(Array(data.length).fill(0));
    const boxVariant = {
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        hidden: { opacity: 0, y: 30, }
    };

    return <div className=" md:mt-[60px]  mt-10  md:px-[70px] w-full px-4 flex flex-col justify-center items-center">
        <BaseScrollAnimation children={<span className="lg:text-4xl md:text-3xl  font-medium text-xl">{header || t("value_for_customer")}</span>} />
        <div className=" max-w-[1200px] md:space-y-[40px] w-full flex flex-col space-y-10 pb-10 mt:mb-10 mt-[30px]">
            {data.map((item, contentIndex) => (
                <div className="  lg:space-x-0 md:flex-row md:space-x-5 space-x-0 flex flex-col">
                    <div className={classNames(" md:w-1/2 w-full max-md:block md:pb-10", { "hidden": item.id % 2 === 0 })} >
                        <BaseScrollAnimation children={<img src={item.image} className='lg:w-[475px] w-full object-contain' />} />
                    </div>
                    <div className={classNames(" pt-10 md:pt-0 md:w-1/2 w-full flex flex-col", { " pr-0 md:pr-5": item.id % 2 == 0 })} >
                        <BaseScrollAnimation children={<span className="  lg:text-2xl md:text-xl text-llg font-medium">{item.label}</span>} />
                        {item.content && <span className="  pt-4 md:text-llg text-md">{item.content}</span>}
                        <button onClick={() => setCloseModal(!closeModal)}
                            className=" flex items-center hover:underline underline-offset-2 text-start pt-1 font-medium lg:text-lxl  md:text-md w-full  text-[#058C52]">
                            <span className="">{t("advise")} </span>
                            <IconBase  icon="arrowright" color={"currentColor"} size={22} />
                        </button>
                        <div className="w-full py-5 md:space-y-5">
                            {item.description.map((temp, index) => (<ItemDescription contentIndex={contentIndex} temp={temp} descIndex={index} openIndexes={openIndexes} setOpenIndexes={setOpenIndexes} />
                            ))}
                        </div>
                    </div>
                    <div className={classNames(" md:w-1/2 w-full max-md:hidden", { "hidden": item.id % 2 !== 0 })} >
                        <BaseScrollAnimation boxVariantCustom={boxVariant} children={<img src={item.image} className='lg:w-[475px] w-full object-contain' />} />
                    </div>
                </div>))}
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

const ItemDescription = ({ temp, descIndex, setOpenIndexes, openIndexes, contentIndex }) => {

    const toggleCollapse = (contentIndex, descIndex) => {
        const updatedOpenIndexes = [...openIndexes];
        updatedOpenIndexes[contentIndex] = descIndex;
        setOpenIndexes(updatedOpenIndexes);
    };

    const isOpen = openIndexes[contentIndex] === descIndex;

    return <div className="w-full ">
        <div key={temp.id} onClick={() => toggleCollapse(contentIndex, descIndex)}
            className={classNames(" pl-3 cursor-pointer hover:text-green-400 w-full flex space-x-2 space-y-2 items-center",  // { "hidden": isOpen },
                { "text-green-400": isOpen },
                { "hidden": isOpen },
            )}>
            <div className="hidden md:block"> <IconBase color={"currentColor"} icon={temp.icon} size={"20px"} /></div>
            <div className=" md:hidden"> <IconBase color={"currentColor"} icon={temp.icon} size={"18px"} /></div>
            <span className="text-lmd lg:text-llg font-medium ">{temp.label}</span>
        </div>
        <Collapse isOpened={isOpen}>
            <div className=" space-y-2 mb-2 w-full flex flex-col px-5 pb-4 pt-2 drop-shadow-lg bg-white">
                <div className="flex space-x-2 text-green-500">
                    <div className="hidden md:block"> <IconBase color={"currentColor"} icon={temp.icon} size={"20px"} /></div>
                    <div className=" md:hidden"> <IconBase color={"currentColor"} icon={temp.icon} size={"18px"} /></div>
                    <span className="text-lmd lg:text-llg font-medium ">{temp.label}</span>
                </div>
                <span className="lg:text-llg text-md">{temp.desc}</span>
            </div>
        </Collapse>
    </div>
}