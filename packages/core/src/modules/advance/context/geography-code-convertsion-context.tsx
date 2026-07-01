import { observer } from 'mobx-react';
import { createContext, useContext, useState } from 'react';
import { AddvanceSettingAPI, AdministrativeUnitExtension, GeographyCodeOcnvertionData, GeographyConvertObject, ShippingPartnerWithAdministativeUnit, SystemAPI } from '../../../based/servers';
import { ResponseUseCase } from '../../../models';

export const GeographyCodeOcnvertionContext = createContext<GeographyCodeOcnvertionType>(
    {
        data: new GeographyCodeOcnvertionData(),
        onClearData: () => { },
        onReFresh: () => { },
        setCreate: (value: boolean) => { },
        isCreate: undefined,
        fetching: undefined,
        onUpdateProvinceGSOCode: (item: GeographyConvertObject, shipPartner: ShippingPartnerWithAdministativeUnit) => new Promise(() => { }),
        onUpdateDistrictGSOCode: (item: GeographyConvertObject, shipPartner: ShippingPartnerWithAdministativeUnit) => new Promise(() => { }),
        onUpdateWardGSOCode: (item: GeographyConvertObject, shipPartner: ShippingPartnerWithAdministativeUnit) => new Promise(() => { }),
        onAddProvinceLists: (item: AdministrativeUnitExtension[], shipPartner: ShippingPartnerWithAdministativeUnit) => new Promise(() => { }),
        onAddDistrictLists: (item: AdministrativeUnitExtension[], shipPartner: ShippingPartnerWithAdministativeUnit) => new Promise(() => { }),
        onAddWardLists: (item: AdministrativeUnitExtension[], shipPartner: ShippingPartnerWithAdministativeUnit) => new Promise(() => { })
    }
)

export type GeographyCodeOcnvertionType = {
    data: GeographyCodeOcnvertionData;
    onClearData: () => void,
    onReFresh: () => void,
    setCreate: (value: boolean) => void
    isCreate?: boolean
    fetching?: boolean,
    onUpdateProvinceGSOCode: (item: GeographyConvertObject, shipPartner: ShippingPartnerWithAdministativeUnit) => Promise<ResponseUseCase<any>>;
    onUpdateDistrictGSOCode: (item: GeographyConvertObject, shipPartner: ShippingPartnerWithAdministativeUnit) => Promise<ResponseUseCase<any>>;
    onUpdateWardGSOCode: (item: GeographyConvertObject, shipPartner: ShippingPartnerWithAdministativeUnit) => Promise<ResponseUseCase<any>>;
    onAddProvinceLists: (item: AdministrativeUnitExtension[], shipPartner: ShippingPartnerWithAdministativeUnit) => Promise<ResponseUseCase<any>>;
    onAddDistrictLists: (item: AdministrativeUnitExtension[], shipPartner: ShippingPartnerWithAdministativeUnit) => Promise<ResponseUseCase<any>>;
    onAddWardLists: (item: AdministrativeUnitExtension[], shipPartner: ShippingPartnerWithAdministativeUnit) => Promise<ResponseUseCase<any>>

}

interface IProps {
    children: React.ReactNode
}

export const GeographyCodeOcnvertionContextProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderGeographyCodeOcnvertion()
    return (
        <GeographyCodeOcnvertionContext.Provider value={zoomUsValue}>{children}</GeographyCodeOcnvertionContext.Provider>
    )
})

export function useGeographyCodeOcnvertionContext(): GeographyCodeOcnvertionType {
    return useContext(GeographyCodeOcnvertionContext)
}

