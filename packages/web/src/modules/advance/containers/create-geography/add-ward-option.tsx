import { useCreateGeographyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectAdress, SelectNationVariant1 } from "web-container";
import { AdministrativeUnit } from "../../../../../../core/src/models/geography-model";
import { TableToAppendWard } from "./table/table-append-ward";

export const AddWardOption = observer(() => {
    const [t, i18n, ready] = useTranslation('geography');
    const { data } = useCreateGeographyContext()

    const onSelectDistrict = (res) => {
        data.district_selected = { ...new AdministrativeUnit(), ...data.province_selected }
        data.district_selected.district_gso_id = res.gso_id;
        data.district_selected.district_name = res.name;
    }

    return (
        <div className="w-full">
            <div className="w-2/3 flex flex-col py-2 space-y-2  px-3 border-b border-gray-100">
                <div className="flex flex-row space-x-2 ">
                    <span className="text-md flex-none w-[120px] text-right">{t("nation")}:</span>
                    <div className="w-full">
                        <SelectNationVariant1
                            type='nation'
                            callbackAdress={(res) => {
                                data.nation = res
                            }}
                            value={data.nation}
                        />
                    </div>
                </div>
                <div className="flex flex-row w-full space-x-2">
                    <span className="text-md flex-none w-[120px] text-right">{t("province")}:</span>
                    <div className="w-full">
                        <SelectAdress
                            type='city'
                            callbackAdress={(res) => {
                                data.province_selected.province_gso_id = res.gso_id;
                                data.province_selected.province_name = res.name;
                            }}
                            value={data.province_selected.province_gso_id}
                        />
                    </div>
                </div>
                <div className="flex flex-row w-full space-x-2">
                    <span className="text-md flex-none w-[120px] text-right">{t("district")}:</span>
                    <div className="w-full">
                        <SelectAdress
                            type='district'
                            disable={!data.province_selected.province_gso_id}
                            provinceId={data.province_selected.province_gso_id}
                            value={data.district_selected.district_gso_id}
                            callbackAdress={(res) => {
                                onSelectDistrict(res)
                            }}
                        />
                    </div>
                </div>
            </div>
            <div className="w-full flex flex-col space-y-3 px-3 py-2">
                <span className="text-md">{t("add_province_instruction")}</span>
                <TableToAppendWard />
            </div>
        </div>
    )
})