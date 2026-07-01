import { Modal } from "antd";
import { useDetailOrderContext } from "core-modules";
import { SALE_APPROVAL_STATE } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd } from "web-components";
import { NotificationFeeOrderModal } from "./notification-fee-order-modal/notification-fee-order-modal";

export const SideAdminApprove = observer(() => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const { data } = useDetailOrderContext();
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const { sessionStore } = useCoreStores();
    const [isReject, setIsReject] = useState<boolean>(false);
    const dataApprove = [
        {
            key: 1,
            label: t("reject")!,
            onClick: () => {
                setIsOpen(true);
                setIsReject(true)
            }
        }
    ];

    return (
        <div className="w-full">
            {data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_NEW ||
                data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_WAIT_APPROVAL ||
                data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_CANCELED ?
                <div className=" space-y-2 flex flex-col items-center p-4">
                    <span> {t("confirm_fee_order")}</span>
                    <ButtonAdd
                        menus={dataApprove}
                        onClick={() => { setIsOpen(true); setIsReject(false) }}
                        iconLeft="printer-outline"
                        label={t("yes")!} template="ActionBlueOutline" size="xs" />
                </div> : null
            }
            {data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_APPROVED &&
                <div className=" w-full p-3 rounded flex flex-col items-center">
                    <span>{t("warning1")}</span>
                    <span className=" mt-[22px] text-llg  font-medium">{t("yesed")}</span>
                    <button className=" text-lxs text-blue-400 w-full text-end">{t("history_approve")}</button>
                </div>}
            {data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_REJECTED &&
                <div className=" w-full p-3 rounded flex flex-col items-center">
                    <span>{t("warning3")}</span>
                    <span className=" mt-[22px] text-llg  font-medium">{t("rejected")}</span>
                    <button className=" text-lxs text-blue-400 w-full text-end">{t("history_approve")}</button>

                </div>}
            <Modal
                closable={false}
                open={isOpen}
                footer={null}
                onCancel={() => {
                    setIsOpen(false);
                }}
                className='ant-notification'
            >
                <NotificationFeeOrderModal
                    isReject={isReject}
                    onCloseModal={(value) => setIsOpen(value)} />
            </Modal>
        </div>
    )
})
