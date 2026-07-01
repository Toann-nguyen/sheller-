import { StatusSortAgencyDistribution } from "core-assets";
import { AGENCY_DISTRIBUTION_TYPE, AgencyDistributionListModel } from "core-model";
import { AgencyDistributionFilterType, ListAgencyDistributionContext, ListAgencyDistributionContextProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemInvitationAgencyDistribution } from "../../components/agency-distribution/list-agency-distribution/item-invitation-agency-distribution";
import { ItemProcessAgencyDistribution } from "../../components/agency-distribution/list-agency-distribution/item-process-agency-distribution";
import { AgencyDistributionFilterDefault } from "./filter/agency-distribution-filter-default";
import { ItemCurrentAgencyDistribution } from "../../components/agency-distribution/list-agency-distribution/item-current-agency-distribution";

interface IProps {
    type?: AGENCY_DISTRIBUTION_TYPE
}

export const ListAgencyDistribution = observer((props: IProps) => {

    const [t, i18n, ready] = useTranslation('distribution-agency');


    const dataSort = props.type == AGENCY_DISTRIBUTION_TYPE.PROCESSING || props.type == AGENCY_DISTRIBUTION_TYPE.CANCELED ? ([
        {
            key: '-' + StatusSortAgencyDistribution.created_at,
            label: t('lastime_new_to_old') || ''
        },
        {
            key: '+' + StatusSortAgencyDistribution.created_at,
            label: t('lastime_old_to_new') || ''
        }
    ]) : ([
        {
            key: '-' + StatusSortAgencyDistribution.created_at,
            label: t('invitation_date_new_to_old') || ''
        },
        {
            key: '+' + StatusSortAgencyDistribution.created_at,
            label: t('invitation_date_old_to_new') || ''
        }
    ])

    const renderItemComponent = (item: AgencyDistributionListModel) => {
        switch (props.type) {
            case AGENCY_DISTRIBUTION_TYPE.PROCESSING:
                return <ItemProcessAgencyDistribution item={item} type={props.type} />;
            case AGENCY_DISTRIBUTION_TYPE.INVITATION:
                return <ItemInvitationAgencyDistribution item={item} type={props.type} />;
            case AGENCY_DISTRIBUTION_TYPE.CURRENT:
                return <ItemCurrentAgencyDistribution item={item} type={props.type} />;
            case AGENCY_DISTRIBUTION_TYPE.CANCELED:
                return <ItemProcessAgencyDistribution item={item} type={props.type} />;
            default:
                return <ItemProcessAgencyDistribution item={item} type={props.type}  />;
        }
    };

    return (
    <ListAgencyDistributionContextProvider type={props.type}>
        <BaseList2<AgencyDistributionListModel, AgencyDistributionFilterType>
            filterDefault={<AgencyDistributionFilterDefault />}
            renderItem={(item) => renderItemComponent(item)}
            context={ListAgencyDistributionContext}
            label={t('agency_distribution').toLocaleLowerCase()}
            dataSort={dataSort}
        />
    </ListAgencyDistributionContextProvider>
)
})