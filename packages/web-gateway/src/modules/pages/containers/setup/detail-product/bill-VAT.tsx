import { observer } from "mobx-react";
import { Collapse } from "react-collapse";
import { useTranslation } from "react-i18next";
import { useBuyPackageContext } from "src/context/pages-setup/buy-package-context";
import { CheckBox } from "web-components";

export const BillVAT = observer(() => {
    const [t,] = useTranslation("login");
    const [tS,] = useTranslation('setup');
    const { data } = useBuyPackageContext();

    return <div className=" w-full flex flex-col  bg-white rounded-sm border p-3 md:p-6">
        <span className="  font-medium pb-2 text-llg md:text-lxl"> {t("vat")}</span>
        <CheckBox label={t("export_vat")!} primary checked={data.has_vat_invoice}
            onChange={() => {
                data.has_vat_invoice = !data.has_vat_invoice;
            }} />
        <Collapse isOpened={data.has_vat_invoice!}>
            <div className=" mt-5 w-full space-y-5 lg:space-y-6  lg:text-llg lg:mt-8">
                <input type="text "
                    className=" w-full border-b lg:pb-2.5 focus:outline-none"
                    placeholder={tS("enter_company")!}
                    value={data.vat_company_name}
                    onChange={(e) => data.vat_company_name = e.target.value}
                />
                <div className=" w-full flex space-x-6">
                    <input type="text "
                        className=" w-full border-b lg:pb-2.5 focus:outline-none"
                        placeholder={tS("enter_phone")!}
                        value={data.vat_phone}
                        onChange={(e) => data.vat_phone = e.target.value}
                    />
                    <input type="text "
                        className=" w-full border-b lg:pb-2.5 focus:outline-none"
                        placeholder={tS("enter_email")!}
                        value={data.vat_email}
                        onChange={(e) => data.vat_email = e.target.value}
                    />
                </div>
                <div className=" w-full flex space-x-6">
                    <input type="text "
                        className=" w-1/2 border-b lg:pb-2.5 focus:outline-none"
                        placeholder={tS("enter_province")!}
                        value={data.vat_country}
                        onChange={(e) => data.vat_country = e.target.value}
                    />
                    <input type="text "
                        className=" w-1/2 border-b lg:pb-2.5 focus:outline-none"
                        placeholder={tS("postal_code")!}
                        value={data.vat_postal_code}
                        onChange={(e) => data.vat_postal_code = e.target.value}
                    />
                </div>
                <input type="text "
                    className=" w-full border-b lg:pb-2.5 focus:outline-none"
                    placeholder={tS("enter_company")!}
                    value={data.vat_address}
                    onChange={(e) => data.vat_address = e.target.value}
                />
                {/* <div className="w-full border-b lg:pb-2.5"> Phường Hoàng Văn Thụ, quận Hoàng Mai, thành phố Hà Nội</div> */}
            </div>
        </Collapse>
    </div>
})