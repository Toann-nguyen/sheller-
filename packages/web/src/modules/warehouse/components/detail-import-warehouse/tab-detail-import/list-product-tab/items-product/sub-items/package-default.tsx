import { INVENTORY_IMPORT_STATUS } from "core-model"
import { useDetailImportWarehousesContext } from "core-modules"
import { PackageImportExtend } from "core-server"
import { observer } from "mobx-react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { CheckBox } from "web-components"

interface IProps {
    index: number
    item?: PackageImportExtend
}

export const ItemPackageDefault = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext();

    return (
        <div className="w-full flex flex-col border-b px-3">
            <div className="flex flex-row items-center space-x-2">
                {detail.step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED ?
                    <span className="w-10 text-center">{index + 1}</span>
                    : <CheckBox disabled checked={item?.selected} onChange={() => item!.selected = !item?.selected} />
                }
                <div className="flex flex-col">
                    <Barcode value={item?.code || ""} width={1} height={28} displayValue={true} fontSize={10} marginLeft={0} />
                </div>
                <div className="flex flex-1 flex-row space-x-2">
                    <span className="text-lmd font-medium">{item?.code}</span>
                    <span onClick={() => { }} className="text-blue-400 text-lxs ">{t("detail_package")}</span>
                </div>
                <div className="flex-[3] bg-blue-50 min-h-[42px] px-3 pt-2 ">
                    <span
                        className="border-b focus:outline-none bg-transparent w-full"
                    > {item?.quality || ""}</span>

                </div>
            </div>
        </div>
    )
})