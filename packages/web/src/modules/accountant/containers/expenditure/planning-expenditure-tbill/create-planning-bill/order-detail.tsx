import { CURRENCY_MONEY } from 'core-assets'
import { currencyFormat } from 'core-common'
import { useCreatePlanningExpenditureBillsContext } from 'core-modules'
import { observer } from 'mobx-react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { ItemProductDetail } from 'src/modules/accountant/components/income-planning/item-product-detail'
import { ModalPagingData } from 'web-container'

interface Iprops {

}

export const OrderDetail = observer(() => {
    const modalPagingRef = useRef<any>(null)
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data } = useCreatePlanningExpenditureBillsContext()

    return (
        <div className='w-full h-[180px]'>
            {!data.orderSelect?.id &&
                <div className="w-full h-full flex flex-col items-center justify-center">
                    <span>{t("emty_plan")}</span></div>
            }
            {data.orderSelect?.id &&
                <div className='flex flex-col py-2.5 px-3 w-full'>
                    <div className='flex flex-row gap-2'>
                        <span className='font-medium'>{t("order")}: #{data.orderSelect.code}</span>
                        <button
                            className='text-blue-400'
                            onClick={() =>
                                modalPagingRef.current?.open()
                            }
                        >{t("detail")}</button>
                    </div>
                    <span>{data.orderSelect.buyer_name}</span>
                    <span>{data.orderSelect.buyer_address}</span>
                    <span>{t("order_value")}: {currencyFormat(data.orderSelect.value_total)} {CURRENCY_MONEY.VND}</span>

                    <ModalPagingData
                        ref={modalPagingRef}
                        data={data.orderSelect.sales_order_items || []}
                        // id={data.quote_recipent?.getTheDefaultJobs?.id}
                        itemRow={(item, index, dataSelect) =>
                            <ItemProductDetail item={item} key={index} />
                        }
                        headerLabel={t("all_product") + " " + " #" + data.orderSelect.code}
                        toolbarLabel={t("product")}
                    />
                </div>}
        </div>
    )
})
