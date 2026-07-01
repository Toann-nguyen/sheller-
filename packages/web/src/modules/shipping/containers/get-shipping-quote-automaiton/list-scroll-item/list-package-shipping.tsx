import { Spin } from "antd"
import { ShippingQuoteAutomationsContextType } from "core-modules"
import { observer } from "mobx-react"
import { useContext, useState } from "react"
import { useTranslation } from "react-i18next"
import { PackageCallAuto } from "src/modules/shipping/components/get-shipping-quote-automation/package-call-auto"
import { ButtonIcon } from "web-components"

interface Iprops {
    context: any
}

export const ListPackageShipping = observer(({ context }: Iprops) => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "shipping_process_and_quoting" });
    const { indexPage, pageSize, total, onNext, onPrev, data, dataOrder, loading, onRefresh } = useContext(
        context
    ) as ShippingQuoteAutomationsContextType
    const [load, setLoad] = useState<boolean | undefined>(false)
    const [order, setOrder] = useState<any>([])
    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    return (
        <div className="w-full h-full flex flex-col" style={{ minHeight: 0 }}>
            <div className='w-full h-[44px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
                <div className='flex flex-row space-x-2 items-center'>
                    <ButtonIcon
                        onClick={() => onRefresh()}
                        icon="reload1-outline"
                        size="small"
                    />
                </div>
                <div className='flex flex-row items-center'>
                    <span className='text-xs mr-2 text-gray-800'>
                        {/* {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t("package")} */}
                        {showIndexTemp}-{pageSizeTemp} {t("package")}
                    </span>
                    <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                        disabled={indexPage === 1}
                    />
                    <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                        disabled={pageSize * indexPage >= total}
                    />
                </div>
            </div>
            <div className="overflow-y-auto w-full h-full flex flex-col">
                {
                    dataOrder.dataOrderList.length > 0 && dataOrder.dataOrderList?.map((item, index) =>
                        <PackageCallAuto item={item} index={index} key={index} context={context} />
                    )
                }
                {dataOrder.dataOrderList.length == 0 &&
                    // <div className="flex flex-col w-full h-full items-center justify-center">
                    //     <IconBase icon="product-outline" color={Colors.gray[300]} size={100} />
                    //     <span className="text-gray-500 text-lg">{t("emty_package")}</span>
                    // </div>
                    <div className="min-w-[440px] w-full h-full flex justify-center items-center flex-col"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                        <Spin />
                        <span>Loading...</span>
                    </div>
                }
            </div>
        </div>
    )
})