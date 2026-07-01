import { currencyFormat, currencyFormatToInt } from "core-common";
import { IS_SELLER_TRANSFER } from "core-model";
import { useCreateProductPriceQuotesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { RadioGroup } from "web-components";

export const ShippingTab = observer(() => {
    const { data } = useCreateProductPriceQuotesContext()
    const [t, i18n, ready] = useTranslation('contracts');

    const dataOption = [
        {
            value: 1,
            label: t("yes")
        },
        {
            value: 0,
            label: t("no")
        },
    ]

    return (
        <div className="w-full flex flex-col py-4 px-3 space-y-4">
            <div className="flex items-center flex-row space-x-2">
                <span className="font-medium">{t('is_seller_trnasfer')}:</span>
                <RadioGroup
                    primary
                    value={data.is_transport}
                    onChange={(values) => data.is_transport = values}
                    data={dataOption}
                />
            </div>
            {data.is_transport == IS_SELLER_TRANSFER.YES &&
                <div className='flex flex-row  space-x-2 items-center'>
                    <span className=''>{t("shipping_fee")}:</span>
                    <input
                        value={currencyFormat((data.shipping_fee))}
                        className="outline-none w-[150px] font-medium border-b focus: focus:border-blue-300 border-gray-100 text-right"
                        onChange={(e) => {
                            data.shipping_fee = isNaN(currencyFormatToInt(e.target.value) as any) ? "0" : String(currencyFormatToInt(e.target.value))
                        }}
                    />
                </div>
            }
        </div>
    )
})