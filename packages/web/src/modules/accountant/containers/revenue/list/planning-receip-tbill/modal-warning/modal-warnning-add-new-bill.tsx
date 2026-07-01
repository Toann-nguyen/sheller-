import { Modal } from "antd";
import { observer } from "mobx-react";
import { forwardRef, useImperativeHandle, useState } from "react";
import { useTranslation } from 'react-i18next';
import { ItemReceiptShortDetailV2 } from "src/modules/accountant/components/income-planning/item-receipt-short-detailV2";
import { Colors } from "web-assets";
import { ButtonBase, ButtonIcon, IconBase } from "web-components";
import "./modal-warnning-add-new-bill.css";

interface IProps {
    item?: any;
}

export const ModalWarningAddNewBill = observer(forwardRef((props: IProps, ref) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const [isOpenModal, setIsOpenModal] = useState(false)

    const onOpenModal = () => {
        setIsOpenModal(true)
    }

    const onCloseModal = () => {
        setIsOpenModal(false)
    }

    useImperativeHandle<any, any>(ref, () => ({
        open: () => onOpenModal(),
        close: () => onCloseModal(),
    }), [])


    return (
        <Modal
            className="modal-warnning-add-new-bill"
            closable={false}
            footer={null}
            open={isOpenModal}
        >
            <div className="w-full h-full flex flex-col">
                <div className="flex flex-row justify-between py-2 px-4 border-b border-gray-100">
                    <div className="flex flex-row space-x-2 items-center">
                        <IconBase icon={"warning"} size={16} color={Colors.red[300]} />
                        <span className="text-llg text-red-300">{t("warning")}</span>
                    </div>
                    <ButtonIcon
                        icon="close-outline"
                        size="xs"
                        onClick={() => onCloseModal()}
                    />
                </div>
                <div className="flex-1 flex flex-col space-y-4 p-3">
                    <span className="text-md">{t("warning_description")}</span>
                    <div className="flex flex-col space-y-2 bg-gray-50 p-2">
                        <span className="text-md">{t("bill_quantity", { quantity: 2 })}</span>
                        <div className="flex flex-col w-full">
                            {[1, 2, 3].map((bill, index) => (
                                <ItemReceiptShortDetailV2 />
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex flex-row justify-end px-4 py-2 border-t border-gray-100">
                    <ButtonBase
                        size="small"
                        template="ActionBase"
                        label={t("close") || ""}
                        onClick={() => onCloseModal()}
                    />
                    <ButtonBase
                        template="ActionBlue"
                        iconLeft="checkmark-outline"
                        size="small"
                        label={t("apply") || ""}
                        onClick={() => onCloseModal()}
                    />
                </div>
            </div>
        </Modal>
    );
}))