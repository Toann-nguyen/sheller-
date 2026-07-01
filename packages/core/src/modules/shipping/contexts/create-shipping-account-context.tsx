import { observer } from 'mobx-react';
import { createContext, useContext, useEffect, useState } from 'react';
import { isNullOrEmpty, isVietnamesePhoneNumber } from '../../../based/common/util';
import { ShippingAPI, ShippingVendorAccountData } from '../../../based/servers';
import { ResponseUseCase, SETUP_PICKING_ADDRESS_TYPE, SHIPPING_INTERGRATE } from '../../../models';
import { ShippingAccountContext, ShippingAccountContextType } from './shipping-account-provider';

export const CreateShippingAccountContext = createContext<CreateShippingAccountType>(
    {
        data: new ShippingVendorAccountData(),
        onClear: () => { },
        onSubmit: () => new Promise<any>(() => { }),
        onUpdate: () => new Promise<any>(() => { }),
        ValidateToSend: () => new Promise<any>(() => { }),
    }
)

export type CreateShippingAccountType = {
    data: ShippingVendorAccountData;
    onSubmit: () => Promise<ResponseUseCase<any>>;
    onClear: () => void
    onUpdate: () => Promise<ResponseUseCase<any>>;
    ValidateToSend: () => Promise<boolean>;
}

interface IProps {
    children: React.ReactNode
}

export const CreateShippingAccountContextProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateShippingAccountContext()
    return (
        <CreateShippingAccountContext.Provider value={zoomUsValue}>{children}</CreateShippingAccountContext.Provider>
    )
})

export function useCreateShippingAccountContext(): CreateShippingAccountType {
    return useContext(CreateShippingAccountContext)
}

