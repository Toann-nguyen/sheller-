import {
    COLLECT_MONEY_FROM_CUSTOMERS,
    COMMISSION_CYCLE,
    COMMISSION_DEADLINE_BROKERAGE_SERVICE,
    DEPLOY_INSTALLATION,
    PRICING_FOR_END_CUSTOMERS,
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
import { PolicyDistributionLabelRadioCommissionPaymentDeadline } from '../../../components/policy-distribution/policy-distribution-create/policy-distribution-label-radio-commission-payment-deadline';
import { PolicyDistributionRadio } from '../../../components/policy-distribution/policy-distribution-create/policy-distribution-radio';

interface IProps {
    show: boolean;
}

export const DetailBrokerageService = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('distribution-policy');
    const { data, setData } = useContext(PolicyDistributionCreateContext);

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

    const listPriceForEndCustomers = [
        {
            label: t('price_listed_throughout_the_system'),
            value: PRICING_FOR_END_CUSTOMERS.FIXED_PRICE
        },
        {
            label: t('proactively_set_prices_for_end_customers'),
            value: PRICING_FOR_END_CUSTOMERS.COMMISSION_BASED
        }
    ];

    const listCommissionDeadline = [
        {
            label: <PolicyDistributionLabelRadioCommissionPaymentDeadline />,
            value: COMMISSION_DEADLINE_BROKERAGE_SERVICE.DAYS
        },
        { label: t('monthly'), value: COMMISSION_DEADLINE_BROKERAGE_SERVICE.MONTHLY },
        { label: t('quarterly'), value: COMMISSION_DEADLINE_BROKERAGE_SERVICE.QUARTERLY },
        { label: t('yearly'), value: COMMISSION_DEADLINE_BROKERAGE_SERVICE.YEARLY }
    ];

    const listCommissionCycle = [
        { label: t('monthly'), value: COMMISSION_CYCLE.MONTHLY },
        { label: t('quarterly'), value: COMMISSION_CYCLE.QUARTERLY },
        { label: t('yearly'), value: COMMISSION_CYCLE.YEARLY }
    ];

    const listCollectMoneyFromCustomers = [
        { label: t('allowed'), value: COLLECT_MONEY_FROM_CUSTOMERS.AGENTS_COLLECT_MONEY },
        { label: t('not_allowed'), value: COLLECT_MONEY_FROM_CUSTOMERS.SUPPLIER_COLLECT_MONEY }
    ];
    return (
        <Collapse isOpened={props.show}>
            <div className='w-full flex flex-col mt-4'>
                <span className='text-lg font-medium text-gray-900'>{t('brokerage_policy')}</span>

                <div className={`w-full flex flex-row items-start mt-[10px]`}>
                    <span className='w-[165px] text-gray-900 h-7 flex items-center justify-end'>
                        {t('pricing_for_end_customers')}:
                    </span>
                    <RadioGroup2
                        data={listPriceForEndCustomers}
                        size='xs'
                        value={data.brokerageServices.pricingForEndCustomers}
                        onChange={(value) => {
                            data.brokerageServices.pricingForEndCustomers = value;
                        }}
                        primary={true}
                    />
                </div>

                <div className='w-full flex flex-row space-x-2 items-center'>
                    <span className='w-[165px] flex items-center h-7 justify-end text-gray-900'>
                        {t('commission_level')}:
                    </span>
                    <div className='flex items-center h-7 min-w-[557px] w-3/5 space-x-3'>
                        <span className='text-gray-900'>
                            {t('according_to_the_commission_table_of_the_distributor_or_agent')}
                        </span>
                    </div>
                </div>

                <div className={`w-full flex flex-row items-center`}>
                    <span className='w-[165px] text-gray-900 flex items-center justify-end'>
                        {t('commission_calculation_cycle')}:
                    </span>
                    <RadioGroup2
                        data={listCommissionCycle}
                        size='xs'
                        value={data.brokerageServices.commissionCycle}
                        onChange={(value) => {
                            data.brokerageServices.commissionCycle = value;
                        }}
                        primary={true}
                    />
                </div>

                <div className={`w-full flex flex-row items-center`}>
                    <span className='w-[165px] text-gray-900 flex items-center justify-end'>
                        {t('commission_payment_deadline')}:
                    </span>
                    <RadioGroup2
                        data={listCommissionDeadline}
                        size='medium'
                        value={data.brokerageServices.commissionDeadline.type}
                        onChange={(value) => {
                            data.brokerageServices.commissionDeadline.type = value;
                        }}
                        primary={true}
                    />
                </div>

                <div className={`w-full flex flex-row items-center`}>
                    <span className='w-[165px] text-gray-900 flex items-center justify-end'>
                        {t('collect_money_from_customers')}:
                    </span>
                    <RadioGroup2
                        data={listCollectMoneyFromCustomers}
                        size='medium'
                        value={data.brokerageServices.collectMoneyFromCustomers}
                        onChange={(value) => {
                            data.brokerageServices.collectMoneyFromCustomers = value;
                        }}
                        primary={true}
                    />
                </div>

                <PolicyDistributionInputCheckbox
                    label={t('shipping_policy')}
                    name='shipping_policy_brokerage'
                    listItems={listItemsShippingPolicy}
                    onChange={(checked, value) => {
                        data.setBrokerageServiceShippingPolicy(value);
                        // console.log(data.distributionService.shippingPolicy);
                    }}
                    value={data.brokerageServices.shippingPolicy}
                />

                <PolicyDistributionRadio
                    size='xs'
                    label={t('deploy_installation')}
                    name='deploy_installation_brokerage'
                    listItems={listItemsDeployInstallation}
                    onChange={(value) => {
                        data.brokerageServices.deployInstallation = value;
                    }}
                    value={data.brokerageServices.deployInstallation}
                />

                <PolicyDistributionRadio
                    size='xs'
                    label={t('customer_support')}
                    name='customer_support_brokerage'
                    listItems={listItemsSupportCustomer}
                    onChange={(value) => {
                        data.brokerageServices.supportCustomer = value;
                    }}
                    value={data.brokerageServices.supportCustomer}
                />
            </div>
        </Collapse>
    );
});
