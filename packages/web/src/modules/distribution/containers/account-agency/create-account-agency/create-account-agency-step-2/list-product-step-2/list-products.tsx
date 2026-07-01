import { Spin } from "antd";
import { ProductListingsAgentContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ItemProduct } from "./item-product";



interface IProps {
    context: any;
}

export const ListProducts = observer(({
    context
}: IProps) => {
    const [t] = useTranslation("distribution-account-agency");
    const { data, loading } = useContext(context) as ProductListingsAgentContextType;

    const headerListProduct = [
        { title: t('stt'), key: "index", style: "w-[51px] text-center" },
        { title: t('product_name'), key: "name", style: "flex-1" },
        { title: t('unit'), key: "unit", style: "w-[158px]" },
        { title: t('price_retail'), key: "price", style: "w-[211px]" },
        { title: "", key: "action", style: "w-[53px]" },
    ];

    console.log('data', data)
    return (
        <div className="h-[340px]">
            {/* Render header */}
            <div className="flex items-center w-full h-10 border-y font-medium pr-2">
                {headerListProduct.map((header) => (
                    <div
                        key={header.key}
                        className={`${header.style} py-2`}
                    >
                        {header.title}
                    </div>
                ))}
            </div>

            {/* Render sản phẩm */}
            {!loading &&
                <div className="h-[300px] overflow-y-auto">

                    {data.map((record, index) => (
                        <ItemProduct key={record.id} item={record} index={index} />
                    ))}
                </div>
            }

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
    );
});
