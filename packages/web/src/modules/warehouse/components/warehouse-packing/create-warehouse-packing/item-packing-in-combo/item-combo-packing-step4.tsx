import { Dropdown, Tooltip } from "antd"
import classNames from "classnames"
import { useCreatePackingWarehousesContext } from "core-modules"
import { ComBoPackingSelected, PackingStatus } from "core-server"
import { observer } from "mobx-react"
import { useReducer } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { CheckBox, ImageView } from "web-components"

interface IProps {
    item: ComBoPackingSelected
}
export const ItemComboPackingStep4 = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data } = useCreatePackingWarehousesContext()
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const dataPackingStatus = [
        {
            key: PackingStatus.STATUS_NEW,
            label: t("no_packing")
        },
        {
            key: PackingStatus.STATUS_IN_PROGRESS,
            label: t("in_packing")
        },
        {
            key: PackingStatus.STATUS_COMPLETED,
            label: t("packed")
        },
        {
            key: PackingStatus.STATUS_CANCELED,
            label: t("reject_package")
        },
    ]

    return <div className="w-full py-1">
        {item.type_temp === "other" ?
            <div className=" w-full justify-center bg-gray-50 flex flex-col px-4 space-y-1 py-2 h-[50px]">
                <span className="text-lmd font-medium text-black">{t("other")}</span>
            </div>
            :
            <div className=" w-full justify-center bg-gray-50 flex flex-col px-4 space-y-1 py-2 h-[50px]">
                <div className="flex flex-col">
                    <span className="text-lmd font-medium text-black">{item.code}</span>
                    <span className="text-xs text-gray-700">{item.created_at}</span>
                </div>
            </div>
        }
        {item.products?.map((obj, i) => {
            return <div key={i} className='flex flex-row items-center space-x-2  px-4 py-2 border-b border-gray-100' >
                <div className='w-4/12 flex items-start space-x-2'>
                    <CheckBox primary checked={obj.selected}
                        onChange={() => {
                            obj.selected = !obj.selected;
                            forceUpdate();
                        }}
                    />
                    {obj.image_ids && obj.image_ids?.length > 0 ?
                        <ImageView id={obj.image_ids[0]} className="w-20 h-12 border" />
                        :
                        <div className="w-20 h-12 flex justify-center items-center">
                            <img src="/images/logo.png" />
                        </div>
                    }
                    <div className="flex flex-col w-full text-left space-y-[2px]">
                        <Tooltip title=''>
                            <span className='text-lmd font-medium text-black'>{obj?.name}</span>
                        </Tooltip>
                        <span className='text-lxs'>{t("sku")} {obj?.sku}</span>
                    </div>
                </div>
                <div className='w-2/12 items-center flex justify-center'>
                    <Barcode value={obj.barcode!} fontSize={10} width={0.8} height={37} />
                </div>
                <div className='w-2/12 flex flex-col justify-center items-center'>
                    <span className='text-gray-500'>{t("need_package_combo")}</span>
                    <span className='text-lmd font-medium'>
                        {obj.qty_product.map(qty => {
                            return <div className="space-x-1">
                                <span> {qty.qty}</span>
                                <span> {qty.counting_unit_name} </span>

                            </div>
                        })}
                    </span>
                </div>
                <div className="w-2/12 flex flex-col justify-center items-center">
                    <span className="font-medium">{obj.config?.name}</span>
                    {obj.config?.id_template &&
                        <span className="text-lxs text-gray-500">{obj.config.specifications?.name}, {obj.config.material?.name}, {obj.config.long}x{obj.config.width}x{obj.config.height}(mm)</span>
                    }
                </div>
                <div className=" flex flex-col items-center px-3">
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items: dataPackingStatus.filter(x => x.key != obj.packing_status),
                            onClick: (menu) => {
                                obj.packing_status = Number(menu.key)
                                forceUpdate();
                            }
                        }}
                    >
                        <button className={classNames("rounded-full py-1 px-3 ",
                            { "bg-gray-100 text-black": obj.packing_status === PackingStatus.STATUS_NEW },
                            { "bg-red-50 text-orange-400": obj.packing_status === PackingStatus.STATUS_IN_PROGRESS },
                            { "bg-green-50 text-green-500": obj.packing_status === PackingStatus.STATUS_COMPLETED },
                            { "bg-red-400 text-white": obj.packing_status === PackingStatus.STATUS_CANCELED },
                        )}>
                            <span>{dataPackingStatus.find(x => x.key === obj.packing_status)?.label}</span>
                        </button>
                    </Dropdown>
                    {!obj.isValidated && data.isValidation && obj.packing_status != PackingStatus.STATUS_COMPLETED &&
                        <span className="text-sm text-red-300"> {t("error_packing_status")}</span>
                    }
                </div>

            </div>

        }

        )}
    </div>
})