import { PolicyDistributionModel } from 'core-model';
import {
    PolicyDistributionContext,
    PolicyDistributionContextType,
    PolicyDistributionProvider,
    StatusSortPolicyDistribution
} from 'core-modules';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemPolicyDistribution } from '../components/policy-distribution/list-policy-distribution/item-policy-distribution';
import { PolicyDistributionCreateContainer } from '../containers/policy-distribution/policy-distribution-create/policy-distribution-create-container';
import { PolicyDistributionFilterContainer } from '../containers/policy-distribution/policy-distribution-filter/policy-distribution-filter-container';
import { PolicyDistributionFilterDefaultContainer } from '../containers/policy-distribution/policy-distribution-filter/policy-distribution-filter-default-container';
import { PolicyDistributionHeaderContainer } from '../containers/policy-distribution/policy-distribution-header-container';
export const PolicyDistributionScreen = () => {
    const [t, i18n, ready] = useTranslation('distribution-policy');
    const dataSort = [
        {
            key: '-' + StatusSortPolicyDistribution.created_at,
            label: t('new_to_old')
        },
        {
            key: '+' + StatusSortPolicyDistribution.created_at,
            label: t('old_to_new')
        }
    ];
    return (
        <PolicyDistributionProvider>
            <BaseList2<PolicyDistributionModel, PolicyDistributionContextType>
                header={<PolicyDistributionHeaderContainer context={PolicyDistributionContext} />}
                create={<PolicyDistributionCreateContainer context={PolicyDistributionContext} />}
                renderItem={(item, index) => (
                    <ItemPolicyDistribution item={item} key={index} context={PolicyDistributionContext} />
                )}
                filterDefault={<PolicyDistributionFilterDefaultContainer context={PolicyDistributionContext} />}
                filter={<PolicyDistributionFilterContainer context={PolicyDistributionContext} />}
                dataSort={dataSort}
                context={PolicyDistributionContext}
            />
        </PolicyDistributionProvider>
    );
};
