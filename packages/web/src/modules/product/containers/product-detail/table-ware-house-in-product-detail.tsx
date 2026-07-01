import { WarehouseProductContextType } from "core-modules";
import { FormattedProduct } from "core-server";
import { observer } from "mobx-react";
import React, { useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Loading } from "web-components";

interface IProps {
    context: any;
}
export const TableWareHouseInProductDetail = observer(({ context }: IProps) => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });
    const { getWarehouseQuantity } = useContext(context) as WarehouseProductContextType;
    const [dataInventoryProduct, setDataInventoryProduct] = React.useState<FormattedProduct[]>([])
    const [isFetching, setIsFetching] = React.useState<boolean>(false)
    const getData = async () => {
        setIsFetching(true)
        const res = await getWarehouseQuantity()
        if (res.status) {
            setDataInventoryProduct(res.data)
        }
        setIsFetching(false)
    }

    useEffect(() => {
        getData()
    }, [])

    console.log(dataInventoryProduct)
    return (
        <>
            {
                !isFetching && dataInventoryProduct?.length > 0 && <>
                    <HeaderTableWareHouseInProductDetail />
                    <div className="flex flex-col">
                        {dataInventoryProduct[0]?.qty?.map((item, index) => (
                            <div className="flex" key={index}>
                                <div className="p-3 min-w-[263px] grow border-b border-r border-gray-100">
                                    {item?.warehouse_name}
                                </div>
                                <div className="flex-none flex flex-col w-3/4">
                                    {item?.qty_detail?.map((unit, index) => (
                                        <div className="w-full flex border-b border-gray-100" key={unit?.counting_unit_name}>
                                            <div className="p-3 min-w-[132px] w-[16.67%] flex-none">{unit?.counting_unit_name}</div>
                                            <div className="p-3 min-w-[132px] w-[16.67%] flex-none justify-items-end grid">{unit?.available}</div>
                                            <div className="p-3 min-w-[132px] w-[16.67%] flex-none justify-items-end grid">{unit?.saleable}</div>
                                            <div className="p-3 min-w-[132px] w-[16.67%] flex-none justify-items-end grid">{unit?.waiting_export}</div>
                                            <div className="p-3 min-w-[132px] w-[16.67%] flex-none justify-items-end grid">{unit?.up_coming}</div>
                                            <div className="p-3 min-w-[132px] w-[16.67%] flex-none justify-items-end grid">{unit?.up_coming}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            }
            {isFetching &&
                <div className="flex w-full h-full flex-col items-center justify-center">
                    <Loading />
                </div>
            }
            {!isFetching && Array.isArray(dataInventoryProduct) && dataInventoryProduct.length === 1 && dataInventoryProduct[0]?.qty?.length === 0 &&
                <div className="flex items-center justify-center text-gray-500 h-[116px]">
                    {t('no_inventory_recorded_yet')}
                </div>
            }
        </>

    )
})

const HeaderTableWareHouseInProductDetail = observer(() => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });

    return (
        <div className="flex text-lmd font-medium bg-gray-50">

            <div className="p-3 min-w-[263px] grow">{t('warehouse')}/ {t('store')}</div>
            <div className="p-3 min-w-[132px] w-[12.5%] flex-none">{t('unit')}</div>
            <div className="p-3 min-w-[132px] w-[12.5%] flex-none justify-items-end grid">{t('avaiable')}</div>
            <div className="p-3 min-w-[132px] w-[12.5%] flex-none justify-items-end grid">{t('disposable')}</div>
            <div className="p-3 min-w-[132px] w-[12.5%] flex-none justify-items-end grid">{t('wait')}</div>
            <div className="p-3 min-w-[132px] w-[12.5%] flex-none justify-items-end grid">{t('delivery')}</div>
            <div className="p-3 min-w-[132px] w-[12.5%] flex-none justify-items-end grid">{t('coming')}</div>
        </div>
    )
})