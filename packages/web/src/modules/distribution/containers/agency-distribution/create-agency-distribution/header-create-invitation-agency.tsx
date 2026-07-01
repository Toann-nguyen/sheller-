import { AGENCY_DISTRIBUTION_TYPE, LEVEL_AGENCY_DISTRIBUTION_TYPE } from "core-model";
import { useCreateAgencyDistributionContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ItemSearchAgency } from "src/modules/distribution/components/agency-distribution/create-agency-distribution/item-agency-distribution/item-search-agency";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    step?: number;
}

export const HeaderCreateInvitationAgencyDistribution = observer(({
    step,
}: IProps) => {
    const [t] = useTranslation('distribution-agency');
    const {data} = useCreateAgencyDistributionContext();
    console.log(data)
    return (
        <div className="px-3 pt-3">
        <ItemSearchAgency item={data.agency} step={step} />
        <div className="flex items-center gap-1 mt-3">
            <span className="text-gray-900 font-medium">{t('invite_to_agency')}</span>
            <IconBase icon='infor-outline' size={16} color={Colors.gray[500]} />
        </div>
        <div className="flex items-center gap-3 mb-4">
            {[
                { value: LEVEL_AGENCY_DISTRIBUTION_TYPE.LEVEL_DISTRIBUTION_ONE, label: t('level_distributor_one') },
                { value: LEVEL_AGENCY_DISTRIBUTION_TYPE.LEVEL_MEMBER_COMPANY, label: t('level_member_company') },
                { value: LEVEL_AGENCY_DISTRIBUTION_TYPE.LEVEL_AGENCY_ONE, label: t('level_agency_one') },
                { value: LEVEL_AGENCY_DISTRIBUTION_TYPE.LEVEL_AGENCY_TWO, label: t('level_agency_two') },
                { value: LEVEL_AGENCY_DISTRIBUTION_TYPE.LEVEL_CTV, label: t('level_ctv') },
            ].map((item) => (
                <div key={item.value} className="flex items-center gap-1">
                    <input
                        type="radio"
                        name="agency-distribution"
                        value={item.value}
                        checked={data.level === item.value}
                        onChange={() => data.level = item.value}
                    />
                    <span>{item.label}</span>
                </div>
            ))}
        </div>

        <span className="text-gray-900 font-medium">{t('distribution_products')}</span>
    </div>
    )
});