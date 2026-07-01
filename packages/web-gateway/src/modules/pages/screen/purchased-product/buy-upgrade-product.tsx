import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { BuyUpgradePackageProvider, useBuyUpgradePackageContext } from "src/context/purchased/buy-upgrade-package-context";
import { BillVATUpgradePackage } from "../../containers/purchased-product/bill-VAT";
import { InforCheckoutUpgrade } from "../../containers/purchased-product/info-checkout-upgrade";
import { InfoCustomerBuy } from "../../containers/purchased-product/info-customer-buy";
import { MethodUpgradePaymentBuy } from "../../containers/purchased-product/method-upgrade-payment";

export const BuyUpgradeProductScreen = observer(() => {
    const { id, idPack } = useParams()

    return <BuyUpgradePackageProvider idProduct={id} idPack={idPack} >
        <BuyUpgradeProductContainer />
    </BuyUpgradePackageProvider>
})


const BuyUpgradeProductContainer = observer(() => {
    const [t,] = useTranslation("login");
    const navigate = useNavigate();
    const { data } = useBuyUpgradePackageContext()

    return <div className="w-full flex flex-col px-4 items-center">
        <div className=" flex flex-col w-full max-w-[1200px]">
            <div className=" self-start space-x-1 text-lxl  font-medium w-full">
                <button className="" onClick={() => navigate("/pages/setup")}>{t("purchased_product")} </button>
                <span>{">"} </span>
                <button onClick={() => { }}>{data.packaged && data.packaged.name}</button>
                <span>{">"} </span>
                <button>{t("vip")}</button>
            </div>
            <div className=" pt-3  max-md:space-y-5  w-full flex  bg-white rounded  flex-col  md:mt-6  md:space-x-6 md:flex-row  lg:p-6">
                <div className=" w-full space-y-6 ">
                    <MethodUpgradePaymentBuy />
                    <InfoCustomerBuy />
                    <BillVATUpgradePackage />
                </div>
                <InforCheckoutUpgrade />
            </div>
        </div>
    </div>
})