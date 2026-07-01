import { observer } from "mobx-react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { hideLoading, showLoading } from "src/base/base-temp/action-loading";
import { BuyPackageProvider, useBuyPackageContext } from "src/context/pages-setup/buy-package-context";
import { BillVAT } from "../../containers/setup/detail-product/bill-VAT";
import { InforCheckoutBuy } from "../../containers/setup/detail-product/info-checkout";
import { InfoCustomerBuy } from "../../containers/setup/detail-product/info-customer-buy";
import { MethodPaymentBuy } from "../../containers/setup/detail-product/method-payment";

export const BuyProductScreen = observer(() => {
    const { id, idPack } = useParams()

    return <BuyPackageProvider idProduct={idPack} idPack={id} >
        <BuyProductContainer />
    </BuyPackageProvider>
});



const BuyProductContainer = observer(() => {
    const { data } = useBuyPackageContext();

    useEffect(() => {
        showLoading();
        if (data.name) hideLoading();
    }, [data.name]);

    return <div className="w-full flex flex-col px-4 items-center">
        <div className=" flex flex-col w-full max-w-[1200px]">
            <div className=" pt-3  max-md:space-y-5  w-full flex  bg-white rounded  flex-col  md:mt-6  md:space-x-6 md:flex-row  lg:p-6">
                <div className=" w-full space-y-6 ">
                    <MethodPaymentBuy />
                    <InfoCustomerBuy />
                    <BillVAT />
                </div>
                <InforCheckoutBuy />
            </div>
        </div>
    </div>
})