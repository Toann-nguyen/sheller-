import { Modal } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
import { NotificationChangeModal } from "./notification-change-modal/notification-change-modal";

export const HeaderEditDetailOrder = observer(() => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const [isOpen, setIsOpen] = useState<boolean>(false)

    return <div className=" items-center border-b flex flex-row justify-between px-3 py-2">
        <span className=" font-medium text-llg " >{t("edit_order")}</span>
        <div className="flex flex-row  gap-x-3">
            <ButtonBase onClick={() => { }} label={t("cancle")!} size="xs" />
            <ButtonBase onClick={() => { setIsOpen(true) }} label={t("save_change")!} size="xs" template="ActionBlueOutline" iconLeft="printer-outline" />
        </div>
        <Modal
            closable={false}
            open={isOpen}
            footer={null}
            onCancel={() => {
                setIsOpen(false);
            }}
            className='ant-notification'
        >
            <NotificationChangeModal
                onCloseModal={(value) => setIsOpen(value)} />
        </Modal>
    </div>
})