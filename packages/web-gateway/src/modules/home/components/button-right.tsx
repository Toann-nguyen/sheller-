import { Modal } from "antd";
import classNames from "classnames";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalAdvise } from "../containers/home-public/content-home-public/list-part-content/part5/modal-advise/modal-advise";

export const ButtonRightContainer = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "header" });
    const [closeModal, setCloseModal] = useState(false)
    const data = [
        {
            id: 1,
            label: t("contact"),
            icon: "call",
            color: Colors.white
        },
        // {
        //     id: 2,
        //     label: t("playdemo"),
        //     icon: "play-outline",
        //     color: Colors.gray[500]
        // },
        // {
        //     id: 3,
        //     label: t("calculate_costs"),
        //     icon: "play-outline",
        //     color: Colors.gray[500]
        // },
    ]

    return <div className="  fixed z-[99] right-[5%] bottom-[6%] lg:right-[3%] flex-flex-col space-y-3">
        {data.map((item, index) =>
            <button
                key={index}
                onClick={() => setCloseModal(true)}
                className={classNames(" shadow-md hover:bg-green-300 w-14 h-14 md:w-[60px] md:h-[60px]  rounded-xl flex flex-col justify-center items-center md:p-3 md:space-y-1.5",
                    { "bg-white text-gray-500": item.id !== 1 },
                    { "bg-green-500  text-white": item.id == 1 },
                )} >
                <IconBase icon={item.icon} color={item.color} size={20} />
                <span className="md:text-lxs text-sm ">{item.label}</span>
            </button>
        )}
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