function useProviderCreateShippingAccountContext(): CreateShippingAccountType {
    const [data, setData] = useState<ShippingVendorAccountData>(new ShippingVendorAccountData())
    const { itemUpdate, setCreate, setItemUpdate, isCreate } = useContext(ShippingAccountContext) as ShippingAccountContextType;

    const onClear = () => {
        setData(new ShippingVendorAccountData())
        setItemUpdate(undefined)
        setCreate(false)
    }

    const getDetailShippingAccount = async (id) => {
        let resDetail = await ShippingAPI.detailShippingAccount(id)
        if (resDetail.Status) {
            return resDetail.Data.data;
        }
        return undefined;
    }

    useEffect(() => {
        if (itemUpdate) {
            initData(itemUpdate)
        }
    }, [itemUpdate])

    const ValidateToSend = async () => {
        data.errorSelectShippingPartner = undefined
        data.errorAccountName = undefined
        data.errorToken = undefined
        data.errorShopName = undefined
        // data.errorService = undefined
        data.errorSetUpPickingPoint = undefined
        // data.errorNote = undefined
        data.errorPhoneNumber = undefined
        let pass = true

        if (data.shipping_partner_select == undefined || data.shipping_partner_select == null) {
            pass = false
            data.errorSelectShippingPartner = "error_select_shipping_partner"
        }
        if (data.shipping_partner_select?.is_integrated == SHIPPING_INTERGRATE.ALREADY_INTERGRATED && isNullOrEmpty(data.accountName)) {
            pass = false
            data.errorAccountName = "error_account_name"
        }
        if (data.shipping_partner_select?.is_integrated == SHIPPING_INTERGRATE.ALREADY_INTERGRATED && isNullOrEmpty(data.token)) {
            pass = false
            data.errorToken = "error_input_token"
        }
        if (data.shipping_partner_select?.is_integrated == SHIPPING_INTERGRATE.ALREADY_INTERGRATED && isNullOrEmpty(data.shopName)) {
            pass = false
            data.errorShopName = "error_shop_name"
        }
        // if (data.service?.length == 0) {
        //     pass = false
        //     data.errorService = "error_select_service"
        // }
        if (data.addressType == SETUP_PICKING_ADDRESS_TYPE.AT_POS && data.posSelectID.length == 0) {
            pass = false
            data.errorSetUpPickingPoint = "error_setup_picking_point"
        }
        if (data.addressType == SETUP_PICKING_ADDRESS_TYPE.AT_WAREHOUSE && data.warehouseSelectID.length == 0) {
            pass = false
            data.errorSetUpPickingPoint = "error_setup_picking_point"
        }
        // if (isNullOrEmpty(data.note)) {
        //     pass = false
        //     data.errorNote = "error_note"
        // }
        if (data.shipping_partner_select?.is_integrated == SHIPPING_INTERGRATE.NOT_INTERGRATED && !isVietnamesePhoneNumber(data.phone_number)) {
            pass = false
            data.errorPhoneNumber = "error_phone_invalid"
        }
        return pass
    }


    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let param = {
            "name": data.shipping_partner_select?.name,
            "ship_vendor_id": data.shipping_partner_select?.id,
            "ship_vendor_phone_number": data.shipping_partner_select?.phone_number,
            "description": data.note,
            "meta_data":
            {
                "token": data.token,
                "account_name": data.accountName,
                "shop_name": data.shopName,
                "vendor_code": data.shipping_partner_select?.business_code
            },
            "warehouse_ids": [] as number[],
            "pos_ids": [] as number[],
            "is_cod": data.service?.includes("cod") ? 1 : 0,
            "is_priority": data.service?.includes("dvvc") ? 1 : 0
        }

        if (data.addressType == SETUP_PICKING_ADDRESS_TYPE.AT_POS) {
            param.pos_ids = data.posSelectID
        }
        if (data.addressType == SETUP_PICKING_ADDRESS_TYPE.AT_WAREHOUSE) {
            param.warehouse_ids = data.warehouseSelectID
        }

        let resApi = await ShippingAPI.createShipVendorAccount(param);
        if (resApi.Status) {
            res.status = true;
            onClear()
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const onUpdate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let param = {
            "name": data.shipping_partner_select?.name,
            "ship_vendor_id": data.shipping_partner_select?.id,
            "ship_vendor_phone_number": data.shipping_partner_select?.phone_number,
            "description": data.note,
            "meta_data":
            {
                "token": data.token,
                "account_name": data.accountName,
                "shop_name": data.shopName,
                "vendor_code": data.shipping_partner_select?.business_code
            },
            "warehouse_ids": [] as number[],
            "pos_ids": [] as number[],
            "is_cod": data.service?.includes("cod") ? 1 : 0,
            "is_priority": data.service?.includes("dvvc") ? 1 : 0
        }

        if (data.addressType == SETUP_PICKING_ADDRESS_TYPE.AT_POS) {
            param.pos_ids = data.posSelectID
        }
        if (data.addressType == SETUP_PICKING_ADDRESS_TYPE.AT_WAREHOUSE) {
            param.warehouse_ids = data.warehouseSelectID
        }

        let resApi = await ShippingAPI.updateShipVendorAccount(itemUpdate?.id, param);
        if (resApi.Status) {
            res.status = true;
            onClear()
            return res;
        }
        res.message = resApi.Message;
        return res;

    }

    const initData = async (item) => {
        try {
            const resDetail = await getDetailShippingAccount(item.id)
            if (resDetail) {
                data.shipping_partner_select = { id: resDetail.ship_vendor_id, name: resDetail.name, business_code: resDetail.meta_data.vendor_code };
                data.accountName = resDetail.meta_data.account_name;
                data.token = resDetail.meta_data.token;
                data.shopName = resDetail.meta_data.shop_name;
                data.phone_number = resDetail.ship_vendor_phone_number;
                if (Boolean(resDetail.is_cod)) {
                    data.service = [...data.service || [], "cod"]
                }
                if (Boolean(resDetail.is_priority)) {
                    data.service = [...data.service || [], "dvvc"]
                }

                data.warehouseSelectID = resDetail.warehouse_ids;
                data.posSelectID = resDetail.pos_ids;

                if (resDetail.warehouse_ids && resDetail.warehouse_ids.length > 0) {
                    data.addressType = SETUP_PICKING_ADDRESS_TYPE.AT_WAREHOUSE
                }
                if (resDetail.posSelectID && resDetail.posSelectID.length > 0) {
                    data.addressType = SETUP_PICKING_ADDRESS_TYPE.AT_POS
                }
                data.note = resDetail.description;
            }
        } catch (error) {
            console.log(error)
        }

    }

    return {
        data: data,
        onClear: onClear,
        ValidateToSend: ValidateToSend,
        onSubmit: onSubmit,
        onUpdate: onUpdate
    }
}