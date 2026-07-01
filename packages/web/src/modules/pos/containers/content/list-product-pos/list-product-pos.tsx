import { CURRENCY_MONEY } from "core-assets"
import { usePOSOrderContext } from "core-modules"
import { observer } from "mobx-react"
import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { ItemProductPos } from "../../../components/item-product-pos"
import { NoData } from "../no-data"
import { ModalFullShortCut } from "./modal-action-in-list/modal-full-shortcut/modal-full-shortcut"
import { PlaygroundAction } from "./play-ground-action"
interface IProps {
}
export const ListProductPos = observer(({ }: IProps) => {
    const { t, } = useTranslation("pos");
    const { data } = usePOSOrderContext();
    const [openModalInfoCustomer, setOpenModalInfoCustomer] = useState<boolean>(false);
    const shortcutRef = useRef<any>(null);


    return <div className="w-full h-full flex flex-col">
        <div className="relative w-full flex font-medium px-3 py-3 border-b space-x-4 ">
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
            {data.products.map((item, index) =>
                <ItemProductPos item={item} index={index} key={Math.random()} />)
            }
            {data.products.length === 0 &&
                <NoData />
            }
        </div>
        <PlaygroundAction />
        <ModalFullShortCut ref={shortcutRef} />
    </div>
})