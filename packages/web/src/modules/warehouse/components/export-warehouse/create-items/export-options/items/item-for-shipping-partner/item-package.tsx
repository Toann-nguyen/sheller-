import { Modal } from "antd"
import { currencyFormat } from "core-common"
import { useCreateExportWarehousesContext } from "core-modules"
import { PackageExport } from "core-server"
import { observer } from "mobx-react"
import { useState } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { ModalPackageDetail } from "src/based/containers/modal-package-detail/modal-package-detail"
import { Colors } from "web-assets"
import { IconBase } from "web-components"

interface IProps {
    index: number
    item: PackageExport
}

export const ItemPackage = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()
    const [closeModal, setCloseModal] = useState(false)

    const onDeletePackage = (pack: PackageExport) => {
        data.packages = data.packages.filter(el => el != pack)
    }

    console.log(item, "item")

    return (
        <div className="w-full flex flex-row items-start border-b px-3 py-2 space-x-2">
            <span className="w-5">{index + 1}</span>
            <div className="flex flex-col">
                <Barcode value={item?.code || ""} width={1} height={28} displayValue={true} fontSize={10} margin={0} />
            </div>
            <div className="flex flex-1 flex-col space-y-1">
                <div className="flex flex-row space-x-2" >
                    <span className="text-lmd font-medium">{item?.code}</span>
                    <span onClick={() => { setCloseModal(true) }} className="text-blue-400 text-lxs cursor-pointer">{t("detail")}</span>
                </div>
                {item.transport_code && <div className="flex flex-row space-x-2" >
                    <span className="text-lmd font-normal">{t("transport_code_shipping")}</span>
                    <span className="text-lmd font-normal">{item.transport_code}</span>
                </div>}
                <div className="flex flex-row space-x-2" >
                    <span className="text-lmd font-normal">{t("order")}</span>
                    <span className="text-lmd font-normal">#{item.order_info?.code}</span>
                </div>
            </div>
            <div className="flex  flex-1 flex-col space-y-1">
                <span className="text-lmd font-medium">{t("receiver")}: {item?.shipping_address?.name} - {item?.shipping_address?.phone_number}</span>
                <span className="text-lmd font-normal">{item?.shipping_address?.ward}, {item?.shipping_address?.district}, {item?.shipping_address?.province}</span>
            </div>
            <div className="flex  flex-1 flex-col items-center">
                <span className="text-lmd text-gray-500">{t("type_packing")} (cm)</span>
                <span className="text-lmd text-gray-700">{item.specification_name}, {item.material_name}, {item?.long}x{item?.width}x{item?.height}</span>
            </div>
            <div className="flex flex-1 flex-col items-center">
                <span className="text-lmd text-gray-500">{t("mass")} (gr)</span>
                <span className="text-lmd text-gray-700 ">{Number(item?.weight)}</span>
            </div>
            <div className="flex flex-1 flex-col items-center">
                <span className="text-lmd text-gray-500">{t('transport_fee')}</span>
                <span className="text-lmd text-gray-700">{currencyFormat(Number(item?.real_fee))}</span>
            </div>
            {/* <a className="flex-[0.5] flex row justify-center "> <IconBase icon="printer-outline" size={28} color={Colors.gray[500]} /></a> */}
            {<a
                onClick={() => onDeletePackage(item)}
                className="">
                <IconBase icon="delete-outline" size={18} color={Colors.gray[400]} />
            </a>}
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