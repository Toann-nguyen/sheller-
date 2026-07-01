import { Spin } from "antd";
import { useMutipleSelectProduct } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ProductFilter } from "./filter/product-filter";
import { ProductItemSelect } from "./product-item-select";
interface IProps {
    warehouseId?: number;
}
export const ListProductSelect = observer(({ warehouseId }: IProps) => {
    const [t, i18n, ready] = useTranslation('common');
    const { data, loading } = useMutipleSelectProduct()
    return (
        <div className="w-full">
            <ProductFilter />
            <div className="w-full h-[340px] flex relative flex-col overflow-y-auto">
                {!loading && data.map((item: any, index) =>
                    <ProductItemSelect item={item} key={index} warehouseId={warehouseId} />

                )}
                {!loading && data.length === 0 &&
                    <div className='w-full h-full flex flex-col justify-center items-center'>
                        {/* <IconBase icon='product' size={60} color={Colors.gray[300]} /> */}
                        <img src='/images/app/not-found.jpg' className='w-40 h-40' />
                        <span className='text-gray-300'>{t("data_not_found")}</span>
                    </div>
                }
                {loading &&
                    <div className="min-w-[440px] w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-50
                                        flex justify-center items-center flex-col"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                        <Spin />
                        <span>Loading...</span>
                    </div>
                }
            </div>
        </div>
    )
});