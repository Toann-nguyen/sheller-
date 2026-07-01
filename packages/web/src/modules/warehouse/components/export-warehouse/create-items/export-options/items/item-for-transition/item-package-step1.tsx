import { Modal } from "antd"
import { useProducExportWarehoueContext } from "core-modules"
import { PackageExport, WarehouseTransferModelExtend } from "core-server"
import { observer } from "mobx-react"
import { useState } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ModalPackageDetail } from "web-container"

interface IProps {
    index: number
    item?: PackageExport
    parent: WarehouseTransferModelExtend
}

export const ItemPackageStep1 = observer(({ index, item, parent }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [closeModal, setCloseModal] = useState(false)

    const { deleteItemBillTransfer } = useProducExportWarehoueContext()

    const onDeletePackage = (obj) => {
        parent.items = [...parent.items?.filter(x => x != obj) || []];
    }
    return (
        <div className="w-full flex flex-row items-center border-b">
            <div className="flex flex-col">
                <Barcode value={item?.code || ""} width={1} height={38} displayValue={false} fontSize={10} marginLeft={0} />
            </div>
            <div className="flex flex-1 flex-col space-y-1">
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd font-medium">{item?.code}</span>
                    <span onClick={() => { setCloseModal(true) }} className="text-blue-400 text-lxs cursor-pointer">{t("detail_package")}</span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd font-normal">{t('order')}:</span>
                    <span className="text-lmd font-normal">{item?.order_info?.code}</span>
                </div>
            </div>
            <div className="flex flex-1 flex-col items-center">
                <span className="text-lmd text-gray-500">{t("bale_size")} (L x W x H) (mm)</span>
                <span className="text-lmd text-gray-700">{parseInt(item?.long!)} x {parseInt(item?.width!)} x {parseInt(item?.height!)}</span>
            </div>
            <div className="flex flex-1 flex-col items-center">
                <span className="text-lmd text-gray-500">{t("mass")} gram</span>
                <span className="text-lmd text-gray-700">{item?.weight ? parseInt(item.weight) : 0}</span>
            </div>
            <a className="flex-[0.5] text-center"> <IconBase icon="printer-outline" size={28} color={Colors.gray[500]} /></a>
            <a
                onClick={() => parent.items && parent.items.length > 1 ? onDeletePackage(item) : deleteItemBillTransfer(parent)}
                className="flex-[0.5] text-center">
                <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
            </a>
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
    )
})