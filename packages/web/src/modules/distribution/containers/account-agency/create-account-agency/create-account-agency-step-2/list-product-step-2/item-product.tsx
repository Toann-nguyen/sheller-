import { useCreateAccountAgencyContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { ButtonIcon, ImageView } from "web-components"

interface IProps {
    item: any,
    index: number
}

export const ItemProduct = observer(({ item, index }: IProps) => {
    const [t] = useTranslation("distribution-account-agency");

    const { priceTarget } = useCreateAccountAgencyContext();
    console.log('item', item)

    let listPrice = item?.price_settings?.filter(x => x.customer_group_id === priceTarget);
    let listPriceSort = listPrice?.sort((a, b) => a.price! - b.price!);

    const groupedPrices = listPriceSort.reduce((acc, price) => {
        const unitId = price.counting_unit_id;
        if (!acc[unitId]) {
            acc[unitId] = [];
        }
        acc[unitId].push(price);
        return acc;
    }, {});

    // Lấy thông tin đơn vị từ `counting_units`
    const getCountingUnit = (unitId) => {
        return item.counting_units.find(unit => unit.id === unitId);
    };


    return (<div key={index} className="flex w-full items-center border-b border-gray-200 py-3">
        <div className="w-[51px] text-center font-medium">{index + 1}</div>
        <div className="flex flex-1 gap-3">
            {item.image_ids && item.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className='object-cover w-[72px] h-[40px]' />
                :
                <img src={item?.logo} className='object-cover w-[72px] h-[40px]' />
            }

            <div className="flex-1 flex flex-col">
                <span className="text-gray-900 font-medium">
                    {item?.name}
                </span>
                <span className="text-gray-700 text-xs">
                    {t('sku')} {item?.sku}
                </span>
            </div>
        </div>
        <div className="w-[158px] flex flex-col">
            {Object.keys(groupedPrices).map((unitId) => {
                const unit = getCountingUnit(parseInt(unitId));
                return (
                    <span key={unitId}>{unit?.name || ""}</span>
                );
            })}
        </div>
        <div className="w-[211px] flex flex-col">
            {/* {Object.keys(groupedPrices).map((unitId) => (
                <div key={unitId} className="flex flex-col">
                    {groupedPrices[unitId].map((priceItem, idx) => (
                        <span key={idx}>
                            {priceItem.price} {CURRENCY_MONEY.VND}
                        </span>
                    ))}
                </div>
            ))} */}
        </div>
        <div className="w-[53px] flex justify-center items-center">
            <ButtonIcon
                icon="delete-outline"
                onClick={() => {
                    // removeItemInProductService([item.id])
                }}
                color={Colors.gray[400]}
            />
        </div>

    </div >
    )
})