import { observer } from 'mobx-react';
import { createContext, useContext, useEffect, useState } from 'react';
// import { DataCreateSetupShippingFeeModel } from '../../../based/servers';
import { ShippingAPI } from '../../../based/servers/api/shipping.api';
import { DataCreateSetupShippingFeeModel, OutBoundAđressModel } from '../../../based/servers/params/setup-shipping-fee.param';
import { AddressApplyFeePolicy, IPOS, IWarehouseAddress, MASS_HAS_IN_RANGE, ResponseUseCase, SHIPPING_PRICE_POLICY, SIZE_HAS_IN_RANGE } from '../../../models';
import { SetupShippingFeeContext, SetupShippingFeeContextType } from './setup-shipping-fee-provider';

export const CreateSetupShippingFeeContext = createContext<CreateSetupShippingFeeType>(
    {
        data: new DataCreateSetupShippingFeeModel(),
        onClear: () => { },
        onSubmit: () => new Promise<any>(() => { }),
        onUpdate: () => { throw "" },
        addAddress: (items: (IWarehouseAddress & IPOS)[]) => { }
    }
)

export type CreateSetupShippingFeeType = {
    data: DataCreateSetupShippingFeeModel;
    onSubmit: () => Promise<any>;
    onClear: () => void
    addAddress: (items) => void
    onUpdate: () => Promise<any>;
}

interface IProps {
    children: React.ReactNode
}

export const CreateSetupShippingFeeContextProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateSetupShippingFeeContext()
    return (
        <CreateSetupShippingFeeContext.Provider value={zoomUsValue}>{children}</CreateSetupShippingFeeContext.Provider>
    )
})

export function useCreateSetupShippingFeeContext(): CreateSetupShippingFeeType {
    return useContext(CreateSetupShippingFeeContext)
}

