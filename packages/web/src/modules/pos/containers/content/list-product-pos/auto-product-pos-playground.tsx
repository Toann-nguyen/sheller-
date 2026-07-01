import { Modal } from "antd"
import { CURRENCY_MONEY } from "core-assets"
import { usePOSOrderContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { ItemProductPosSellAuto } from "src/modules/pos/components/item-product-pos-sell-auto"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
const { confirm } = Modal;

interface IProps {
}
export const AutoProductPlayGround = observer(({ }: IProps) => {
    const { t, } = useTranslation("pos");
    const { data } = usePOSOrderContext();

    return <div className="w-full h-full flex flex-col">
        <div className="w-full flex font-medium px-3 py-3 border-b space-x-4 ">
            <span className="w-8 text-center flex-none">{t("stt")}</span>
            <span className="w-full">{t("product")}</span>
            <div className="flex flex-row flex-none">
                <div className="flex flex-row w-full  space-x-4">
                    <span className="w-20">{t("quantity")}</span>
                    <div className="w-32 flex items-end">
                        <span>{t("unit")}</span>
                    </div>
                    <div className="w-32 flex justify-end">
                        <span className="">{t("price")} ({CURRENCY_MONEY.VND})</span>
                    </div>
                    <div className="w-32 flex justify-end">
                        <span>{t("into_money")} ({CURRENCY_MONEY.VND})</span>
                    </div>
                </div>
                <div className="w-14 flex-none " />
            </div>
        </div>
        <div className="h-full overflow-y-auto">
            {data.productSellAuto?.map((item, index) =>
                <ItemProductPosSellAuto item={item} index={index} key={Math.random()} />)
            }
            {data.productSellAuto.length === 0 &&
                <div className="w-full h-full flex flex-col justify-center items-center space-y-2">
                    <div className="bg-green-50 h-[160px] w-[160px] rounded-full flex items-center justify-center ">
                        <IconBase icon="rfidcard-outline" size={90} color={Colors.green[200]} />
                    </div>
                </div>
            }
        </div>
    </div>
})