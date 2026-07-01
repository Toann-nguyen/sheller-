import { useCreateGeographyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectNationVariant1 } from "web-container";
import { TableToAppendProvince } from "./table/table-append-province";

export const AddProvinceOption = observer(() => {
    const [t, i18n, ready] = useTranslation('geography');
    const { data } = useCreateGeographyContext()

    return (
        <div className="w-full">
            <div className="w-full flex flex-row space-x-2 py-2 border-b border-gray-100 px-3">
                <span className="text-md flex-none">{t("nation")}:</span>
                <div className="w-1/3">
                    <SelectNationVariant1
                        type='nation'
                        callbackAdress={(res) => {
                            data.nation = res
                        }}
                        value={data.nation}
                    />
                </div>
            </div>
            <div className="w-full flex flex-col space-y-3 px-3 py-2">
                <span className="text-md">{t("add_nation_instruction")}</span>
                <TableToAppendProvince />
            </div>
        </div>
    )
})