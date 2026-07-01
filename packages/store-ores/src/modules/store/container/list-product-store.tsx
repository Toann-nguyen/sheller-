import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import { BaseItemProduct } from "src/base/base-card-product"
import { useStoreHomeContext } from "src/context/store-home-conext"

export const ListProductStore = observer(() => {
    const [t,] = useTranslation("store")
    const navigate = useNavigate();
    const { data } = useStoreHomeContext()

    return <div className="max-xl:px-4 py-10 w-full max-w-[1200px] flex ">
        <div className="flex flex-col w-full">
            {
                data.list_product.map((item, index) => (
                    <div key={index} className="w-full pt-10">
                        <div className=" pb-5 w-full flex justify-between">
                            <span className=" md:text-xl text-md font-medium ">{item.category}</span>
                            <button onClick={() => { navigate("/list_products"); window.scrollTo(0, 0) }}
                                className=" text-md text-blue-500 hover:underline underline-offset-2">{t("see_all")}</button>
                        </div>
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