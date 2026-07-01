import { useDashboardSaleContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { ItemRankSale } from "src/modules/dashboard/components/dashboard-sale/item-rank-sale"

export const SaleRanking = observer(() => {
    const { data } = useDashboardSaleContext()
    const [t,] = useTranslation("dashboard", { keyPrefix: "dashboard_sale" });

    return (
        <div className="border rounded-sm">
            <div className="h-11 items-center flex flex-row px-3 border-b font-medium text-llg">
                <span>{t("title_ranking")}</span>
            </div>
            <div className="w-full h-[280px] overflow-y-auto px-3 my-2">
                {data.rankingData && data.rankingData?.map((item, index) =>
                    <ItemRankSale index={index} key={item.user_id} item={item} />
                )}
                {(!data.rankingData || data.rankingData.length == 0) &&
                    <div className="w-full h-full flex flex-col items-center justify-center">
                        <img src='/images/app/not-found.jpg' className='w-[250px] h-[250px] object-cover' />
                    </div>
                }
            </div>
        </div>
    )
})