import { OrderApproveProvider, useOrderApproveContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, RadioGroup, Toast } from "web-components";
import { ModalNotiFyWarning } from "web-container";

export const OrderApproveScreen = observer(() => {
    return (
        <OrderApproveProvider>
            <OrderApprove />
        </OrderApproveProvider>
    )
})

const OrderApprove = observer(() => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "order_approve_pefix" });
    const { data, onSubmit } = useOrderApproveContext()
    const [isOpenModal, setOpenModal] = useState(false)

    const dataOption = [
        {
            value: 1,
            label: t("yes")
        },
        {
            value: 0,
            label: t("no")
        },
    ]

    const dataOptionApprove = [
        {
            value: 1,
            label: t("manual")
        },
        {
            value: 0,
            label: t("auto")
        },
    ]

    const onModalConfirm = async () => {
        try {
            showLoading()
            let res = await onSubmit();
            if (res.status) {
                Toast(res.message, "success");
                setOpenModal(false)
            } else {
                Toast(res.message, "error");
            }
            hideLoading()
        } catch (error) {
            hideLoading()
            console.log("Error:", error);
        }

    }

    const handleAcceptSetting = () => {
        setOpenModal(true)
    }

    const onChangeApprove = (value) => {
        if (value === 0) {
            data.isApprove = 0
            data.isChangePrice = 0
            data.isModifyAddress = 0
            data.isModifyVatAdress = 0
        }
        if (value === 1) {
            data.isApprove = 1
            data.isChangePrice = 1
            data.isModifyAddress = 1
            data.isModifyVatAdress = 1
        }
    }

    const onCheckAllOptionNotApprove = () => {
        if (data.isChangePrice == 0 && data.isModifyAddress == 0 && data.isModifyVatAdress == 0) {
            data.isApprove = 0
        }
    }

    return (
        <div className="w-full h-full flex flex-col">
            <div className="h-[48px] px-3 flex flex-row items-center border-b border-gray-100 ">
                <span className="text-llg font-medium">{t("order_approve")}</span>
            </div>
            <div className="flex-1 flex flex-col space-y-4">
                <div className="flex flex-col p-3 space-y-3">
                    <span className="text-lmd text-orange-400">{t("note")}: {t("warnning1")}</span>
                    <div className="flex flex-row space-x-2">
                        <div className="flex flex-col w-[260px] space-y-1 items-end">
                            <span className="text-md">{t("ask_approve")}</span>
                            <span className="text-gray-400 text-lxs text-right">{t("description1")}</span>
                        </div>
                        <RadioGroup
                            primary
                            vertical
                            size="xs"
                            className="space-y-1 text-md"
                            value={data.isApprove}
                            data={dataOptionApprove}
                            onChange={(value) => {
                                onChangeApprove(value)
                            }}
                        />
                    </div>
                </div>
                {/* <CollapseExtend isOpen={data.isApprove === 1 ? true : false}>
                    <div className="flex flex-col bg-gray-50 p-3 space-y-4">
                        <div className="flex flex-row space-x-2">
                            <div className="flex flex-col w-[260px] space-y-1 items-end">
                                <span className="text-md">{t("ask_change_price")}</span>
                            </div>
                            <RadioGroup
                                primary
                                vertical
                                size="xs"
                                className="space-y-1 text-md"
                                value={data.isChangePrice}
                                data={dataOption}
                                onChange={(value) => {
                                    data.isChangePrice = value
                                    onCheckAllOptionNotApprove()
                                }}
                            />
                        </div>
                        <div className="flex flex-row space-x-2">
                            <div className="flex flex-col w-[260px] space-y-1 items-end">
                                <span className="text-md">{t("ask_change_address")}</span>
                            </div>
                            <RadioGroup
                                primary
                                vertical
                                size="xs"
                                className="space-y-1 text-md"
                                value={data.isModifyAddress}
                                data={dataOption}
                                onChange={(value) => {
                                    data.isModifyAddress = value
                                    onCheckAllOptionNotApprove()
                                }}
                            />
                        </div>
                        <div className="flex flex-row space-x-2">
                            <div className="flex flex-col w-[260px] space-y-1 items-end">
                                <span className="text-md">{t("aske_change_vat_address")}</span>
                            </div>
                            <RadioGroup
                                primary
                                vertical
                                size="xs"
                                className="space-y-1 text-md"
                                value={data.isModifyVatAdress}
                                data={dataOption}
                                onChange={(value) => {
                                    data.isModifyVatAdress = value
                                    onCheckAllOptionNotApprove()
                                }}
                            />
                        </div>
                    </div>
                </CollapseExtend> */}
            </div>
            <div className="flex flex-row border-t border-gray-100 p-2 justify-end">
                <ButtonBase
                    size="small"
                    template="ActionBlue"
                    onClick={() => handleAcceptSetting()}
                    label={t("confirm") || ""}
                />
            </div>
            <ModalNotiFyWarning
                message={t("notify_warning") || ""}
                isOpenModal={isOpenModal}
                onCloseModal={setOpenModal}
                onCancel={() => setOpenModal(false)}
                onConfirm={() => onModalConfirm()}
            />
        </div>
    )
})