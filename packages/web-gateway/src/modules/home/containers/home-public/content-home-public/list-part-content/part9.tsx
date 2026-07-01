import { Modal } from "antd";
import classNames from "classnames";
import { useState } from "react";
import { Collapse } from 'react-collapse';
import { useTranslation } from "react-i18next";
import { BaseScrollAnimation } from "src/base/base-temp/base-scroll-animation";
import { IconBase } from "web-components";
import { ModalAdvise } from "./part5/modal-advise/modal-advise";

export const Part9Container = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "part9" })
    const [closeModal, setCloseModal] = useState(false);
    const data = [
        {
            id: 1,
            label: t("label1"),
            description: t("l1_desc1"),
        },
        {
            id: 2,
            label: t("label2"),
            description: t("l1_desc2"),
        },
        {
            id: 3,
            label: t("label3"),
            description: t("l1_desc3"),
        },
        {
            id: 4,
            label: t("label4"),
            description: t("l1_desc4"),
        },
        {
            id: 5,
            label: t("label5"),
            description: t("l1_desc5"),
        },

    ]
    const [collapseStates, setCollapseStates] = useState(Array(data.length).fill(false));

    const toggleCollapse = (index) => {
        const updatedCollapseStates = [...collapseStates];
        updatedCollapseStates[index] = !updatedCollapseStates[index];
        setCollapseStates(updatedCollapseStates);
    };
    const boxVariant = {
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        hidden: { opacity: 0, y: 50, }
    };


    return <div className="md:py-10 mt-5 md:mt-0 py-5 w-full flex justify-center items-center lg:py-20">
        <div className="lg:flex-row max-w-[1200px] w-full flex-col px-4 xl:px-0 flex ">
            <div className="lg:flex-col md:flex-row md:w-full max-md:w-full w-1/2 flex flex-col">
                <div className="flex flex-col w-full">
                    <BaseScrollAnimation children={<span className=" max-md:text-xl font-medium text-3xl">{t("header")}</span>} />
                    <span className="max-md:text-lmd max-md:pt-2 text-lxl text-gray-500 pt-5">{t("desc1")}</span>
                    <span className="max-md:text-lmd max-md:pb-4 text-lxl text-gray-500 pb-10">{t("desc2")}</span>
                </div>
                <BaseScrollAnimation children={<button onClick={() => setCloseModal(!closeModal)} className="md:h-[46px] max-md:text-md max-md:w-[120px] w-[180px] rounded-sm py-2 flex justify-center text-start bg-orange-400 text-white text-xl font-medium hover:bg-orange-300">{t("advise")}</button>} />
            </div>
            <div className="w-full  space-y-3 pt-5 flex flex-col md:space-y-5 md:pt-0">

                {data.map((item, index) => (
                    <BaseScrollAnimation
                        key={index}
                        boxVariantCustom={boxVariant}
                        children={<ItemQuestion
                            open={collapseStates[index]}
                            setOpen={() => toggleCollapse(index)}
                            label={item.label}
                            description={item.description}
                            key={index}
                        />} />
                ))}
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

const ItemQuestion = ({ setOpen, open, label, description }) => {

    return <div className="max-md:p-3 w-full bg-gray-50 ">
        <div className={classNames("flex w-full justify-between md:p-5 hover:text-green-500", { "md:bg-gray-100": open })} >
            <span onClick={() => setOpen(!open)} className={classNames("  cursor-pointer max-md:text-md font-medium text-lxl",)} >{label}?</span>
            <button onClick={() => setOpen(!open)} >
                <button className="max-md:hidden">{open ? <IconBase icon="minas-outline" size={20} color={"curentColor"} /> : <IconBase icon="add-outline" size={20} color={"curentColor"} />} </button>
                <button className="md:hidden">{open ? <IconBase icon="minas-outline" size={16} color={"curentColor"} /> : <IconBase icon="add-outline" size={16} color={"curentColor"} />} </button>
            </button>
        </div>
        <Collapse isOpened={open}>
            <div className={classNames("pt-3 md:pt-3", { "p-0": !open }, { " md:p-5": open })} >
                {open && <span className="max-md:text-lmd text-gray-500 ">{description}</span>}
            </div>
        </Collapse>
    </div>
}

