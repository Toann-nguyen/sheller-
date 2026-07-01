import { Modal } from "antd"
import { ExportWarehouseModelExtend, PackageImportExtend, PackingWarehouseModelExtend } from "core-server"
import { observer } from "mobx-react"
import { useState } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ModalPackageDetail } from "web-container"

interface IProps {
    index: number
    item?: PackageImportExtend
    parent: PackingWarehouseModelExtend | ExportWarehouseModelExtend
}

export const ItemPackageViewMode = observer(({ index, item, parent }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [closeModal, setCloseModal] = useState(false)

    return (
        <div className="w-full flex flex-row items-start border-b py-2 px-3 space-x-2">
            <div className="flex flex-col">
                <Barcode value={item?.code || ""} width={1} height={36} displayValue={false} fontSize={10} margin={0} />
            </div>
            <div className="flex flex-1 flex-col space-y-1">
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd font-medium">{item?.code}</span>
                    <span onClick={() => { setCloseModal(true) }} className="text-blue-400 text-lxs cursor-pointer">{t("detail_package")}</span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd">{t("package")}</span>
                    <span className="text-lmd">{item?.order_info?.code}</span>
                </div>
            </div>
            <div className="flex flex-1 flex-col items-center space-y-1">
                <span className="text-lmd text-gray-500">{t("type_packing")} (mmm)</span>
                <span className="text-lmd text-gray-700 font-medium">{item?.specification_name}, {item?.material_name}, {item?.long}x{item?.width}x{item?.height}</span>
            </div>
            <div className="flex flex-1 flex-col items-center space-y-1">
                <span className="text-lmd text-gray-500">{t("mass")} gram</span>
                <span className="text-lmd text-gray-700 font-medium">{item?.weight ? (item?.weight) : 0}</span>
            </div>
            {item?.quality && <div className="flex flex-1 flex-col items-center">
                <span className="text-lmd text-gray-700">{item?.quality}</span>
            </div>}
            <a className="flex-[0.5] text-center"> <IconBase icon="printer-outline" size={28} color={Colors.gray[500]} /></a>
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