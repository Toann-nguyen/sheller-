import { CoreAdministrativeUnitUseCase, ProvinceAdministrativeUnitProvider, useGeographyCodeOcnvertionContext } from "core-modules";
import { AdministrativeUnitExtension } from "core-server";
import { observer } from "mobx-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { SelectNationVariant1 } from "web-container";
import { ProvinceGsoList } from "./province-gso-list";
import { ShippingParterSelectToConvert } from "./shipping-partner-code-covert";

export const AddProvinceConversionCode = observer(() => {
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
    const { data, isCreate } = useGeographyCodeOcnvertionContext()

    useMemo(async () => {
        let useCase = new CoreAdministrativeUnitUseCase()
        let resApi = await useCase.fetchProvince()
        if (resApi.list && resApi.list.length > 0) {
            let dataFromExcell: Map<string | number | undefined, AdministrativeUnitExtension> = new Map()
            resApi.list.forEach((obj: AdministrativeUnitExtension) => {
                dataFromExcell.set(obj.gso_id, obj);
            });
            data.dataCoreAdministrative = dataFromExcell
        }
    }, [isCreate])

    // console.log(data.dataCoreAdministrative, "data")

    return (
        <div className="flex flex-col">
            <div className="flex flex-row border-b border-gray-100 px-3 h-[42px] items-center space-x-2">
                <span className="text-md flex-none">{t("nation")}:</span>
                <div className="w-2/3">
                    <SelectNationVariant1
                        type='nation'
                        callbackAdress={(res) => {
                            data.nationSelect = res
                        }}
                        value={data.nationSelect}
                    />
                </div>
            </div>
            <div className="h-[42px] flex items-center px-3 border-b border-gray-100">
                <span>{t("instriontion_to_convert")}</span>
            </div>
            {isCreate && <div className="flex flex-row">
                <ProvinceAdministrativeUnitProvider >
                    <ProvinceGsoList />
                </ProvinceAdministrativeUnitProvider>
                <ShippingParterSelectToConvert />
            </div>}
        </div>
    )
})