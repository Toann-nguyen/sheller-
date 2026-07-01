import { CoreAdministrativeUnitUseCase, DistrictAdministrativeUnitProvider, useGeographyCodeOcnvertionContext } from "core-modules";
import { AdministrativeUnitExtension } from "core-server";
import { observer } from "mobx-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { SelectNationVariant1 } from "web-container";
import { DistrictGsoList } from "./district-gso-list";
import { ShippingParterSelectToConvert } from "./shipping-partner-code-covert";

export const AddDistrictConversionCode = observer(() => {
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
    const { data } = useGeographyCodeOcnvertionContext()

    useMemo(async () => {
        let useCase = new CoreAdministrativeUnitUseCase()
        let resApi = await useCase.fetchDistrict()
        if (resApi.list && resApi.list.length > 0) {
            let dataFromExcell: Map<string | number | undefined, AdministrativeUnitExtension> = new Map()
            resApi.list.forEach((obj: AdministrativeUnitExtension) => {
                dataFromExcell.set(obj.gso_id, obj);
            });
            data.dataCoreAdministrative = dataFromExcell
        }
    }, [])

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
            <div className="flex flex-row">
                <DistrictAdministrativeUnitProvider >
                    <DistrictGsoList />
                </DistrictAdministrativeUnitProvider>
                <ShippingParterSelectToConvert />
            </div>
        </div>
    )
})