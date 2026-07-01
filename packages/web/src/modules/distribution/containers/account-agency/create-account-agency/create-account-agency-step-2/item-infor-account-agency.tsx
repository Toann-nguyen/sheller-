import { CreateAccountAgencyModel, TYPE_ACCOUNT_AGENCY, TYPE_LEVEL_AGENCY } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";


interface IProps {
    item?: CreateAccountAgencyModel;
}

export const ItemInforAccountAgency = observer(({
    item
}: IProps) => {

    const [t] = useTranslation('distribution-account-agency');
    const renderLevelAgent = (level: number) => {
        switch (level) {
            case TYPE_LEVEL_AGENCY.CTV_BROKERAGE:
                return t('level_ctv_brokerage');
            case TYPE_LEVEL_AGENCY.CTV_RETAIL:
                return t('level_ctv_retail');
            case TYPE_LEVEL_AGENCY.BROKER_AGENT:
                return t('level_broker_agent');
            case TYPE_LEVEL_AGENCY.DISTRIBUTION_AGENT:
                return t('level_distribution_agent');
            case TYPE_LEVEL_AGENCY.BROKER_AND_DISTRIBUTION:
                return t('level_broker_and_distribution');
            case TYPE_LEVEL_AGENCY.DISTRIBUTOR:
                return t('level_distributor');
            case TYPE_LEVEL_AGENCY.AGENCY_ONE:
                return t('level_agency_one');
            default:
                return '';
        }
    }

    const renderTypeAccountAgent = (type: number) => {
        switch (type) {
            case TYPE_ACCOUNT_AGENCY.INDIVIDUAL:
                return t('individual');
            case TYPE_ACCOUNT_AGENCY.ORGANIZATION:
                return t('organization');
            default:
                return '';
        }
    }

    return (
        <div className="flex border-b w-full gap-5 p-3">
            <div className="flex justify-between items-center flex-1">
                <div className="flex flex-col">
                    <span className="text-gray-700 text-llg font-medium">{item?.contact?.fullname || item?.customer?.fullname} - {renderTypeAccountAgent(item?.agent_subject_type ?? 0)}</span>
                    <div className="flex gap-1 items-center mt-[6px]">
                        <IconBase icon='call-outline' size={16} />
                        <span>{item?.contact?.phone_number || item?.customer?.phone_number}</span>
                    </div>
                    <div className="flex gap-1 mt-1">
                        <IconBase icon='location-outline' size={16} />
                        <span>{item?.contact?.default_address?.address || item?.customer?.default_address?.address}</span>
                    </div>
                </div>

                <div className="h-6 px-3 rounded-3xl bg-blue-50">
                    <span className="text-blue-600">{renderLevelAgent(item?.level_agency ?? 0)}</span>
                </div>
            </div>

            <div className="bg-orange-100 w-[297px] rounded-sm flex items-center justify-center">
                <span className="text-gray-900 font-medium text-2xl">{t('id')} {item?.id}</span>
            </div>

        </div>
    )
})