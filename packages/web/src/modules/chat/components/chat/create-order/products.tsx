import { Spin } from "antd";
import { ProductListingsContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ItemProduct } from "./item-product";
interface IProps {
    context: any;
}
export const Products = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('order', { keyPrefix: "filter" });
    const { data, loading } = useContext(context) as ProductListingsContextType;
    if (!ready) return null;
    return <div className="space-y-2 relative overflow-y-auto flex flex-col">
        {!loading && data && data.map((item, index) =>
            <ItemProduct item={item} key={index} />
        )}
        {!loading && (!data || data.length === 0) &&
            <div className="w-full h-[300px] flex justify-center items-center">
                <span>{t("data_not_found")}</span>
            </div>
        }
        {loading &&
            <div className="w-full h-[300px] opacity-100 left-0 right-0 bottom-0 top-0 z-50
                                    flex justify-center items-center flex-col"
                style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                <Spin />
                <span>Loading...</span>
            </div>
        }
    </div>
})