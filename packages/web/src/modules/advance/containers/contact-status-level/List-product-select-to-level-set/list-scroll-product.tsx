import { Spin } from "antd";
import { ProductInLevelSetsContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ProductAddToLevelSet } from "src/modules/advance/components/contact-status-level/product-add-to-level-set";

interface Iprops {
    context: any
    category_ids?: number
}

export const ListScrollProduct = observer(({ context, category_ids }: Iprops) => {
    const { data, loading } = useContext(context) as ProductInLevelSetsContextType
    const [t, i18n, ready] = useTranslation("contact-status-level");

    return (
        <div className="h-[216px] overflow-y-auto">
            {!loading && data.length > 0 && data.map((item, index) => (
                <ProductAddToLevelSet key={index} item={item} context={context} />
            ))}
            {!loading && data.length === 0 &&
                <div className='w-full h-full flex flex-col justify-center items-center'>
                    <img src='/images/app/not-found.jpg' className='w-40 h-40' />
                    <span className='text-gray-300'>{t("data_not_found")}</span>
                </div>
            }
            {loading &&
                <div className="flex flex-col w-full h-full items-center justify-center space-y-2">
                    <Spin />
                    <span>Loading...</span>
                </div>
            }
        </div>
    )
})