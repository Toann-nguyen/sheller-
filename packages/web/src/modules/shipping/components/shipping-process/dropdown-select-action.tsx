
import { ExclamationCircleOutlined } from '@ant-design/icons';
import { Dropdown, Modal } from "antd";
import classNames from 'classnames';
import { SHIPPING_PROCESSING_TYPE } from 'core-model';
import { useManagementShippingProcessContext } from 'core-modules';
import { PackageTransportModelExtend } from 'core-server';
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonIcon, IconBase, Toast } from "web-components";
import { TypeUpdateACtion } from "./item-package-infor";
interface IProps {
    setAction: (value: TypeUpdateACtion) => void
    item: PackageTransportModelExtend
}
type ItemType = {
    label: string
    key: string
    icon: string
}


type SubMenuType = "rollback" | "out_of_date" | "error" | "shipped" | undefined

let TrackingCode = {
    "8": [SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED, SHIPPING_PROCESSING_TYPE.OUT_OF_DATE, SHIPPING_PROCESSING_TYPE.ERROR],
    "7": [SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED, SHIPPING_PROCESSING_TYPE.ROLLBACK, SHIPPING_PROCESSING_TYPE.ERROR],
    "5": [SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED, SHIPPING_PROCESSING_TYPE.ROLLBACK],
    "4": [SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED, SHIPPING_PROCESSING_TYPE.ERROR]
}

export const DropdownSelectAction = observer(({ setAction, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const { onCancelTransport, onRefresh, onUpDatePackageTrackingStatus } = useManagementShippingProcessContext()
    const [subMenyCase, setSubmenyCase] = useState<any[]>()

    const transportStatus = [
        {
            id: SHIPPING_PROCESSING_TYPE.ALL,
            name: t("all"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.WAITING_PICK,
            name: t("wait_pick_cargo"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.HAS_BILL_OF_LADING,
            name: t("had_bill_of_lading"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.SHIPPING,
            name: t("Shipping"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.SHIPPING_TO_CUSTOMER,
            name: t("ship_to_customer"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.ERROR,
            name: t("error"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED,
            name: t("shipped"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.OUT_OF_DATE,
            name: t("over_date"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.ROLLBACK,
            name: t("roll_back"),
        },
    ]

    const dataDropdowns: ItemType[] = [
        {
            label: t("update_transport_code"),
            key: '1',
            icon: "shipcode-outline"
        },
        {
            label: t("update_shipping_fee"),
            key: '2',
            icon: "shippingcost-outline"
        },
        {
            label: t("exchange_shipping_partner"),
            key: '3',
            icon: "delivery-outline"
        },
        {
            label: t("update_status"),
            key: '4',
            icon: "change-outline"
        },
        {
            label: t("cancel_button"),
            key: '5',
            icon: "close-outline"
        },
    ];

    const handleDropdownCLick = (infor: ItemType) => {
        if (infor.key == '1') {
            handleUpdateBillOfLading()
        }
        if (infor.key == '2') {
            handlUpdateShippingFee()
        }
        if (infor.key == '3') {
            handleExchangeShippingPartner()
        }
        if (infor.key == '4') {
            handleUpdateTrackingStatus()
        }
        if (infor.key == '5') {
            handleCancelShipping()
            setActiveDropdonw(false)
        }
    }

    const handleCancelShipping = () => {
        Modal.confirm({
            title: 'Confirm',
            icon: <ExclamationCircleOutlined />,
            content: t("cancel_message"),
            okText: t("confirm"),
            cancelText: t("cancel"),
            onOk: () => {
                onConfirmCancelPackageToShipping()
            }
        });
    }
    const handleClickSelectStatus = () => {
        Modal.confirm({
            title: 'Confirm',
            icon: <ExclamationCircleOutlined />,
            content: t("exchange_status_message"),
            okText: t("confirm"),
            cancelText: t("cancel"),
            onOk: () => {
                onConfirmExChangeTransportStatus()
            }
        });
    }

    const onConfirmCancelPackageToShipping = async () => {
        showLoading()
        let res = await onCancelTransport(item)
        if (res.status) {
            Toast(res.message || "", "success")
            onRefresh()
        } else {
            Toast(res.message || "", "error")
        }
        hideLoading()
    }

    const onConfirmExChangeTransportStatus = async () => {
        showLoading()
        let res = await onUpDatePackageTrackingStatus(item)
        if (res.status) {
            Toast(res.message || "", "success")
            onRefresh()
        } else {
            Toast(res.message || "", "error")
        }
        hideLoading()
    }

    const handleUpdateBillOfLading = () => {
        setAction("update_tracking_code")
        setActiveDropdonw(false)
    }

    const handleExchangeShippingPartner = () => {
        setAction("update_shipvendor")
        setActiveDropdonw(false)
    }

    const handlUpdateShippingFee = () => {
        setAction("update_fee")
        setActiveDropdonw(false)
    }

    const handleUpdateTrackingStatus = () => {
        setSubmenyCase(TrackingCode[item.status!])
    }

    const onDisableRow = (item, obj: ItemType) => {
        let disacle = false
        if (item.status == SHIPPING_PROCESSING_TYPE.HAS_BILL_OF_LADING && obj.key == "4") {
            disacle = true
        }
        if (item.status == SHIPPING_PROCESSING_TYPE.WAITING_PICK && obj.key == "4") {
            disacle = true
        }
        if (item.status == SHIPPING_PROCESSING_TYPE.SHIPPING && obj.key != "5") {
            disacle = true
        }
        if (item.status == SHIPPING_PROCESSING_TYPE.SHIPPING_TO_CUSTOMER && (obj.key == "1" || obj.key == "2" || obj.key == "3")) {
            disacle = true
        }
        if (item.status == SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED) {
            disacle = true
        }
        if (item.status == SHIPPING_PROCESSING_TYPE.ERROR && (obj.key == "1" || obj.key == "2" || obj.key == "3")) {
            disacle = true
        }
        if (item.status == SHIPPING_PROCESSING_TYPE.OUT_OF_DATE && obj.key != "4") {
            disacle = true
        }
        if (item.status == SHIPPING_PROCESSING_TYPE.ROLLBACK && obj.key != "4") {
            disacle = true
        }
        return disacle
    }

    const renderDropdown = () => {
        return <div className=" z-[999999] w-[200px] flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50 relative"
        >
            <div className="w-full">
                {!subMenyCase && dataDropdowns.map((el, index) =>
                    <button
                        disabled={onDisableRow(item, el)}
                        onClick={() => handleDropdownCLick(el)}
                        key={index}
                        className="text-ellipsis items-center border-b-[1px] overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                        <div className="flex flex-row items-center justify-center space-x-2 h-[32px]">
                            <IconBase icon={el.icon} color={onDisableRow(item, el) ? Colors.gray[300] : Colors.black} size={15} />
                            <span className={classNames("text-lmd",
                                { "text-gray-300": onDisableRow(item, el) }
                            )}>{el.label}</span>
                        </div>
                    </button>
                )}
                {subMenyCase && transportStatus.filter(el => subMenyCase.find(x => x == el.id)).map((el, index) => (
                    <button
                        onClick={() => {
                            item.new_status = el.id.toString()
                            handleClickSelectStatus()
                        }}
                        key={index}
                        className="text-ellipsis items-center border-b-[1px] overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                        <div className="flex flex-row items-center justify-center space-x-2 h-[32px]">
                            <span className='text-lmd' >{el.name}</span>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value)
                }}
            >
                <ButtonIcon
                    icon="more-2"
                    size="xxs"
                />
            </Dropdown >
        </div >
    );
})



