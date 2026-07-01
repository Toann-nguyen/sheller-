import { Modal } from "antd";
import { usePOSOrderContext } from "core-modules";
import { observer } from "mobx-react";
import React, { useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
import "./modal-confirm-rfid.css";
interface IProps {
    onConfirmRFID: () => void;
}

export const ModalConfirmRFID = observer(React.forwardRef(({ onConfirmRFID }: IProps, ref) => {
    const { t, } = useTranslation("pos");
    const { data } = usePOSOrderContext();
    const [isOpen, setOpen] = useState<boolean>(false);

    const open = () => {
        setOpen(true)
    }

    const close = () => {
        setOpen(false)
    }

    useImperativeHandle(ref, () => ({
        close,
        open,
    }))

    const confirmRFID = () => {
        close();
        onConfirmRFID();
    }

    let totalQuantity = 0;

    data.productSellAuto?.map((item) => {
        item.posQuantity?.map((unit) => {
            totalQuantity += unit.qty || 0;
        })
    })

    return <Modal
        open={isOpen}
        closable={false}
        footer={null}
        width={900}
        height={600}
        className="modal-confirm-rfid"
    >
        <div className="w-full h-full flex flex-col">
            <div className="w-full h-[500px] flex flex-col justify-center items-center">
                <span className="font-medium">{t('total_quantity_scan')}</span>
                <span className="text-[32px] font-medium">{totalQuantity} {t("product").toLocaleLowerCase()}</span>
                <span>{t('error_quantity_rescan')}</span>
            </div>
            <div className="w-full flex flex-row justify-end border-t items-center py-2 px-3 space-x-3">
                <ButtonBase
                    onClick={close}
                    label={t("check")!}
                    template="ActionBase"
                    size="xs" />
                <ButtonBase
                    onClick={confirmRFID}
                    iconLeft="complete"
                    label={t("confirm")!}
                    template="ActionGreen"
                    size="xs" />
            </div>
        </div>
    </Modal>
}))