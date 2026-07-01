import { observer } from "mobx-react";
import { useState } from "react";
import { Collapse } from "react-collapse";
import { useTranslation } from "react-i18next";
import { CheckBox } from "web-components";

export const BillVATUpgradePackage = observer(() => {
    const [t,] = useTranslation("login");
    const [isCheck, setIsCheck] = useState(false)

    return <div className=" w-full flex flex-col  bg-white rounded-sm border p-3 md:p-6">
        <span className="  font-medium pb-2 text-llg md:text-lxl"> {t("vat")}</span>
        <CheckBox label={t("export_vat")!} primary checked={isCheck} onChange={() => { setIsCheck(!isCheck) }} />
        <Collapse isOpened={isCheck}>
            <div className=" mt-5 w-full space-y-5 lg:space-y-6  lg:text-llg lg:mt-8">
                <div className="w-full border-b lg:pb-2.5"> Công ty cổ phần OWS Việt Nam </div>
                <div className=" w-full flex space-x-6">
                    <span className="w-1/2 border-b lg:pb-2.5"> 0106721234 </span>
                    <span className="w-1/2 border-b lg:pb-2.5 "> ows@gmail.com</span>
                </div>
                <div className=" w-full flex space-x-6">
                    <span className="w-1/2 border-b lg:pb-2.5"> Việt Nam </span>
                    <span className="w-1/2 border-b lg:pb-2.5 "> 100000</span>
                </div>
                <div className="w-full border-b lg:pb-2.5"> Số 38 đường Hoàng Mai, Tổ 33, phường Hoàng Văn Thụ, quận Hoàng Mai, thành phố Hà Nội </div>
                <div className="w-full border-b lg:pb-2.5"> Phường Hoàng Văn Thụ, quận Hoàng Mai, thành phố Hà Nội</div>
            </div>
        </Collapse>
    </div>
})