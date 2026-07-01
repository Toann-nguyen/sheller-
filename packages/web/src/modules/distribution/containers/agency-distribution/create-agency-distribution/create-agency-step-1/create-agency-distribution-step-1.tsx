import { useCreateAgencyDistributionContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "src/based/components/common";
import { ItemSearchAgency } from "src/modules/distribution/components/agency-distribution/create-agency-distribution/item-agency-distribution/item-search-agency";
import { SelectCompanyContainer } from "./select-company-container";
import { useState } from "react";

interface IProps {
    step: number;
    setStep: (step: number) => void;
}

export const ContentAgencyDistributionContainer = observer(({ step, setStep }: IProps) => {
    const [t] = useTranslation('distribution-agency');
    const { data, convertAgency, onValidate } = useCreateAgencyDistributionContext();

    const onSelectCompany = (item) => {
        data.agency.name = item.name;
        data.agency.tax_code = item.tax_code;
        data.agency.ores_id = item.ores_id;
        data.agency.address = item.address;
        data.agency.phone_number = item.phone_number;
        data.agency.email = item.email;
        data.agency.representative = item.representative;
    };

    return (
        <div className="p-3 flex-1">
            <div className="flex items-start mt-2 ml-2">
                <div className="flex items-start w-1/2 mt-2">
                    <span className="mr-2">{t('ores_id')}</span>
                    <div className="flex flex-col mr-5 flex-1">
                        <div className="focus:outline-none border-gray-200 rounded-sm">
                            <SelectCompanyContainer
                                onChangeKeyword={(value) => {
                                    data.agency.tax_code = value;
                                    data.agency.ores_id = value;
                                }}
                                name={data.agency.tax_code || data.agency.ores_id}
                                onSelect={onSelectCompany}
                                placeholder={t("placeholder_ores_id")!}
                            />
                        </div>
                        {data?.err_agency_id && <span className="text-red-300 text-lxs">{t(data?.err_agency_id)}</span>}
                    </div>
                </div>
                <ButtonBase
                    label={t('search') || ''}
                    size='xs'
                    onClick={() => {

                        onValidate();
                    }} 
                    template='ActionBlue'
                    className="rounded-sm"
                    iconLeft='search-outline'
                />
            </div>

            <div className="mt-5">
                {data.agency.name && <ItemSearchAgency item={data.agency} />}
            </div>
        </div>
    );
});
