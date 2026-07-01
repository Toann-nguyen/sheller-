import classNames from "classnames"
import { useMutipleSelectPackage } from "core-modules"
import { PackageExport } from "core-server"
import { observer } from "mobx-react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { CheckBox } from "web-components"

interface IProps {
    item: PackageExport | any
}

export const PackageItemSelect = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const { dataSelect, setDataSelect } = useMutipleSelectPackage()
    const handleChange = (pack) => {
        if (dataSelect.find((x) => x === pack)) {
            setDataSelect(dataSelect.filter((x) => x !== pack));
        } else setDataSelect([...dataSelect, pack]);
    }

    return (
        <div
            className={classNames('flex flex-row items-center h-[56px] px-2 py-2 space-x-2 border-b border-gray-100 hover:bg-gray-50',
                { "bg-gray-50": dataSelect.includes(item) }
            )}
        >
            <CheckBox primary
                className='w-[33px]'
                checked={dataSelect.includes(item) ? true : false}
                onChange={() => handleChange(item)}
            />
            <div className="flex flex-row w-full">
                <Barcode value={item?.code || ""} width={1} height={28} displayValue={true} fontSize={10} marginLeft={0} />
                <div className="flex flex-col flex-[0.5] items-start space-y-1 py-2">
                    <span className="text-lmd font-medium">{item?.code}</span>
                    <span className="text-lmd text-gray-700 ">#{item.order_info?.code}</span>
                </div>
                <div className="flex pt-2 flex-1 flex-col space-y-1 items-start">
                    <span className="text-lmd font-medium">{t("shipping_to")}: {item?.shipping_address?.name} - {item?.shipping_address?.phone_number}</span>
                    <span className="text-lmd font-normal">{t("address")} {item?.shipping_address?.ward}, {item?.shipping_address?.district}, {item?.shipping_address?.province}</span>
                </div>
            </div>
        </div>
    )
})
