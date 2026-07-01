import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { BaseItemProduct } from "src/base/base-card-product";
import { dataProduct } from "../../data-product";

export const SimilarProductStore = observer(() => {
    const [t,] = useTranslation("store")
    const navigate = useNavigate();
    const onSeeAll = () => {
        navigate("/list_products");
        window.scrollTo(0, 0)
    }
    return <div className=" py-10 w-full max-w-[1200px] flex flex-col ">
        <div className=" w-full flex justify-between">
            <span className="text-xl font-medium ">{t("us_product")}</span>
            <button
                onClick={onSeeAll}
                className=" text-blue-500 hover:underline underline-offset-2">{t("see_all")}</button>
        </div>
        <div className="flex flex-col w-full  ">
            {
                dataProduct.map((item, index) => (
                    <div key={index} className="w-full pt-5">
                        <div className=" w-full grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-x-4 md:gap-y-[18px] ">
                            {item.products.slice(0, 10).map((p, i) => (
                                <BaseItemProduct i={i} p={p} />))}
                        </div>
                    </div>
                ))
            }
        </div>
    </div>
})