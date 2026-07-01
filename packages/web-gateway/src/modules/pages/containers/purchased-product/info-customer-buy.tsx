import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useBuyUpgradePackageContext } from "src/context/purchased/buy-upgrade-package-context";

export const InfoCustomerBuy = observer(() => {
    const [t,] = useTranslation('login');
    const { data } = useBuyUpgradePackageContext();

    return <div className=" w-full border rounded-sm p-3 flex flex-col md:p-3">
        <span className=" text-lxl font-medium"> {t("info_customer")}</span>
        <div className=" pt-5 md:pt-7 w-full flex flex-col space-y-5 lg:space-y-6 lg:text-llg">
            <span className="w-full border-b lg:pb-2.5"> Le Tuan Khai  </span>
            <div className=" w-full flex space-x-3 md:space-x-6">
                <span className="w-1/2 border-b lg:pb-2.5"> 0982559831 </span>
                <span className="w-1/2 border-b lg:pb-2.5"> khai@gmail.com </span>
            </div>
            <span className="w-full border-b mdd:pb-2.5"> Công ty cổ phần OWS Việt Nam </span>
            <div className=" w-full flex space-x-3 md:space-x-6">
                <span className="w-1/2 border-b lg:pb-2.5"> Việt Nam </span>
                <span className="w-1/2 border-b lg:pb-2.5 text-gray-500"> Postal code </span>
            </div>
            <span className="w-full border-b lg:pb-2.5"> Số 38 đường Hoàng Mai, Tổ 33, phường Hoàng Văn Thụ, quận Hoàng Mai, thành phố Hà Nội </span>
            <span className="w-full border-b lg:pb-2.5"> Phường Hoàng Văn Thụ, quận Hoàng Mai, thành phố Hà Nội </span>
        </div>
    </div>
})