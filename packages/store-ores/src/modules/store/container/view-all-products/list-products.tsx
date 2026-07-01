import { Pagination } from "antd";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { BaseItemProduct } from "src/base/base-card-product";
import { dataProduct } from "../../data-product";
import './style.css';
export const ViewAllListProductStore = () => {
    const [t,] = useTranslation("store")
    const navigate = useNavigate();

    return <div className=" w-full  flex  items-center justify-center px-4">
        <div className="flex flex-col w-full max-w-[1200px] items-center">
            {
                dataProduct.map((item, index) => (
                    <div key={index} className="w-full pt-10">
                        <div className=" w-full grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-x-4 md:gap-y-[18px] ">
                            {item.products.slice(0, 10).map((p, i) => (
                                <BaseItemProduct i={i} p={p} />))}
                        </div>
                    </div>
                ))
            }
            <Pagination className="py-[60px] custom-pagination" defaultCurrent={1} total={50} />
        </div>
    </div>
}