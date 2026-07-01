
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { useAddInvidualContext } from "src/context/company/add-individual-context";
import { SelectCityDistrictWard } from "./select-adress-city-district-ward";

export const AddressAddIndividual = observer(() => {
    const [t, i18n, ready] = useTranslation('login');
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const { data } = useAddInvidualContext();

    return <div className=" px-6 w-full space-y-3">
        <div className="flex flex-col">
            <span className=" pb-2 font-medium">{t("address")}</span>
            <SelectCityDistrictWard
                placeholder={t("enter_address")!}
                onSelect={(province, district, ward) => {
                    data.address!.district = district
                    data.address!.province = province
                    data.address!.ward = ward;
                    forceUpdate();
                }}
                provinceProps={data.address?.province}
                districtProps={data.address?.district}
                wardProps={data.address?.ward}
                displayValue={data.address?.province ? `${data.address?.province?.name} - ${data.address?.district?.name} - ${data.address?.ward?.name}` : undefined}
            />
        </div>
        {data.error_address && <span className=' text-red-400 text-lxs'>{t("err_address")}</span>}
        <div className="flex flex-col">
            <span className=" pb-2 font-medium">{t("address_detail")}:</span>
            <input
                placeholder={t("enter_address_detail") || ""}
                value={data.address?.address}
                onChange={(e) => data!.address!.address = e.target.value}
                className={`w-full  border-b caret-green-300 focus:border-green-300 p-2 focus:outline-none  `}
            />
        </div>
    </div>
});