function useProviderGeographyCodeOcnvertion(): GeographyCodeOcnvertionType {
    const [data, setData] = useState<GeographyCodeOcnvertionData>(new GeographyCodeOcnvertionData())
    const [fetching, isFetching] = useState<boolean | undefined>(undefined)
    const [isCreate, onCreate] = useState<boolean | undefined>(undefined)

    const onClearData = () => {
        setData(new GeographyCodeOcnvertionData())
        onCreate(undefined)
        onReFresh()
    }

    const onReFresh = () => {
        isFetching(true)
        setTimeout(() => {
            isFetching(undefined)
        }, 1000);
    }

    const onUpdateProvinceGSOCode = async (item: GeographyConvertObject, shipPartner: ShippingPartnerWithAdministativeUnit) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "ship_vendors": [
                {
                    "id": shipPartner.id,
                    "code": shipPartner.business_code,
                    "gso_id": shipPartner.gso_id,
                    "name_extension": shipPartner.name_extension ?? []
                },
            ]
        }

        let resApi = await SystemAPI.updateProvince(item.id!, param)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        }
        res.message = resApi.Message;
        return res
    }
    const onUpdateDistrictGSOCode = async (item: GeographyConvertObject, shipPartner: ShippingPartnerWithAdministativeUnit) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "ship_vendors": [
                {
                    "id": shipPartner.id,
                    "code": shipPartner.business_code,
                    "gso_id": shipPartner.gso_id,
                    "name_extension": shipPartner.name_extension ?? []
                },
            ]
        }

        let resApi = await SystemAPI.updateDistrict(item.id!, param)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        }
        res.message = resApi.Message;
        return res
    }
    const onUpdateWardGSOCode = async (item: GeographyConvertObject, shipPartner: ShippingPartnerWithAdministativeUnit) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "ship_vendors": [
                {
                    "id": shipPartner.id,
                    "code": shipPartner.business_code,
                    "gso_id": shipPartner.gso_id,
                    "name_extension": shipPartner.name_extension ?? []
                },
            ]
        }

        let resApi = await SystemAPI.updateWard(item.id!, param)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        }
        res.message = resApi.Message;
        return res
    }

    const onAddProvinceLists = async (item: AdministrativeUnitExtension[], shipPartner: ShippingPartnerWithAdministativeUnit) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "provinces": item.map(el => {
                return {
                    "gso_id": el.gso_id,
                    "name": el.ship_vendor_administrative_name,
                    "ship_vendor":
                    {
                        "id": shipPartner.id,
                        "code": shipPartner.business_code,
                        "gso_id": el.shipping_vendor_gso_id,
                        "name_extension": Boolean(el.name_extension) ? [el.name_extension] : []
                    }
                }
            })
        }

        let resApi = await AddvanceSettingAPI.addProvinceGSOCodeConersionList(param)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        }
        res.message = resApi.Message;
        return res
    }

    const onAddDistrictLists = async (item: AdministrativeUnitExtension[], shipPartner: ShippingPartnerWithAdministativeUnit) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "districts": item.map(el => {
                return {
                    "gso_id": el.gso_id,
                    "name": el.ship_vendor_administrative_name,
                    "ship_vendor":
                    {
                        "id": shipPartner.id,
                        "code": shipPartner.business_code,
                        "gso_id": el.shipping_vendor_gso_id,
                        "name_extension": Boolean(el.name_extension) ? [el.name_extension] : []
                    }
                }
            })
        }

        let resApi = await AddvanceSettingAPI.addDistrictGSOCodeConersionList(param)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        }
        res.message = resApi.Message;
        return res
    }

    const onAddWardLists = async (item: AdministrativeUnitExtension[], shipPartner: ShippingPartnerWithAdministativeUnit) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "wards": item.map(el => {
                return {
                    "gso_id": el.gso_id,
                    "name": el.ship_vendor_administrative_name,
                    "ship_vendor":
                    {
                        "id": shipPartner.id,
                        "code": shipPartner.business_code,
                        "gso_id": el.shipping_vendor_gso_id,
                        "name_extension": Boolean(el.name_extension) ? [el.name_extension] : []
                    }
                }
            })
        }

        let resApi = await AddvanceSettingAPI.addWardGSOCodeConersionList(param)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        }
        res.message = resApi.Message;
        return res
    }

    return {
        data: data,
        isCreate: isCreate,
        fetching: fetching,
        onReFresh: onReFresh,
        setCreate: onCreate,
        onClearData: onClearData,
        onUpdateProvinceGSOCode: onUpdateProvinceGSOCode,
        onUpdateDistrictGSOCode: onUpdateDistrictGSOCode,
        onUpdateWardGSOCode: onUpdateWardGSOCode,
        onAddDistrictLists: onAddDistrictLists,
        onAddWardLists: onAddWardLists,
        onAddProvinceLists: onAddProvinceLists

    }
}