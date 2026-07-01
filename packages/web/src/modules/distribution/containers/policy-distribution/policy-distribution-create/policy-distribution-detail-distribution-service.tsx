import { CURRENCY_MONEY } from 'core-assets';
import { currencyFormat } from 'core-common';
import {
    DEBT_DISTRIBUTION_SERVICE,
    DEPLOY_INSTALLATION,
    RANKING_CYCLE,
    SHIPPING_POLICY,
    SUPPORT_CUSTOMER
} from 'core-model';
import { PolicyDistributionCreateContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { Collapse } from 'react-collapse';
import { useTranslation } from 'react-i18next';
import { RadioGroup2 } from 'web-components';
import { PolicyDistributionInputCheckbox } from '../../../components/policy-distribution/policy-distribution-create/policy-distribution-checkbox';
import { PolicyDistributionLabelRadioDistributionService } from '../../../components/policy-distribution/policy-distribution-create/policy-distribution-label-radio-debt-distribution-service';
import { PolicyDistributionRadio } from '../../../components/policy-distribution/policy-distribution-create/policy-distribution-radio';

interface IProps {
    show: boolean;
}

export const DetailDistributionService = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('distribution-policy');
    const { data, setData } = useContext(PolicyDistributionCreateContext);

    const listItemsRankingCycle = [
        { label: t('monthly'), value: RANKING_CYCLE.MONTHLY },
        { label: t('quarterly'), value: RANKING_CYCLE.QUARTERLY },
        { label: t('yearly'), value: RANKING_CYCLE.YEARLY }
    ];

    const listItemsDebt = [
        { label: t('pay_full_immediately_when_ordering'), value: DEBT_DISTRIBUTION_SERVICE.PAY_FULL },
        { label: t('overhead_debt'), value: DEBT_DISTRIBUTION_SERVICE.OUTSTANDING_DEBT },
        {
            label: <PolicyDistributionLabelRadioDistributionService />,
            value: DEBT_DISTRIBUTION_SERVICE.PAY_WHEN_ORDERING
        },
        { label: t('other'), value: DEBT_DISTRIBUTION_SERVICE.OTHER }
    ];

    const listItemsShippingPolicy = [
        {
            label: t('free_shipping_to_dealer_or_distributor_warehouse'),
            value: SHIPPING_POLICY.FREE_SHIPPING_TO_DEALER
        },
        {
            label: t('shipping_fees_are_charged_according_to_actual_costs'),
            value: SHIPPING_POLICY.SHIPPING_FEES_ARE_CHARGED
        },
        {
            label: t('free_shipping_to_end_customers'),
            value: SHIPPING_POLICY.FREE_SHIPPING_TO_END_CUSTOMERS
        }
    ];

    const listItemsDeployInstallation = [
        {
            label: t('agents_or_distributors_handle_it_themselves'),
            value: DEPLOY_INSTALLATION.AGENTS_HANDLE_IT_THEMSELVES
        },
        {
            label: t('installation_and_deployment_support'),
            value: DEPLOY_INSTALLATION.INSTALLATION_AND_DEPLOYMENT_SUPPORT
        }
    ];

    const listItemsSupportCustomer = [
        {
            label: t('agents_or_distributors_provide_direct_support'),
            value: SUPPORT_CUSTOMER.AGENTS_PROVIDE_DIRECT_SUPPORT
        },
        { label: t('direct_support_from_the_supplier'), value: SUPPORT_CUSTOMER.DIRECT_SUPPORT_FROM_THE_SUPPLIER },
        { label: t('not_determined'), value: SUPPORT_CUSTOMER.NOT_DETERMINED }
    ];
    return (
        <Collapse isOpened={props.show}>
            <div className='w-full flex flex-col mt-3'>
                <span className='text-lg font-medium text-gray-900'>{t('distribution_policy')}</span>
                <div className='w-full flex flex-row space-x-2 items-center mt-[6px]'>
                    <span className='w-[165px] flex items-center justify-end text-gray-700'>{t('price')}:</span>
                    <div className='flex flex-row w-[557px] space-x-3'>
                        <span className='text-gray-700 flex items-center'>
                            {t('according_to_the_price_of_the_distributor_agent_class')}
                        </span>
                    </div>
                </div>

                <div className={`w-full flex flex-row items-center`}>
                    <span className='w-[165px] text-gray-900 flex items-center justify-end'>{t('ranking_cycle')}:</span>
                    <RadioGroup2
                        data={listItemsRankingCycle}
                        size='medium'
                        value={data.distributionService.rankingCycle}
                        onChange={(value) => {
                            data.distributionService.rankingCycle = value;
                        }}
                        primary={true}
                    />
                </div>

                <div className='w-full flex flex-row space-x-2 items-center'>
                    <span className='w-[165px] text-end text-gray-900'>{t('minimum_revenue_for_the_period')}:</span>
                    <div className='flex flex-row w-[557px] space-x-3'>
                        <input
                            type='text'
                            placeholder='0'
                            className='text-end border-b outline-none text-gray-900'
                            value={data.distributionService.minimumRevenueForThePeriod}
                            onChange={(e) => {
                                data.distributionService.minimumRevenueForThePeriod = currencyFormat(e.target.value);
                            }}
                            min={0}
                        />
                        <span className='text-gray-900'>{CURRENCY_MONEY.VND}</span>
                    </div>
                </div>

                <div className={`w-full flex flex-row items-start`}>
                    <span className='w-[165px] h-7 text-gray-900 flex items-center justify-end'>{t('debt')}:</span>
                    <RadioGroup2
                        vertical={true}
                        data={listItemsDebt}
                        size='medium'
                        value={data.distributionService.debt.type}
                        onChange={(value) => {
                            data.distributionService.debt.type = value;
                        }}
                        primary={true}
                    />
                </div>

                <PolicyDistributionInputCheckbox
                    label={t('shipping_policy')}
                    name='shipping_policy_distribution'
                    listItems={listItemsShippingPolicy}
                    onChange={(checked, value) => {
                        data.setDistributionServiceShippingPolicy(value);
                        // console.log(data.distributionService.shippingPolicy);
                    }}
                    value={data.distributionService.shippingPolicy}
                />

                <PolicyDistributionRadio
                    size='xs'
                    label={t('deploy_installation')}
                    name='deploy_installation_distribution'
                    listItems={listItemsDeployInstallation}
                    onChange={(value) => {
                        data.distributionService.deployInstallation = value;
                    }}
                    value={data.distributionService.deployInstallation}
                />

                <PolicyDistributionRadio
                    size='xs'
                    label={t('customer_support')}
                    name='customer_support_distribution'
                    listItems={listItemsSupportCustomer}
                    onChange={(value) => {
                        data.distributionService.supportCustomer = value;
                    }}
                    value={data.distributionService.supportCustomer}
                />
            </div>
        </Collapse>
    );
});
