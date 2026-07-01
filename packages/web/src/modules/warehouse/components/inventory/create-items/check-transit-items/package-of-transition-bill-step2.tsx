
import { Modal } from "antd";
import { useCreateInventorysContext } from "core-modules";
import { InventoryPackageExtend } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { CheckBox } from "web-components";
import { ModalPackageDetail } from "web-container";
import { InventoryPackageResult } from "../common-items/inventory-package-result";

interface Iprops {
    index?: any,
    item: InventoryPackageExtend
}

export const PackageOfTransitionBillStep2 = observer(({ index, item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    const [closeModal, setCloseModal] = useState(false)

    return (
        <div className="w-full">
            <div className="w-full flex flex-row border-b-[1px] relative">
                <div className="flex pl-3 py-2 flex-[1] items-start flex-col border-r-[1px]">

                    <div className="flex flex-row space-x-2">
                        <CheckBox size="md" checked={item?.selected} onChange={() => { item.selected = !item.selected }} />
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
                    <InventoryPackageResult item={item} />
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