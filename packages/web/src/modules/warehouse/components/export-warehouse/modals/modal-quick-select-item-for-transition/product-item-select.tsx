import classNames from "classnames"
import { useMutipleSelectProduct } from "core-modules"
import { IProduct } from "core-server"
import { observer } from "mobx-react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { CheckBox, ImageView } from "web-components"

interface IProps {
    item: IProduct;
    warehouseId?: number;
}

export const ProductItemSelect = observer(({ warehouseId, item }: IProps) => {
    const { dataSelect, setDataSelect } = useMutipleSelectProduct()
    const [t, i18n, ready] = useTranslation('common')

    const handleChange = (product) => {
        if (dataSelect.find((x) => x === product)) {
            setDataSelect(dataSelect.filter((x) => x !== product));
        } else setDataSelect([...dataSelect, product]);
    }
    const renderQuantityUnit = (item) => {
        const warehouse = warehouseId && item.qty?.find(x => String(x.warehouse_id) == String(warehouseId))?.qty_detail;

        let lstTemp = item.counting_units.map((unit) => {
            let lstTotalQty: any[] = [];
            for (let index = 0; index < item.qty.length; index++) {
                const element = item.qty[index];
                lstTotalQty = [...lstTotalQty, ...element?.qty_detail?.available];
            }
            let totalWithUnit = lstTotalQty.filter(x => x.counting_unit_id == unit.id).map(x => x.qty).reduce((a, b) => a + b, 0);
            let obj = {
                available: warehouse?.available?.find(x => x.counting_unit_id == unit.id)?.qty || 0,
                saleable: warehouse?.saleable?.find(x => x.counting_unit_id == unit.id)?.qty || 0,
                totalAvailable: totalWithUnit,
                ...unit,
            }
            return obj;
        })
        return <div>
            {lstTemp.map((unit, i) =>
                <div key={i} className="text-lxs space-x-3">
                    <span>{t('in_warehouse')}: {unit.available} {unit.name}/{unit.totalAvailable} {unit.name}</span>
                    <span>{t('saleable')}: {unit.saleable} {unit.name}</span>
                </div>
            )}
        </div>
    }

    return (
        <div
            className={classNames('flex flex-row items-center px-2 py-2 space-x-2 border-b border-gray-100 hover:bg-gray-50',
                { "bg-gray-50": dataSelect.includes(item) }
            )}
        >
            <CheckBox primary
                className='w-[33px]'
                checked={dataSelect.includes(item) ? true : false}
                onChange={() => handleChange(item)}
            />
            {item?.image_ids && item?.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-[72px] h-[40px]" />
                :
                <img className="w-[72px] h-[40px] border object-cover"
                    src="/images/logo.png"
                />
            }
            <div className="flex flex-[2] flex-col text-left space-y-[2px]">
                <span className='text-lmd font-medium text-black'>{item.name}</span>
                <span className='text-lxs'>SKU: {item?.sku}</span>
            </div>
            <div className="w-[150px] h-[44px] flex flex-col items-center">
                {item.barcode && <Barcode value={item.barcode} width={0.8} height={44} displayValue={false} margin={0} marginLeft={undefined} marginRight={undefined} />}
                <span className="text-lsm font-normal">{item.barcode}</span>
            </div>
            <div className="flex flex-col flex-[3] h-auto">
                {renderQuantityUnit(item)}
            </div>
        </div>
    )
})