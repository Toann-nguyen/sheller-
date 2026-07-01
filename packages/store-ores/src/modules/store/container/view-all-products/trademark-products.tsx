import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useListProductsContext } from "src/context/list-product-context";

export const TrademarkProducts = observer(() => {
    const [t, i18n, ready] = useTranslation("store");

    const { data } = useListProductsContext()


    return <div className=" w-full flex flex-col py-5 items-center px-4 ">
        <div className="w-full max-w-[1200px] flex flex-col ">
            <span className="font-medium text-xl">{t("trademark")} </span>
            <div className=" pt-2.5 w-full gap-3 flex flex-wrap ">
                {data.logo_trademark.map((item, index) =>
                    <img key={index} src={item.logo} className=" bg-white w-[113px] h-8 object-contain border p-0.5" />
                )}
            </div>
        </div>
    </div>
})