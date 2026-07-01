import { ExclamationCircleOutlined } from '@ant-design/icons';
import { Modal } from "antd";
import { ShippingStatusExchangeContextProvider, useCreateShippingStatusExchangeContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, ButtonIcon, IconBase, ImageView, Toast } from "web-components";
import { SelectShippingPartnerVarient1 } from "web-container";
import { HeaderScreen } from "../containers/shipping-status-exchange/header-screen";
import { ModalUploadShippingPartnerStatus } from "../containers/shipping-status-exchange/modal-upload-shipping-partner-status/upload-partner-status";
import { SystemStatusLists } from "../containers/shipping-status-exchange/system-status-list";

export const ShippingStatusExchange = observer(() => {
    return (
        <ShippingStatusExchangeContextProvider>
            <ShippingTrackingCodeList />
        </ShippingStatusExchangeContextProvider>
    )
})

const ShippingTrackingCodeList = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping_status_exchange');
    const { onUpdateTrackingCode, data, onClearData, onRefresh } = useCreateShippingStatusExchangeContext()
    const [isOpentModal, onOpentModal] = useState(false)
    const checkSelectNewTrackingCode = async () => {
        let pass = true
        data.errorSelectTrackingCode = undefined
        if (!data.shipping_partner.id) {
            pass = false
            data.errorSelectTrackingCode = "error_select_shipping_partner"
        }
        if (data.shipping_partner.id && data.listSystemShippingStatus.every(el => el.newSatus.length == 0)) {
            pass = false
            data.errorSelectTrackingCode = "error_select_tracking_code"
        }
        return pass
    }

    const onConfirmUpdate = async () => {
        let check = await checkSelectNewTrackingCode()
        if (check) {
            Modal.confirm({
                title: t("warnning"),
                icon: <ExclamationCircleOutlined />,
                content: t("message_warnning"),
                okText: t("confirm"),
                cancelText: t("cancel"),
                onOk() {
                    handleUpdate()
                },
                onCancel() {
                }
            });
        }
    };

    const handleUpdate = async () => {
        try {
            showLoading()
            let res = await onUpdateTrackingCode()
            if (res.status) {
                Toast(t("update_success"), "success")
                onClearData()
                onRefresh()
            } else {
                Toast(res.message || t("update_error"), "error")
            }
            hideLoading()
        } catch (error) {
            console.log(error, "error")
        }
    }
    const onClearStatusSelect = () => {
        data.listSystemShippingStatus = data.listSystemShippingStatus.map(el => {
            el.newSatus = []
            return el
        })
    }

    const onSelectShippingPartner = (item) => {
        onClearStatusSelect()
        data.dataImportFromExcell = []
        data.shipping_partner = item
        data.listSystemShippingStatus = data.listSystemShippingStatus.map(el => {
            if (el.ship_vendors && el.ship_vendors.length > 0) {
                let trackingCodeObject = el.ship_vendors.find(el => el.id == item.id)
                if (trackingCodeObject) {
                    el.newSatus = trackingCodeObject.tracking_converts
                } else {
                    el.newSatus = []
                }
            }
            el.shipping_partner = item
            return el
        })
    }

    return (
        <div className="flex flex-col w-full h-full">
            <HeaderScreen />
            <div className="w-full flex flex-row">
                <div className="flex-1 flex flex-col border-r border-gray-100">
                    <div className="flex flex-row justify-between items-center px-3 h-[40px] border-b border-gray-100">
                        <span className="text-lmd">{t("system_shipping_status")}</span>
                        <IconBase
                            size={16}
                            icon="add-outline"
                            color={Colors.blue[600]}
                        />
                    </div>
                    <div className="w-full px-3 border-b border-gray-100 h-[44px] items-center justify-center flex flex-row">
                        <input
                            value={""}
                            onChange={() => { }}
                            placeholder={t("search") || ""}
                            className="w-full px-1 py-1 outline-none border border-gray-100"
                        />
                    </div>
                    <div className="flex flex-row items-center h-[44px] px-2 justify-end border-b border-gray-100">
                        <span className="text-lxs">1 - {data.listSystemShippingStatus.length} {t("status")}</span>
                    </div>
                </div>
                <div className="flex-[2] flex flex-col">
                    <div className="flex flex-row justify-between items-center px-3 h-[40px] border-b border-gray-100">
                        <span className="text-lmd">{t("list_shipping_partner")}</span>
                        <div className="">
                            <SelectShippingPartnerVarient1
                                disabled={data.listSystemShippingStatus.length == 0}
                                excludeIds={[data.shipping_partner?.id as number]}
                                onSelect={(item) => {
                                    onSelectShippingPartner(item)
                                }}
                            />
                        </div>
                    </div>
                    <div className="w-full h-[88px] flex flex-row border-b border-gray-100">
                        {data.shipping_partner.id ?
                            <div className="w-full h-full relative flex flex-col items-center justify-center">
                                {data.shipping_partner?.image_ids && data.shipping_partner?.image_ids.length > 0 ?
                                    <ImageView id={data.shipping_partner.image_ids[0]} className="w-[120px] h-[40px] object-contain" />
                                    :
                                    <img className="w-[120px] h-[40px] border object-cover"
                                        src="/images/logo.png"
                                    />
                                }
                                <ButtonIcon
                                    onClick={() => { onOpentModal(true) }}
                                    className="absolute top-1 right-1"
                                    size={"xs"}
                                    color={Colors.gray[500]}
                                    icon="bulletedlist-outline"
                                />
                                <ModalUploadShippingPartnerStatus
                                    item={data.shipping_partner}
                                    onCloseModal={onOpentModal}
                                    isOpenModal={isOpentModal}
                                />
                            </div>
                            :
                            <div>
                            </div>}
                    </div>
                </div>
            </div>
            <SystemStatusLists />
            <div className="w-full border-t border-gray-100 h-[48px] flex flex-row justify-end px-2 py-1">
                <ButtonBase
                    size="small"
                    template="ActionBlue"
                    label={t('updatae') || ""}
                    onClick={() => onConfirmUpdate()}
                />
            </div>
        </div>
    )
})