function useProviderCreateSetupShippingFeeContext(): CreateSetupShippingFeeType {
    const [data, setData] = useState<DataCreateSetupShippingFeeModel>(new DataCreateSetupShippingFeeModel())
    const { itemUpdate, setCreate, setItemUpdate, isCreate } = useContext(SetupShippingFeeContext) as SetupShippingFeeContextType;

    const addAddress = (item: OutBoundAđressModel ) => {
        let checkItemHasInSide = data.addressSelected?.find(address => address.id == item.id)
        if (checkItemHasInSide) {
            return
        }
            data.addressSelected = [...data.addressSelected || [],item]
    }

    const onClear = () => {
        setData(new DataCreateSetupShippingFeeModel())
        setItemUpdate(undefined)
        setCreate(false)
    }
    useEffect(() => {
        if (isCreate) {
            if (itemUpdate) {
                initData(itemUpdate)
            } else {
                setData(new DataCreateSetupShippingFeeModel())
            }
        }
    }, [isCreate, itemUpdate])

    const getDetailSetUpShippingFee = async (id) => {
        let resDetail = await ShippingAPI.detailShippingFee(id)
        if (resDetail.Status) {
            return resDetail.Data.data;
        }
        return undefined;
    }
    const checkInputMassRange = () => {
        let checkMassRange = true
        if (!data.mass?.isCheckAny && (data.mass?.mass_from == 0 || data.mass?.mass_to == 0)) {
            checkMassRange = false
            data.errorMassInput = "error_input_mass_range"
        }
        if (!data.mass?.isCheckAny && (data.mass?.mass_from > data.mass.mass_to)) {
            checkMassRange = false
            data.errorMassInput = "error_input_mass_range1"
        }
        return checkMassRange
    }

    const checkSizeFromNotGreaterSizeTo = (sizeFrom: any[], sizeTo: any[]) => {
        let check = true
        sizeFrom.forEach((el, index) => {
            if (el > sizeTo[index]) {
                check = false
            }
        })
        return check
    }
    const checkInputSizeRange = () => {
        let checkSizeRange = true
        if (!data.size?.isCheckAny && (Object.values(data.size.size_from).some(el => el == 0) || Object.values(data.size.size_to).some(el => el == 0))) {
            checkSizeRange = false
            data.errorSizeINput = "error_input_size_range"
        }
        if (!data.size?.isCheckAny && !checkSizeFromNotGreaterSizeTo(Object.values(data.size?.size_from), Object.values(data.size?.size_to))) {
            checkSizeRange = false
            data.errorSizeINput = "error_input_size_range1"
        }
        return checkSizeRange
    }

    const ValidateToSend = async () => {
        data.erorPolicyName = undefined
        data.erorSelectProvince = undefined
        data.erorSelectRegion = undefined
        // data.errorSelectWarehouse = undefined
        // data.errorSelectSpecification = undefined
        // data.errorFillFixPrice = undefined
        // data.errorFillPricePerOne = undefined
        data.errorMassInput = undefined
        data.errorSizeINput = undefined
        let pass = true
        if (Boolean(data.policy_name) == false) {
            pass = false
            data.erorPolicyName = "error_fill_policy_name"
        }
        if (data.isCheckProvince && data.provinces.length == 0) {
            pass = false
            data.erorSelectProvince = "error_select_province"
        }
        if (data.isCheckRegion && data.list_address.length == 0) {
            pass = false
            data.erorSelectRegion = "error_select_region"
        }
        // if (data.addressSelected?.length == 0) {
        //     pass = false
        //     data.errorSelectWarehouse = "error_select_warehouse"
        // }
        // if (data.specifications_and_weight?.length == 0) {
        //     pass = false
        //     data.errorSelectSpecification = "error_select_specification"
        // }
        // if (data.pricePolicyApplyType == SHIPPING_PRICE_POLICY.FIX_PRICE && data.fix_price == 0) {
        //     pass = false
        //     data.errorFillFixPrice = "error_fix_price"
        // }
        // if (data.pricePolicyApplyType == SHIPPING_PRICE_POLICY.PRICE_PER_WEIGHT && data.price_per_weight == 0) {
        //     pass = false
        //     data.errorFillPricePerOne = "error_price_per_one"
        // }
        if (!checkInputMassRange()) {
            pass = false
        }
        if (!checkInputSizeRange()) {
            pass = false
        }
        return pass
    }

    const initData = async (item) => {
        try {
            const resDetail = await getDetailSetUpShippingFee(item.id)
            if (resDetail) {
                data.policy_name = resDetail.policy_name;
                data.shipping_fee_pay_type = resDetail?.shipping_fee_pay_type ? Number(resDetail.shipping_fee_pay_type) : undefined;
                data.shipping_fee_buyer_pay_type = resDetail?.shipping_fee_info ? resDetail.shipping_fee_info.shipping_fee_buyer_pay_type : undefined
                data.shipping_fee_for_buyer = resDetail?.shipping_fee_info ? resDetail.shipping_fee_info.shipping_fee_for_buyer : 0
                data.shipping_fee_for_seller = resDetail?.shipping_fee_info ? resDetail.shipping_fee_info.shipping_fee_for_seller : 0
                data.shipping_fee_in_separate_bill = resDetail?.shipping_fee_info ? resDetail.shipping_fee_info.shipping_fee_in_separate_bill : false
                data.list_address = resDetail.delivery_area?.map(el => {
                    let address = { ...new AddressApplyFeePolicy(), ...el, isCheck: true }
                    return address
                });
                if (resDetail.delivery_area && resDetail.delivery_area.length > 0) {
                    let newDataNation = new AddressApplyFeePolicy()
                    newDataNation.country_code = resDetail.delivery_area[0].country_code
                    newDataNation.country_name = resDetail.delivery_area[0].country_name
                    newDataNation.isCheck = true
                    data.nations = [newDataNation]
                }
                if (resDetail.delivery_area && resDetail.delivery_area.length > 0) {
                    data.provinces = []
                    resDetail.delivery_area.forEach(el => {
                        if (data.provinces.find(item => item.province_gso_id == el.province_gso_id && item.country_code == el.country_code)) {
                        } else {
                            let newProvince = new AddressApplyFeePolicy()
                            newProvince.country_code = el.country_code
                            newProvince.country_name = el.country_name
                            newProvince.province_gso_id = el.province_gso_id
                            newProvince.province_name = el.province_name
                            data.provinces.push(newProvince)
                        }
                    })
                }
                data.addressSelected = resDetail.outbound_warehouse

                // if (resDetail?.outbound_warehouse && resDetail?.outbound_warehouse.length > 0 && resDetail?.outbound_warehouse[0].type == ADDRESS_TYPE.WAREHOUSE) {
                //     data.address_type = ADDRESS_TYPE.WAREHOUSE
                //     data.addressSelected = resDetail.outbound_warehouse?.map(el => {
                //         let newWarehouse: IWarehouseAddress = {
                //             id: el?.id,
                //             name: el?.name,
                //             address: el.address,
                //             province: { id: el.province_gso_id, name: el.province_name },
                //             district: { id: el.district_gso_id, name: el.district_name },
                //             ward: { id: el.ward_gso_id, name: el.ward_name },
                //         }
                //         return newWarehouse
                //     })
                // }
                // if (resDetail.outbound_warehouse && resDetail.outbound_warehouse.length > 0 && resDetail.outbound_warehouse[0].type == ADDRESS_TYPE.POS) {
                //     data.address_type = ADDRESS_TYPE.POS
                //     data.addressSelected = resDetail.outbound_warehouse?.map(el => {
                //         let newWarehouse: IPOS = {
                //             id: el?.id,
                //             name: el?.name,
                //             address: el?.address,
                //             province: el?.province_name,
                //             province_gso_id: el.province_gso_id,
                //             district: el?.district_name,
                //             district_gso_id: el?.district_gso_id,
                //             ward: el?.ward_name,
                //             ward_gso_id: el?.ward_gso_id,
                //         }
                //         return newWarehouse
                //     })
                // }
                
                data.specifications_and_weight = resDetail?.specifications_and_weight;
                data.mass = {
                    massUnit: resDetail.mass?.mass_unit,
                    mass_from: resDetail.mass?.mass_from,
                    mass_to: resDetail.mass?.mass_to,
                    isCheckAny: resDetail.mass?.mass_any == MASS_HAS_IN_RANGE.NOT_IN ? true : false
                };
                data.size = {
                    dimensionUnit: resDetail.size?.size_unit,
                    size_from: resDetail.size?.size_from,
                    size_to: resDetail.size?.size_to,
                    isCheckAny: resDetail.size?.size_any == SIZE_HAS_IN_RANGE.NOT_IN ? true : false
                };
                data.pricePolicyApplyType = resDetail.shipping_price_policy.transportation_costs_unit ? SHIPPING_PRICE_POLICY.PRICE_PER_WEIGHT : SHIPPING_PRICE_POLICY.FIX_PRICE
                if (data.pricePolicyApplyType == SHIPPING_PRICE_POLICY.FIX_PRICE) {
                    data.fix_price = resDetail.shipping_price_policy.transportation_costs_price
                    data.massPerOneUnit = resDetail.shipping_price_policy.transportation_costs_unit;
                }
                if (data.pricePolicyApplyType == SHIPPING_PRICE_POLICY.PRICE_PER_WEIGHT) {
                    data.massPerOneUnit = resDetail.shipping_price_policy.transportation_costs_unit;
                    data.price_per_weight = resDetail.shipping_price_policy.transportation_costs_price
                }

                data.isCheckProvince = resDetail.delivery_area.some((el) => Boolean(el.province_gso_id) == true)
                data.isCheckRegion = resDetail.delivery_area.some((el) => Boolean(el.district_gso_id) == true)
            }
        } catch (error) {
            console.log(error)
        }
    }

    const onSubmit = async (): Promise<any> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let isPass = await ValidateToSend()
        if (!isPass) return
        let param = {
            policy_name: data.policy_name,
            policy_note: data.description,
            specifications_and_weight: data.specifications_and_weight,
            mass: {
                "mass_unit": data.mass?.massUnit,
                "mass_from": data.mass?.mass_from,
                "mass_to": data.mass?.mass_to,
                "mass_any": data.mass?.isCheckAny ? MASS_HAS_IN_RANGE.NOT_IN : MASS_HAS_IN_RANGE.BLONGTO
            },
            size: {
                "size_unit": data.size?.dimensionUnit,
                "size_from": {
                    "height": data.size?.size_from?.height,
                    "length": data.size?.size_from?.length,
                    "width": data.size?.size_from?.width
                },
                "size_to": {
                    "height": data.size?.size_to?.height,
                    "length": data.size?.size_to?.length,
                    "width": data.size?.size_to?.width
                },
                "size_any": data.size?.isCheckAny ? SIZE_HAS_IN_RANGE.NOT_IN : SIZE_HAS_IN_RANGE.BLONGTO
            },
            "shipping_fee_pay_type": data.shipping_fee_pay_type, // 1; // Người mua trả 2; // Người bán trả 3; // Chia phí
            "shipping_fee_info": {
                "shipping_fee_buyer_pay_type": data.shipping_fee_buyer_pay_type,
                "shipping_fee_for_buyer": data.shipping_fee_for_buyer,
                "shipping_fee_for_seller": data.shipping_fee_for_seller,
                "shipping_fee_in_separate_bill": data.shipping_fee_in_separate_bill
            },
            shipping_price_policy: {},
            delivery_area: [] as any,
            outbound_warehouse: [] as any

        }
            param.outbound_warehouse = data.addressSelected?.map((el: OutBoundAđressModel) => {
                return {
                    "type": el.type,
                    "id": el.id,
                    "name": el.name,
                    "address": el.address,
                    "province_name": el.province_name,
                    "province_gso_id": el.province_gso_id,
                    "district_name": el.district_name,
                    "district_gso_id": el.district_gso_id,
                    "ward_name": el.ward_name,
                    "ward_gso_id": el.ward_gso_id,
                }
            })
     
        if (data.isCheckProvince) {
            param.delivery_area = data.provinces.map((el) => {
                return {
                    "country_name": el.country_name,
                    "country_code": el.country_code,
                    "province_name": el.province_name,
                    "province_gso_id": el.province_gso_id,
                    "district_name": el.district_name,
                    "district_gso_id": el.district_gso_id,
                    "ward_name": el.ward_name,
                    "ward_gso_id": el.ward_gso_id
                }
            })
        }
        if (data.isCheckRegion) {
            param.delivery_area = data.list_address.map((el) => {
                return {
                    "country_name": el.country_name,
                    "country_code": el.country_code,
                    "province_name": el.province_name,
                    "province_gso_id": el.province_gso_id,
                    "district_name": el.district_name,
                    "district_gso_id": el.district_gso_id,
                    "ward_name": el.ward_name,
                    "ward_gso_id": el.ward_gso_id
                }
            })
        }
        if (!data.isCheckProvince && !data.isCheckRegion) {
            param.delivery_area = data.nations.map((el) => {
                return {
                    "country_name": el.country_name,
                    "country_code": el.country_code,
                    "province_name": el.province_name,
                    "province_gso_id": el.province_gso_id,
                    "district_name": el.district_name,
                    "district_gso_id": el.district_gso_id,
                    "ward_name": el.ward_name,
                    "ward_gso_id": el.ward_gso_id
                }
            })
        }

        if (data.pricePolicyApplyType == SHIPPING_PRICE_POLICY.FIX_PRICE) {
            param.shipping_price_policy = {
                "currency_unit": "VND",
                "transportation_costs_unit": null,
                "transportation_costs_price": data.fix_price
            }
        }
        if (data.pricePolicyApplyType == SHIPPING_PRICE_POLICY.PRICE_PER_WEIGHT) {
            param.shipping_price_policy = {
                "currency_unit": "VND",
                "transportation_costs_unit": data.massPerOneUnit,
                "transportation_costs_price": data.price_per_weight
            }
        }

        let resApi = await ShippingAPI.createShippingFee(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            onClear()
        }
        res.message = resApi.Message;
        return res;
    }

    const onUpdate = async (): Promise<any> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let param = {
            policy_name: data.policy_name,
            policy_note: data.description,
            specifications_and_weight: data.specifications_and_weight,
            mass: {
                "mass_unit": data.mass?.massUnit,
                "mass_from": data.mass?.mass_from,
                "mass_to": data.mass?.mass_to,
                "mass_any": data.mass?.isCheckAny ? MASS_HAS_IN_RANGE.NOT_IN : MASS_HAS_IN_RANGE.BLONGTO
            },
            size: {
                "size_unit": data.size?.dimensionUnit,
                "size_from": {
                    "height": data.size?.size_from?.height,
                    "length": data.size?.size_from?.length,
                    "width": data.size?.size_from?.width
                },
                "size_to": {
                    "height": data.size?.size_to?.height,
                    "length": data.size?.size_to?.length,
                    "width": data.size?.size_to?.width
                },
                "size_any": data.size?.isCheckAny ? SIZE_HAS_IN_RANGE.NOT_IN : SIZE_HAS_IN_RANGE.BLONGTO
            },
            "shipping_fee_pay_type": data.shipping_fee_pay_type, // 1; // Người mua trả 2; // Người bán trả 3; // Chia phí
            "shipping_fee_info": {
                "shipping_fee_buyer_pay_type": data.shipping_fee_buyer_pay_type,
                "shipping_fee_for_buyer": data.shipping_fee_for_buyer,
                "shipping_fee_for_seller": data.shipping_fee_for_seller,
                "shipping_fee_in_separate_bill": data.shipping_fee_in_separate_bill
            },
            shipping_price_policy: {},
            delivery_area: [] as any,
            outbound_warehouse: [] as any

        }
        param.outbound_warehouse = data.addressSelected?.map((el: OutBoundAđressModel) => {
            return {
                "type": el.type,
                "id": el.id,
                "name": el.name,
                "address": el.address,
                "province_name": el.province_name,
                "province_gso_id": el.province_gso_id,
                "district_name": el.district_name,
                "district_gso_id": el.district_gso_id,
                "ward_name": el.ward_name,
                "ward_gso_id": el.ward_gso_id,
            }
        })
        if (data.isCheckProvince) {
            param.delivery_area = data.provinces.map((el) => {
                return {
                    "country_name": el.country_name,
                    "country_code": el.country_code,
                    "province_name": el.province_name,
                    "province_gso_id": el.province_gso_id,
                    "district_name": el.district_name,
                    "district_gso_id": el.district_gso_id,
                    "ward_name": el.ward_name,
                    "ward_gso_id": el.ward_gso_id
                }
            })
        }
        if (data.isCheckRegion) {
            param.delivery_area = data.list_address.map((el) => {
                return {
                    "country_name": el.country_name,
                    "country_code": el.country_code,
                    "province_name": el.province_name,
                    "province_gso_id": el.province_gso_id,
                    "district_name": el.district_name,
                    "district_gso_id": el.district_gso_id,
                    "ward_name": el.ward_name,
                    "ward_gso_id": el.ward_gso_id
                }
            })
        }
        if (!data.isCheckProvince && !data.isCheckRegion) {
            param.delivery_area = data.nations.map((el) => {
                return {
                    "country_name": el.country_name,
                    "country_code": el.country_code,
                    "province_name": el.province_name,
                    "province_gso_id": el.province_gso_id,
                    "district_name": el.district_name,
                    "district_gso_id": el.district_gso_id,
                    "ward_name": el.ward_name,
                    "ward_gso_id": el.ward_gso_id
                }
            })
        }
        if (data.pricePolicyApplyType == SHIPPING_PRICE_POLICY.FIX_PRICE) {
            param.shipping_price_policy = {
                "currency_unit": "VND",
                "transportation_costs_unit": null,
                "transportation_costs_price": data.fix_price
            }
        }
        if (data.pricePolicyApplyType == SHIPPING_PRICE_POLICY.PRICE_PER_WEIGHT) {
            param.shipping_price_policy = {
                "currency_unit": "VND",
                "transportation_costs_unit": data.massPerOneUnit,
                "transportation_costs_price": data.price_per_weight
            }
        }
        let isPass = await ValidateToSend()
        if (!isPass) return


        let resApi = await ShippingAPI.updateShippingFee(itemUpdate?.id, param);
        if (resApi.Status) {
            res.status = true;
            onClear()
            setItemUpdate(undefined)
            res.message = resApi.Message;
        }
        res.message = resApi.Message;
        return res;
    }

    return {
        addAddress: addAddress,
        onClear: onClear,
        data: data,
        onSubmit: onSubmit,
        onUpdate,
    }
}