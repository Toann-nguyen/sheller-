import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useBuyPackageContext } from "src/context/pages-setup/buy-package-context";
import { useStores } from "web-gateway-store";

export const InfoCustomerBuy = observer(() => {
    const [t,] = useTranslation('setup');
    const { data } = useBuyPackageContext()
    const { sessionStore } = useStores();

    return <div className=" w-full border rounded-sm p-3 flex flex-col md:p-3">
        <span className=" text-lxl font-medium"> {t("info_customer")}</span>
        <div className=" pt-5 md:pt-7 w-full flex flex-col space-y-5 lg:space-y-6 lg:text-llg ">
            <input type="text "
                className=" w-full border-b lg:pb-2.5 focus:outline-none"
                placeholder={t("enter_name")!}
                value={data.buyer_name}
                onChange={(e) => data.buyer_name = e.target.value}
            />
            <div className=" w-full flex space-x-3 md:space-x-6">
                <input type="text "
                    className=" w-full border-b lg:pb-2.5 focus:outline-none"
                    placeholder={t("enter_phone")!}
                    value={data.buyer_phone}
                    onChange={(e) => data.buyer_phone = e.target.value}
                />
                <input type="text "
                    className=" w-full border-b lg:pb-2.5 focus:outline-none"
                    placeholder={t("enter_email")!}
                    value={data.buyer_email}
                    onChange={(e) => data.buyer_email = e.target.value}
                />
            </div>
            <input type="text "
                className=" w-full border-b lg:pb-2.5 focus:outline-none"
                placeholder={t("enter_company")!}
                value={data.buyer_company_name}
                onChange={(e) => data.buyer_company_name = e.target.value}
            />
            <div className=" w-full flex space-x-3 md:space-x-6">
                <input type="text "
                    className=" w-full border-b lg:pb-2.5 focus:outline-none"
                    value={data.buyer_country}
                    onChange={(e) => data.buyer_country = e.target.value}
                    placeholder={t("enter_province")!} />
                <input type="text "
                    className=" w-full border-b lg:pb-2.5 focus:outline-none"
                    value={data.buyer_postal_code}
                    onChange={(e) => data.buyer_postal_code = e.target.value}
                    placeholder={t("postal_code")!} />
            </div>
            <input type="text "
                className=" w-full border-b lg:pb-2.5 focus:outline-none"
                placeholder={t("enter_company")!}
                value={data.buyer_address}
                onChange={(e) => data.buyer_address = e.target.value}
            />
            {/* <span className="w-full border-b lg:pb-2.5"> Phường Hoàng Văn Thụ, quận Hoàng Mai, thành phố Hà Nội </span> */}
        </div>
    </div>
})