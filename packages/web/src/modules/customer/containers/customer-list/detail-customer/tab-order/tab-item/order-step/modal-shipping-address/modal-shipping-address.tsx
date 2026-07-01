import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Modal } from "antd";
import classNames from "classnames";
import { AddressModel, IPOS, IWarehouseAddress } from "core-model";
import { useCustomerCretateOrderProductContext } from "core-modules";
import { SHIPPING_TYPE, dataDelivery } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { useTranslation } from 'react-i18next';
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { CreateAddress } from "./add-new-address";
import "./modal-shipping-address.css";

interface IProps {

}

export const ModalSelectShippingAddress = observer(forwardRef(({ }, ref) => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const [isOpenModal, setIsOpenModal] = useState(false);
    const { data, shipping_address, warehouseAddress } = useCustomerCretateOrderProductContext();
    const { cacheStore } = useCoreStores()
    const [tempShippingType, setTempShippingType] = useState<SHIPPING_TYPE | undefined>(undefined)
    const [tempAddressShipping, setTempAddressShipping] = useState<AddressModel | IPOS | IWarehouseAddress | undefined>(undefined)
    const [showAddressLayout, setShowAddressLayout] = useState(false)

    const onSelectShippingType = (id) => {
        setTempShippingType(id)
    }

    const oonMppingAddress = (address: AddressModel | IPOS | IWarehouseAddress) => {
        if (tempShippingType == SHIPPING_TYPE.AT_STORE) {
            setTempAddressShipping(address as IPOS)
        }
        if (tempShippingType == SHIPPING_TYPE.BY_VENDOR) {
            setTempAddressShipping(address as AddressModel)
        }
        if (tempShippingType == SHIPPING_TYPE.AT_WAREHOUSE) {
            setTempAddressShipping(address as IWarehouseAddress)
        }
    }

    const onClear = () => {
        setTempShippingType(undefined)
        setTempAddressShipping(undefined)
    }


    const onConfirmSelect = () => {
        if (tempShippingType == SHIPPING_TYPE.AT_STORE) {
            data!.shipping_type = tempShippingType
            data!.receive_at_pos_id = tempAddressShipping?.id
            data!.pos = tempAddressShipping as IPOS;
            data!.warehouse = undefined;
            data!.ship_vendor_id = undefined;
            data!.shipping_fee = 0;
            data!.shipping_fee_in_separate_bill = undefined;
        }

        if (tempShippingType == SHIPPING_TYPE.BY_VENDOR) {
            data!.shipping_type = tempShippingType
            data!.address_shipping = tempAddressShipping as AddressModel
        }

        if (tempShippingType == SHIPPING_TYPE.AT_WAREHOUSE) {
            data!.receive_at_pos_id = undefined
            data!.shipping_type = tempShippingType
            data!.pos = undefined;
            data!.warehouse = tempAddressShipping as IWarehouseAddress;
            data!.ship_vendor_id = undefined;
            data!.shipping_fee = 0;
            data!.shipping_fee_in_separate_bill = undefined
        }
        setIsOpenModal(false)
    }

    useImperativeHandle(ref, () => ({
        open: () => {
            setIsOpenModal(true)
        },
        close: () => {
            setIsOpenModal(false)
        }
    }))


    useEffect(() => {
        setTempShippingType(data?.shipping_type)
    }, [data?.shipping_type])

    useEffect(() => {
        if (data?.shipping_type === SHIPPING_TYPE.AT_STORE) {
            setTempAddressShipping(data?.pos)
        }
        if (data?.shipping_type === SHIPPING_TYPE.BY_VENDOR) {
            setTempAddressShipping(data?.address_shipping)
        }
        if (data?.shipping_type === SHIPPING_TYPE.AT_WAREHOUSE) {
            setTempAddressShipping(data?.warehouse)
        }
    }, [])

    const onCancel = () => {
        setIsOpenModal(false)
    }

    return (
        <Modal
            closable={false}
            open={isOpenModal}
            width={900}
            footer={null}
            className='modal-shipping-address'
        >
            <div className='w-full h-[600px] flex flex-col'>
                <div className="w-full h-[52px] flex flex-row justify-between items-center px-4 border-b border-gray-100">
                    <span className="text-llg font-medium">{t("change_address_shipping")}</span>
                    <button
                        onClick={() => {
                            setIsOpenModal(false);
                        }}
                    >
                        <IconBase icon="close-outline" size={21} />
                    </button>
                </div>
                <div className="flex flex-col h-full space-y-2.5 p-2.5 w-full ">
                    {dataDelivery.map((item) =>
                        <div key={item.id} className="flex flex-col gap-1">
                            <button
                                className="flex flex-row items-center"
                                onClick={() => {
                                    onSelectShippingType(item.id)
                                }}>
                                <Icon path={tempShippingType === item.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                    size={"16px"}
                                    color={tempShippingType === item.id ? Colors.blue[600] : Colors.gray[400]}
                                    style={{ marginRight: 8 }} />
                                <span>{t(item.name)}</span>
                            </button>
                            <div className="pl-[16px]">
                                {tempShippingType === item.id && tempShippingType === SHIPPING_TYPE.AT_STORE && cacheStore.listPOSAddress.length > 0 &&
                                    <div className="flex flex-col w-full items-start max-h-[172px] overflow-y-auto gap-2">
                                        {cacheStore.listPOSAddress.map((obj, index) =>
                                            <button key={index}
                                                className={classNames("py-2 gap-1 px-3 flex flex-col w-full ", {
                                                    "bg-blue-50 border border-blue-600": tempAddressShipping?.id === obj.id
                                                },
                                                    { "bg-gray-50": tempAddressShipping?.id !== obj.id }
                                                )}
                                                onClick={() => oonMppingAddress(obj)}
                                            >
                                                <span className="text-lmd font-medium">{obj.name}</span>
                                                <span className="text-lmd">{obj.address}, {obj.ward}, {obj.district}, {obj.province}</span>
                                            </button>
                                        )}
                                    </div>
                                }
                                {tempShippingType === item.id && tempShippingType === SHIPPING_TYPE.BY_VENDOR &&
                                    <div className="flex flex-col w-full gap-2">
                                        <div className="flex flex-col w-full items-start max-h-[172px] overflow-y-auto">
                                            <div className="flex flex-col gap-2 w-full">
                                                {shipping_address?.map((obj) =>
                                                    <button key={obj.id}
                                                        className={classNames("py-2 gap-1 px-3 flex flex-col w-full ", {
                                                            "bg-blue-50 border border-blue-600": tempAddressShipping?.id == obj.id
                                                        },
                                                            { "bg-gray-50": tempAddressShipping?.id != obj.id }
                                                        )}
                                                        onClick={() => oonMppingAddress(obj)}
                                                    >
                                                        <span className="text-lmd font-medium">{obj.name}</span>
                                                        <span className="text-lmd text-left"> {obj.address}, {obj.ward}, {obj.district}, {obj.province}</span>
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        {showAddressLayout && <CreateAddress
                                            close={setShowAddressLayout}
                                        />}
                                        {!showAddressLayout && <button
                                            onClick={() => {
                                                setShowAddressLayout(true)
                                            }}
                                            className="flex flex-row items-center gap-1 text-blue-400">
                                            <IconBase
                                                icon="add-outline"
                                                size={14}
                                                color={Colors.blue[400]}
                                            />
                                            <span>{t("add_new_address")}</span>
                                        </button>}
                                    </div>
                                }
                                {tempShippingType === item.id && tempShippingType === SHIPPING_TYPE.AT_WAREHOUSE && cacheStore.warehouses.length > 0 &&
                                    <div className="flex flex-col w-full items-start max-h-[172px] overflow-y-auto gap-2">
                                        {warehouseAddress?.map((obj) =>
                                            <button key={obj.id}
                                                className={classNames("py-2 gap-1 px-3 flex flex-col w-full ", {
                                                    "bg-blue-50 border border-blue-600": tempAddressShipping?.id == obj.id
                                                },
                                                    { "bg-gray-50": tempAddressShipping?.id != obj.id }
                                                )}
                                                onClick={() => oonMppingAddress(obj)}
                                            >
                                                <span className="text-lmd font-medium">{obj.name}</span>
                                                <span className="text-lmd text-left">{obj.address}, {obj.ward?.name}, {obj.district?.name}, {obj.province?.name}</span>
                                            </button>
                                        )}
                                    </div>
                                }
                            </div>
                        </div>
                    )}
                </div>
                <div className="flex flex-row items-center h-[56px] justify-end px-3 space-x-3 py-3 border-t-[1px]">
                    <ButtonBase
                        className=" flex flex-none justify-center"
                        template='ActionBase'
                        size='small'
                        label={t('back') || ''}
                        onClick={() => onCancel()}
                    />
                    <ButtonBase
                        className=" flex flex-none justify-center"
                        template='ActionBlue'
                        size='small'
                        iconLeft="complete"
                        label={t('confirm') || ''}
                        onClick={() => onConfirmSelect()}
                    />
                </div>
            </div>
        </Modal>
    );
}))