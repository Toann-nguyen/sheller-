
import { observer } from "mobx-react"
import { DetailProductContextProvider } from "src/context/detail-product-context"
import { InfoProductStore } from "../container/detail-product/info-product"
import { ListVendorDetailProdStore } from "../container/detail-product/list-vendor"
import { QuestionDetailProd } from "../container/detail-product/question-detail-product"
import { SimilarProductStore } from "../container/detail-product/similar-product"
import { TabsDescriptionProduct } from "../container/detail-product/tab-description"

export const DetailProductScreen = () => {
    return <DetailProductContextProvider>
        <DetailProductContent />
    </DetailProductContextProvider>

}

export const DetailProductContent = observer(() => {
    return <div className="w-full h-full p-0 overflow-y-auto flex flex-col items-center bg-gray-50">
        <div className=" my-24 w-full max-w-[1200px] flex flex-col max-xl:px-4">
            <InfoProductStore />
            <ListVendorDetailProdStore />
            <TabsDescriptionProduct />
            <QuestionDetailProd />
            <SimilarProductStore />
        </div>
    </div>
})