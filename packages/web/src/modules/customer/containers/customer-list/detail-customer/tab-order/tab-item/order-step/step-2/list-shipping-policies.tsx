import classNames from 'classnames';
import { currencyFormat } from 'core-common';
import { useCustomerCretateOrderProductContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { dataMesurement } from "web-common";
import { CheckMark } from 'web-components';

export const ListShippingPolicies = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data, shipping_policies } = useCustomerCretateOrderProductContext();
    const navigate = useNavigate();

    const returnMesurement = (id?: number) => {
        let name = dataMesurement.find(item => item.id === id)?.name || ""
        return name ? t(name) : ""
    }

    const handleShippingPolicySelected = (item: any) => {
        data!.shipping_policy_selected = item
        data!.shipping_fee = Number(item.shipping_price_policy?.transportation_costs_price)
    }

    return (
        <div className='flex flex-col gap-2 max-h-[184px] overflow-y-auto'>
            {shipping_policies.length > 0 && shipping_policies.map((item, index) => (
                <div className={classNames('flex flex-row justify-between h-[52px] items-center py-2 px-3 gap-3',
                    { 'bg-gray-50': data?.shipping_policy_selected?.id !== item.id },
                    { 'bg-blue-50': data?.shipping_policy_selected?.id === item.id }
                )}>
                    <div className='flex items-center'>
                        <CheckMark
                            checked={data?.shipping_policy_selected?.id === item.id}
                            onChange={() => handleShippingPolicySelected(item)}
                            primary
                        />
                        <div className='flex flex-col'>
                            <span>{item.policy_name}</span>
                        </div>
                    </div>
                    <div className='flex flex-row'>
                        <div className='space-x-1'>
                            <span>{currencyFormat(item.shipping_price_policy?.transportation_costs_price)}</span>
                            <span>{(item.shipping_price_policy?.currency_unit)}</span>
                        </div>
                        {item.shipping_price_policy?.transportation_costs_unit && <span className='mx-1'>/</span>}
                        <span>{returnMesurement(item.shipping_price_policy?.transportation_costs_unit)}</span>
                    </div>
                </div>
            ))}
            {shipping_policies.length == 0 &&
                <div className='flex flex-col justify-start'>
                    <button
                        className='text-lmd text-left text-red-400'>
                        {t("emty_shipping_policy")}
                    </button>
                </div>
            }
        </div>
    )
})
