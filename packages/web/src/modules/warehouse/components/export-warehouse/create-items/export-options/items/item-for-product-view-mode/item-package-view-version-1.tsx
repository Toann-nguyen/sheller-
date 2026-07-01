import { Modal } from "antd"
import classNames from "classnames"
import { INVENTORY_IMPORT_STATUS } from "core-model"
import { useCreateImportWarehousesContext } from "core-modules"
import { ExportOrderExtends } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import { useState } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ModalPackageDetail } from "web-container"

interface IProps {
    index: number
    item: ExportOrderExtends
}

export const ItemPackageViewVersion1 = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext()
    const [closeModal, setCloseModal] = useState(false)

    return (
        <div className={classNames('w-full flex flex-col', { "mt-1": index == 0 })}>
            <div className="flex flex-row items-center py-2 px-3 h-12 flex-none bg-gray-50 border-b">
                <div className="flex flex-col flex-1">
                    <span className="font-medium text-lmd">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <div className="flex flex-col flex-[3] justify-center">
                    <span className="text-lmd font-medium">{t("receiver")}: {item.shipping_address?.name} - {item.shipping_address?.phone_number}</span>
                    <span className="text-gray-700 text-xs">{item.shipping_address?.ward}, {item.shipping_address?.province}, {item.shipping_address?.district}</span>
                </div>
            </div>
            <div className="w-full">
                {item.packages?.map((obj, i) =>
                    <div className="w-full flex flex-row items-start border-b px-3 space-x-2 py-2" key={i}>
                        <span className="text-lmd font-medium w-[65px]">{i + 1}</span>
                        <div className="flex flex-col">
                            <Barcode value={obj.package_code || ""} width={1} height={28} displayValue={true} textAlign="left" fontSize={10} margin={0} />
                        </div>
                        <div className="flex flex-col justify-center items-center flex-1 space-y-1">
                            <div className="flex  flex-row space-x-2">
                                <span className="text-lmd font-medium">{t("package")}</span>
                                <span className="text-lmd font-medium">{obj.package_code}</span>
                            </div>
                            <div className="flex  flex-row space-x-2">
                                <span className="text-lmd font-medium">{t("transport_code_shipping")}</span>
                                <span className="text-lmd font-medium">{obj.transport_code}</span>
                            </div>
                            <div className="flex  flex-row space-x-2">
                                <span className="text-lmd font-medium">{t("order")}</span>
                                <span className="text-lmd font-medium">#{item?.code}</span>
                            </div>
                        </div>
                        <div className="flex flex-1 flex-col items-center">
                            <span className="text-lmd text-gray-500">{t("bale_size")} (L x W x H) (mm)</span>
                            <span className="text-lmd text-gray-700">{(obj?.long!)} x {(obj?.width!)} x {(obj?.height!)}</span>
                        </div>
                        <div className="flex flex-1 flex-col items-center">
                            <span className="text-lmd text-gray-500">{t("mass")} gram</span>
                            <span className="text-lmd text-gray-700">{obj?.weight ? (obj?.weight) : 0}</span>
                        </div>
                        {data.step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED && <div className="flex flex-1 flex-col items-center">
                            <span className="text-lmd text-gray-700">{obj?.quality}</span>
                        </div>}
                        <a className="flex-[0.5] text-center"> <IconBase icon="printer-outline" size={20} color={Colors.gray[500]} /></a>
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
                )}
            </div>
        </div>

    )
})