import { Modal } from "antd"
import { TransferProductContextType } from "core-modules"
import { PackageModelExtend } from "core-server"
import { observer } from "mobx-react"
import { useContext, useEffect, useState } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ModalPackageDetail } from "web-container"


interface IProps {
    index: number;
    item: PackageModelExtend;
    context: any
}

export const TransferPackageItem = observer(({ context, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { deleteItem } = useContext(context) as TransferProductContextType;
    const [closeModal, setCloseModal] = useState(false)

    useEffect(() => {
        item.isValidated = true
    }, [JSON.stringify(item)])

    return (
        <div className="w-full flex flex-row items-center border-b px-2">
            <div className="flex flex-col">
                <Barcode value={item?.code || ""} width={1} height={36} displayValue={false} fontSize={10} marginLeft={0} />
            </div>
            <div className="flex flex-1 flex-col space-x-1">
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd font-medium">{item?.code}</span>
                    <span onClick={() => { setCloseModal(true) }} className="text-blue-400 text-lxs cursor-pointer">{t("detail_package")}</span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd font-medium">{t("order")}</span>
                    <span className="text-lmd font-medium">#{item?.order_info?.code}</span>
                </div>
            </div>
            <div className="flex flex-1 flex-col items-center">
                <span className="text-lmd text-gray-500">{t("bale_size")} (L x W x H) (mm)</span>
                <span className="text-lmd text-gray-700">{(item?.package_info?.long)} x {(item?.package_info?.width)} x {(item?.package_info?.height)}</span>
            </div>
            <div className="flex flex-1 flex-col items-center">
                <span className="text-lmd text-gray-500">{t("mass")} gram</span>
                <span className="text-lmd text-gray-700">{item?.package_info?.weight ? item?.package_info?.weight : 0}</span>
            </div>
            <a className="flex-[0.5] text-center"> <IconBase icon="printer-outline" size={20} color={Colors.gray[500]} /></a>
            <button onClick={() => deleteItem(item, "package")}>
                <IconBase icon="delete-outline" color={Colors.gray[500]} size={16} />
            </button>
            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                onCancel={() => {
                    setCloseModal(false);
                }}
                className='ant-choose-template'
            >
                <ModalPackageDetail onCloseModal={(value) => { setCloseModal(value) }} item={item.package_info} />
            </Modal>
        </div>
    );
})
