
import { Modal } from "antd";
import { useCreateInventorysContext } from "core-modules";
import { INVENTORY_STATUS, InventoryPackageExtend } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { CheckBox, InputEditing } from "web-components";
import { ModalPackageDetail } from "web-container";
import { DropDownPositionSelect } from "../../dropdown-position-select";

interface Iprops {
    index?: any,
    item: InventoryPackageExtend
}

export const PackageOfTransitionBillStep3 = observer(({ index, item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    const [closeModal, setCloseModal] = useState(false)

    return (
        <div className="w-full">
            <div className="w-full flex flex-row border-b-[1px] relative">
                <div className="flex pl-3 py-2 flex-[1] items-start flex-col border-r-[1px]">
                    <div className="flex flex-row space-x-2">
                        <div className="flex flex-col">
                            <Barcode value={item?.code || ""} width={1} height={36} displayValue={false} fontSize={10} margin={0} />
                        </div>
                        <div className="flex flex-1 flex-col space-y-1">
                            <div className="flex flex-row space-x-2">
                                <span className="text-lmd font-medium">{item?.code}</span>
                                <span onClick={() => { setCloseModal(true) }} className="text-blue-400 text-lxs cursor-pointer">{t("detail")}</span>
                            </div>
                            <div className="flex flex-row space-x-2">
                                <span className="text-lmd">{t("order")}</span>
                                <span className="text-lmd">{item?.order_info?.code}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex-[2]">
                    <div className="flex flex-[2] flex-col border-x-[1px] relative">
                        <div className="flex pt-2 flex-col px-3 pb-2 border-b-[1px]">
                            <div className="flex flex-row mb-2">
                                <span className="w-full text-lmd font-medium">{t("inventory_resault")}</span>
                            </div>
                            <div className="flex flex-row space-x-1">
                                <div className={"px-3 py-2 flex-1 bg-blue-50"}>
                                    <div className="h-[49px] w-full text-md text-gray-500">
                                        <InputEditing
                                            disabled={data.step == INVENTORY_STATUS.STATUS_FINISHED ? true : false}
                                            value={item && item?.quality} onChange={(value) => { item!.quality = value; }}
                                            className='w-full border-b-[1px]'
                                            placeholder={t("quality") || ""} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex py-2 flex-col  border-b-[1px]">
                            <div className="flex flex-row items-center px-3">
                                <CheckBox
                                    disabled={data.step == INVENTORY_STATUS.STATUS_FINISHED ? true : false}
                                    checked={Boolean(item?.isChosePosition)}
                                    onChange={() => {
                                        if (Boolean(item?.isChosePosition)) {
                                            item!.isChosePosition = 0
                                        } else {
                                            item!.isChosePosition = 1
                                        }
                                    }}
                                    size="xs" />
                                <span className="text-lmd font-medium">{t("positions")}</span>
                            </div>
                            {Boolean(item?.isChosePosition) &&
                                <div className="flex flex-col w-1/4 bg-gray-50 h-[50px] mx-3 py-1 px-2">
                                    <DropDownPositionSelect
                                        disabled={data.step == INVENTORY_STATUS.STATUS_FINISHED ? true : false}
                                        value={item.position?.name}
                                        onSelect={(value) => { item.position = value }}
                                        className="w-[80%]" />
                                </div>}
                        </div>
                        {/* view history */}
                        {/* <div className="w-full bg-gray-50 flex flex-col px-2 py-2 space-y-1">
                <div className="flex flex-row space-x-1 items-center">
                    <span className="text-gray-900 text-lmd font-medium">{t("check_history")}:</span>
                    <span className="text-gray-500 text-lxs">({t("recently_update")}: {item?.viewHistory?.last_update != null ? moment(item?.viewHistory?.last_update).format("HH:mm DD-MM-YYYY") : t("not_update")})</span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="text-gray-900 text-lmd font-medium">{t("position")}</span>
                    <span className="text-gray-900 text-lmd">{item?.viewHistory?.recent_update_position?.name}</span>
                </div>
                <span className="text-lmd"><span className="text-gray-900 text-lmd font-medium">{t("quality")}</span>: {item?.viewHistory?.recent_update_quality || t("not_update")}</span>
            </div> */}
                    </div>
                </div>
                <Modal
                    closable={false}
                    open={closeModal}
                    footer={null}
                    onCancel={() => {
                        setCloseModal(false);
                    }}
                    className='ant-choose-template'
                >
                    <ModalPackageDetail onCloseModal={(value) => { setCloseModal(value) }} item={item} />
                </Modal>
            </div>
        </div >
    )
})