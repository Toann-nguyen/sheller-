import { Modal } from "antd"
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


export const ItemPackageShippingPartner = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [closeModal, setCloseModal] = useState(false)

    return (
        <div className="w-full flex flex-row items-start border-b px-3">
            <span className="w-5 py-2">{index + 1}</span>
            <div className="flex flex-col">
                <Barcode value={item?.code || ""} width={1} height={28} displayValue={true} fontSize={10} marginLeft={0} />
            </div>
            <div className="flex py-2 flex-1 flex-col space-y-1">
                <div className="flex flex-row space-x-2" >
                    <span className="text-lmd font-medium">{item?.code}</span>
                    <span onClick={() => { setCloseModal(true) }} className="text-blue-400 text-lxs cursor-pointer">{t("detail")}</span>
                </div>
                <div className="flex flex-row space-x-2" >
                    <span className="text-lmd font-normal">{t("order")}</span>
                    <span className="text-lmd font-normal">#{item.order?.code}</span>
                </div>
            </div>
            <div className="flex py-2 flex-1 flex-col space-y-1">
                <span className="text-lmd font-medium">{t("receiver")}: {item.order?.shipping_address?.name} - {item.order?.shipping_address?.phone_number}</span>
                <span className="text-lmd font-normal">{item.order?.shipping_address?.ward}, {item.order?.shipping_address?.district}, {item.order?.shipping_address?.province}</span>
            </div>
            <div className="flex py-2 flex-1 flex-col items-center">
                <span className="text-lmd text-gray-500">{t("bale_size")} (L x W x H) (cm)</span>
                <span className="text-lmd text-gray-700">{item?.long} x {item?.width} x {item?.height}</span>
            </div>
            <div className="flex py-2 flex-1 flex-col items-center">
                <span className="text-lmd text-gray-500">{t("mass")} (gram)</span>
                <span className="text-lmd text-gray-700">{item?.weight}</span>
            </div>
            <div className="flex py-2 flex-1 flex-col items-center">
                <span className="text-lmd text-gray-500">{t('transport_fee')}</span>
                <span className="text-lmd text-gray-700">{item?.grand_total}</span>
            </div>
            <div className="flex py-2 flex-1  flex-col items-center">
                <span className="text-lmd text-gray-700">{item.quality}</span>
            </div>
            <a className="flex-[0.5] flex row justify-center py-2"> <IconBase icon="printer-outline" size={28} color={Colors.gray[500]} /></a>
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