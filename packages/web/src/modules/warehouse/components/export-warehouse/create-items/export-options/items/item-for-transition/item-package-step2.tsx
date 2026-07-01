import { Modal } from "antd"
import { INVENTORY_IMPORT_STATUS } from "core-model"
import { useCreateExportWarehousesContext } from "core-modules"
import { PackageExport } from "core-server"
import { observer } from "mobx-react"
import { useState } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { CheckBox, IconBase } from "web-components"
import { ModalPackageDetail } from "web-container"

interface IProps {
    index: number
    item?: PackageExport
}

export const ItemPackageStep2 = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()
    const [closeModal, setCloseModal] = useState(false)

    return (
        <div className="w-full flex flex-col border-b px-3">
            <div className="flex flex-row items-start space-x-2">
                {data.step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED ?
                    <span className="w-10 text-center">{index + 1}</span>
                    : <CheckBox checked={item?.selected} onChange={() => item!.selected = !item?.selected} />
                }
                <div className="flex flex-col">
                    <Barcode value={item?.code || ""} width={1} height={28} displayValue={true} fontSize={10} marginLeft={0} />
                </div>
                <div className="flex flex-1 flex-col space-y-1 py-2">
                    <div className="flex flex-row space-x-2">
                        <span className="text-lmd font-medium">{item?.code}</span>
                        <span onClick={() => { setCloseModal(true) }} className="text-blue-400 text-lxs cursor-pointer">{t("detail_package")}</span>
                    </div>
                    <div className="flex flex-row space-x-2">
                        <span className="text-lmd font-normal">{t('order')}:</span>
                        <span className="text-lmd font-normal">#{item?.order_info?.code}</span>
                    </div>
                </div>

                <div className="flex-[3] bg-blue-50 min-h-[46px] px-3 my-2 ">
                    <input
                        disabled={data.step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED ? true : false}
                        value={item?.quality || ""}
                        onChange={(e) => item!.quality = e.target.value}
                        placeholder={t("quality") || ""}
                        className="border-b focus:outline-none bg-transparent w-full"
                    />
                    {item?.erorrQuality && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.erorrQuality)}</span>}
                </div>
                <a className="py-2 w-[66px] text-center"> <IconBase icon="printer-outline" size={28} color={Colors.gray[500]} /></a>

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
    )
})