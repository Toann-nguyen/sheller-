import { CURRENCY_MONEY } from 'core-assets'
import { currencyFormat } from 'core-common'
import { usePlanningReceiptBillDetailContext } from 'core-modules'
import { observer } from 'mobx-react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { ItemProductDetail } from 'src/modules/accountant/components/income-planning/item-product-detail'
import { ModalPagingData } from 'web-container'

export const OrderDetail = observer(() => {
    const modalPagingRef = useRef<any>(null)
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const { data } = usePlanningReceiptBillDetailContext();

    return (
        <div className='w-full px-4'>
            {!data.billDetail?.order?.id &&
                <div className="w-full h-full flex flex-col items-center justify-center">
                    <span>{t("emty_plan")}</span></div>
            }
            {data.billDetail?.order?.id &&
                <div className='flex flex-col py-2.5 w-full'>
                    <div className='flex flex-row gap-2'>
                        <span className='font-medium'>{t("order")}: #{data.billDetail.order.code}</span>
                    </div>
                    <span>{data.billDetail?.order.buyer_name}</span>
                    <span>{data.billDetail?.order.buyer_address}</span>
                    <span>{t("order_value")}: {currencyFormat(data.billDetail?.order.value_total)} {CURRENCY_MONEY.VND}</span>

                    <ModalPagingData
                        ref={modalPagingRef}
                        data={data.billDetail?.order.sales_order_items || []}
                        // id={data.quote_recipent?.getTheDefaultJobs?.id}
                        itemRow={(item, index, dataSelect) =>
                            <ItemProductDetail item={item} key={index} />
                        }
                        headerLabel={t("all_product") + " " + "#123213213"}
                        toolbarLabel={t("product")}
                    />
                </div>}
        </div>
    )
})
