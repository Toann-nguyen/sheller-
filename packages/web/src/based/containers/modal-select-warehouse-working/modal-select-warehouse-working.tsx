import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Modal } from "antd";
import classNames from "classnames";
import { IPOS, IWarehouseAddress } from "core-model";
import { useCoreStores } from "core-store";
import { useMemo, useState } from "react";
import { useTranslation } from 'react-i18next';
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import "./modal-select-warehouse-worrking.css";

interface IProps {
    onConfirm?: (value: IPOS | IWarehouseAddress | undefined, type: "POS" | "WAREHOUSE" | string) => void;
    onCancel?: () => void
    onCloseModal: (value: boolean) => void
    itemSelected?: IPOS | IWarehouseAddress
    isOpenModal: boolean
}

export const ModalSelectWareHouseWorking = (({ onConfirm, onCancel, onCloseModal, isOpenModal, itemSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation("common", { keyPrefix: "modal_change_warehouse_and_pos" });
    const { sessionStore, cacheStore } = useCoreStores();
    const [optionSelected, setOptionSelected] = useState(2);
    const [selectedItem, setSelectedItem] = useState<IPOS | IWarehouseAddress | undefined>(itemSelected);


    const listPosWorking = useMemo(() => {
        let posList: IPOS[] = []
        if (cacheStore.listPOSAddress && sessionStore.role_working?.pos) {
            posList = cacheStore.listPOSAddress.filter((pos) => sessionStore.role_working?.pos?.some(el => el.id == pos.id))
        }
        return posList
    }, [cacheStore.listPOSAddress, sessionStore.role_working?.pos])

    let listWarehouseWorking = sessionStore.role_working?.warehouse;

    let radioMenu = [
        {
            id: 1,
            name: t("sales_point"),
            value: "POS",
        },
        {
            id: 2,
            name: t("warehouse"),
            value: "WAREHOUSE",
        },
    ]

    const handleOnConfirm = (e: Event) => {
        onConfirm && onConfirm(selectedItem, radioMenu.find(item => item.id === optionSelected)!.value);
        onCloseModal(false);
    }

    return (
        <Modal
            closable={false}
            open={isOpenModal}
            width={900}
            footer={null}
            className='modal-select-warehouse-working'
        >
            <div className='w-full h-[600px] flex flex-col'>
                <div className="w-full h-[52px] flex flex-row justify-between items-center p-4 border-b border-gray-100">
                    <span className="text-llg font-medium">{t("change_sales_warehouse_info")}</span>
                    <button
                        onClick={() => {
                            onCloseModal(false);
                        }}
                    >
                        <IconBase icon="close-outline" size={21} />
                    </button>
                </div>
                <div className="flex flex-col h-full space-y-1  p-2.5 w-full ">
                    {radioMenu.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col gap-1">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    setOptionSelected(item.id)
                                }}
                                className="flex items-center space-x-1 justify-start"
                            >
                                <div className='w-6 h-6 flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full'>
                                    {optionSelected !== item.id ?
                                        <Icon path={mdiRadioboxBlank}
                                            size={"16px"} color={Colors.gray[800]}
                                        />
                                        :
                                        <Icon path={mdiRadioboxMarked}
                                            size={"16px"} color={Colors.blue[600]}
                                        />
                                    }
                                </div>
                                <div className="">
                                    <span>{item.name}</span>
                                </div>
                            </button>
                            <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto pl-4">
                                {optionSelected == item.id && item.value == "POS" && listPosWorking?.map((el: IPOS, index) => (
                                    <div
                                        key={index}
                                        onClick={() => setSelectedItem(el)}
                                        className={classNames(
                                            "cursor-pointer hover:bg-blue-50 rounded-sm flex flex-col h-[52px] py-2 px-3 space-y-1",
                                            { "bg-blue-50": selectedItem?.id === el.id },
                                            { "bg-gray-50": selectedItem?.id !== el.id },
                                        )}>
                                        <span className="text-lmd font-medium">{el.name}</span>
                                        <span className="text-lmd text-gray-700">{el.address} {el.ward} {el.district} {el.province}</span>
                                    </div>
                                ))}
                                {listPosWorking?.length === 0 && optionSelected == item.id && item.value == "POS" &&
                                    <div className="flex flex-row w-full h-16 justify-center items-center">
                                        <span className="text-gray-500">{t("no_pos_working")}</span>
                                    </div>
                                }
                                {optionSelected == item.id && item.value == "WAREHOUSE" && listWarehouseWorking?.map((el: IWarehouseAddress, index) => (
                                    <div
                                        key={index}
                                        onClick={() => setSelectedItem(el)}
                                        className={classNames(
                                            "cursor-pointer hover:bg-blue-50 rounded-sm flex flex-col h-[52px] py-2 px-3 space-y-1",
                                            { "bg-blue-50": selectedItem?.id === el.id },
                                            { "bg-gray-50": selectedItem?.id !== el.id },
                                        )}>
                                        <span className="text-lmd font-medium">{el.name}</span>
                                        <span className="text-lmd text-gray-700">{el.address} {el.ward?.name} {el.district?.name} {el.province?.name}</span>
                                    </div>
                                ))}
                                {listWarehouseWorking?.length === 0 && optionSelected == item.id && item.value == "WAREHOUSE" &&
                                    <div className="flex flex-row w-full h-16 justify-center items-center">
                                        <span className="text-gray-500">{t("no_warehouse_working")}</span>
                                    </div>
                                }
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex flex-row justify-end h-[56px] px-3 space-x-3 py-3 border-t-[1px]">
                    <ButtonBase
                        className="flex flex-none justify-center"
                        template='ActionBase'
                        size='small'
                        label={t('back') || ''}
                        onClick={() => onCancel && onCancel()}
                    />
                    <ButtonBase
                        className="flex flex-none justify-center"
                        template='ActionBlue'
                        size='small'
                        iconLeft="complete"
                        label={t('confirm') || ''}
                        onClick={(e) => handleOnConfirm(e)}
                    />
                </div>
            </div>
        </Modal>

    );
})