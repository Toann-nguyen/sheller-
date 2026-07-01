import { Modal } from "antd";
import { observer } from "mobx-react";
import { forwardRef, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import "./modal-full-shortcut.css";
export const ModalFullShortCut = observer(forwardRef(({ }, ref) => {
    const [isOpen, setOpen] = useState(false);
    const { t, i18n, ready } = useTranslation("pos")
    const open = () => {
        setOpen(true);
    }

    useImperativeHandle(ref, () => ({
        open
    }))
    const dataKeyOrder = [
        {
            key: "F1",
            label: t("label_f1")
        },
        {
            key: "F2",
            label: t("label_f2")
        },
        {
            key: "F3",
            label: t("label_f3")
        },
        {
            key: "F4",
            label: t("label_f4")
        },
        {
            key: "F7",
            label: t("label_f7")
        },
        // {
        //     key: "F9",
        //     label: t("label_f9")
        // },
        {
            key: "ALT + 1",
            label: t("label_alt_1")
        },
        {
            key: "ALT + 2",
            label: t("label_alt_2")
        },
        {
            key: "ALT + 3",
            label: t("label_alt_3")
        },
        {
            key: "ALT + 4",
            label: t("label_alt_4")
        },
        {
            key: "ALT + 5",
            label: t("label_alt_5")
        },
        {
            key: "ALT + 6",
            label: t("label_alt_6")
        },
    ]

    const dataKeyProduct = [
        {
            key: "Home",
            label: t("label_home")
        },
        {
            key: "↑",
            label: t("label_arrow_up")
        },
        {
            key: "↓",
            label: t("label_arrow_down")
        },
        {
            key: "Esc",
            label: t("label_esc")
        },
        {
            key: "Enter",
            label: t("label_enter")
        },
        {
            key: "Shift",
            label: t("label_shift")
        },
    ]


    return <Modal className="modal-full-shortcut" open={isOpen}
        footer={null} title={null} closable={false}
        onCancel={() => setOpen(false)}>
        <div className="w-full h-full flex flex-col ">
            <div className="h-[48px] px-3 w-full flex flex-row justify-between items-center border-b">
                <span className="text-lg font-medium">{t("list_shortcut")}</span>
                <button onClick={() => setOpen(false)}>
                    <IconBase icon="close-outline" size={16} />
                </button>
            </div>
            <div className="p-3 w-full flex flex-col space-y-4">
                <span className="font-medium">{t("action_in_order")}</span>
                <div className="grid grid-cols-3 gap-4 w-full">
                    {dataKeyOrder.map((item, index) =>
                        <div key={index} className="flex flex-row items-center space-x-2">
                            <div className="w-14 h-8 flex-none border rounded flex justify-center items-center border-black">
                                <span className="font-medium">{item.key}</span>
                            </div>
                            <span>{item.label}</span>
                        </div>
                    )}
                </div>
            </div>
            <div className="p-3 w-full flex flex-col space-y-4">
                <span className="font-medium">{t("action_in_order")}</span>
                <div className="grid grid-cols-3 gap-4 w-full">
                    {dataKeyProduct.map((item, index) =>
                        <div key={index} className="flex flex-row items-center space-x-2">
                            <div className="w-14 h-8 flex-none border rounded flex justify-center items-center border-black">
                                <span className="font-medium">{item.key}</span>
                            </div>
                            <span>{item.label}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </Modal>

}))