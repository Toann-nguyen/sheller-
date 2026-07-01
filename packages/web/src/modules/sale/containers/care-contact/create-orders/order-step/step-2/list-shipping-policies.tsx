import classNames from 'classnames';
import { NATION_CODE } from 'core-assets';
import { currencyFormat, isOrderQualifyForShipping } from 'core-common';
import { IPOS, IWarehouseAddress, SetupShippingFeeModal, SHIPPING_FEE_PAY_TYPE_IN_POLICY } from 'core-model';
import { useCretateOrderProductContext } from 'core-modules';
import { SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { dataMesurement } from "web-common";
import { CheckMark, Toast } from 'web-components';

export const ListShippingPolicies = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data, shipping_address, shipping_policies } = useCretateOrderProductContext();
    const navigate = useNavigate();

    const returnMesurement = (id?: number) => {
        let name = dataMesurement.find(item => item.id === id)?.name || ""
        return name ? t(name) : ""
    }

    const mappingType = (type?: string) => {
        if (Number(type) == SHIPPING_FEE_PAY_TYPE_IN_POLICY.BUYER) {
            return SHIPPING_FEE_PAY_TYPE.BUYER
        }
        if (Number(type) === SHIPPING_FEE_PAY_TYPE_IN_POLICY.SELLER) {
            return SHIPPING_FEE_PAY_TYPE.SELLER
        }
        if (Number(type) === SHIPPING_FEE_PAY_TYPE_IN_POLICY.BOTH) {
            return SHIPPING_FEE_PAY_TYPE.BOTH
        }
        return undefined
    }

    const checkIsValidateLocation = (item: SetupShippingFeeModal, location: any) => {
        let check = false

        if (item.outbound_warehouse && item.outbound_warehouse.length > 0) {
            for (let i = 0; i < item.outbound_warehouse.length; i++) {
                if (item.outbound_warehouse[i].id == location.id) {
                    check = true
                    break
                }
            }
        }

        return check
    }

    const checkPolicySuitLocation = (item: SetupShippingFeeModal, location: IWarehouseAddress & IPOS) => {
        let check = false
        let orderLocationCode = ""
        if (data?.location_type == "POS") {
            orderLocationCode = `${location.ward_gso_id},${location.district_gso_id},${location.province_gso_id},${NATION_CODE.VIETNAM}`
        } else {
            orderLocationCode = `${location.ward?.id},${location.district?.id},${location.province?.id},${NATION_CODE.VIETNAM}`
        }

        if (!item.outbound_warehouse || item.outbound_warehouse.length == 0) {
            let isCheckOrderLocation = isOrderQualifyForShipping(orderLocationCode, item.delivery_area)
            if (isCheckOrderLocation) {
                check = true
            } else {
                check = false
                return Toast(t("the_seller_location_not_valid"), "warning")
            }
        } else {
            let isValidateLocation = checkIsValidateLocation(item, location)
            if (isValidateLocation) {
                check = true
            } else {
                check = false
                return Toast(t("the_seller_location_not_valid"), "warning")
            }
        }

        return check
    }

    const handleShippingPolicySelected = (item: SetupShippingFeeModal) => {
        if (!data?.seller_location) {
            return Toast(t("please_select_seller_location"), "warning")
        }

        let checkCurrentLocaioSuitPolicy = checkPolicySuitLocation(item, data?.seller_location)
        // if (!checkCurrentLocaioSuitPolicy) return Toast(t("the_seller_location_not_valid"), "warning")
        if (!checkCurrentLocaioSuitPolicy) return

        data!.shipping_policy_selected = item
        data!.shipping_fee = Number(item.shipping_price_policy?.transportation_costs_price)
        data!.shipping_fee_pay_type = mappingType(item.shipping_fee_pay_type)
        data!.shipping_fee_buyer_pay_type = item.shipping_fee_info?.shipping_fee_buyer_pay_type == "SELLER" ? SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER : SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SHIP_VENDOR
        data!.shipping_fee_for_buyer = item.shipping_fee_info?.shipping_fee_for_buyer ? item.shipping_fee_info?.shipping_fee_for_buyer : 0
        data!.shipping_fee_for_seller = item.shipping_fee_info?.shipping_fee_for_seller ? item.shipping_fee_info?.shipping_fee_for_seller : 0
        data!.shipping_fee_in_separate_bill = Boolean(item.shipping_fee_info?.shipping_fee_in_separate_bill)
    }

    return (
        <div className='flex flex-col gap-2 max-h-[184px] overflow-y-auto'>
            {shipping_policies.length > 0 && shipping_policies.map((item, index) => (
                <div
                    onClick={() => handleShippingPolicySelected(item)}
                    className={classNames('cursor-pointer flex flex-row justify-between h-[52px] items-center py-2 px-3 gap-3',
                        { 'bg-gray-50': data?.shipping_policy_selected?.id !== item.id },
                        { 'bg-blue-50': data?.shipping_policy_selected?.id === item.id }
                    )}>
                    <div className='flex items-center'>
                        <CheckMark
                            checked={data?.shipping_policy_selected?.id === item.id}
                            onChange={(_, e) => {
                                e.stopPropagation()
                                handleShippingPolicySelected(item)
                            }}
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
                        {t("add_shipping_policy")}
                    </button>
                </div>
            }
        </div>
    )
})
