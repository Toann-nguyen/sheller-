import { isNullOrEmpty } from "core-common"
import { useGeographyCodeOcnvertionContext } from "core-modules"
import { GeographyConvertObject, ShippingPartnerWithAdministativeUnit } from "core-server"
import { observer } from "mobx-react"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { hideLoading, showLoading } from "web-common"
import { Toast } from "web-components"


interface Iprops {
    shippingPartner: ShippingPartnerWithAdministativeUnit
    item: GeographyConvertObject
}

export const InputCell = observer(({ shippingPartner, item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
    const [shipVendor, _] = useState(new ShippingPartnerWithAdministativeUnit())
    const {
        data,
        onUpdateProvinceGSOCode,
        onUpdateDistrictGSOCode,
        onUpdateWardGSOCode
    } = useGeographyCodeOcnvertionContext()

    useEffect(() => {
        shipVendor.id = shippingPartner.id,
        shipVendor.business_code = shippingPartner.business_code,
        shipVendor.name_extension = shippingPartner.name_extension ?? []
    }, [shippingPartner])

    const checkUseImput = async (shipParty: ShippingPartnerWithAdministativeUnit) => {
        let pass = true
        let message = ""
        if (isNullOrEmpty(shipParty.gso_id)) {
            pass = false
            message = "error_code_emty"
        }
        return { pass, message }
    }

    const updateNation = async (geography: GeographyConvertObject, shipParty: ShippingPartnerWithAdministativeUnit) => {
    }
    const updateProvince = async (geography: GeographyConvertObject, shipParty: ShippingPartnerWithAdministativeUnit) => {
        try {
            showLoading()
            let { pass, message } = await checkUseImput(shipParty)
            if (pass) {
                let res = await onUpdateProvinceGSOCode(geography, shipParty);
                if (res.status) {
                    Toast(t('update_success') || '', 'success');
                } else {
                    Toast(res.message || '', 'error');
                }
            } else {
                Toast(t(message) || '', 'error');
            }
            hideLoading()
        } catch (error) {

        }
    }
    const updateDistrict = async (geography: GeographyConvertObject, shipParty: ShippingPartnerWithAdministativeUnit) => {
        try {
            showLoading()
            let { pass, message } = await checkUseImput(shipParty)
            if (pass) {
                let res = await onUpdateDistrictGSOCode(geography, shipParty);
                if (res.status) {
                    Toast(t('update_success') || '', 'success');
                } else {
                    Toast(res.message || '', 'error');
                }
            } else {
                Toast(t(message) || '', 'error');
            }
            hideLoading()
        } catch (error) {

        }
    }
    const updateWard = async (geography: GeographyConvertObject, shipParty: ShippingPartnerWithAdministativeUnit) => {
        try {
            showLoading()
            let { pass, message } = await checkUseImput(shipParty)
            if (pass) {
                let res = await onUpdateWardGSOCode(geography, shipParty);
                if (res.status) {
                    Toast(t('update_success') || '', 'success');
                } else {
                    Toast(res.message || '', 'error');
                }
            } else {
                Toast(t(message) || '', 'error');
            }
            hideLoading()
        } catch (error) {

        }
    }

    const onUpdate = async (geography: GeographyConvertObject, shipParty: ShippingPartnerWithAdministativeUnit) => {
        try {
            if (data.viewActveType == "nation") {
              await  updateNation(geography, shipParty)
            }
            if (data.viewActveType == "province") {
                await updateProvince(geography, shipParty)
            }
            if (data.viewActveType == "district") {
                await updateDistrict(geography, shipParty)
            }
            if (data.viewActveType == "ward") {
                await updateWard(geography, shipParty)
            }
        } catch (error) {
            console.log(error)
        }
    }

    const onValue = (item: GeographyConvertObject) => {
        let value: string = ''
        let foundVendor = item.ship_vendors?.find(el => el.id == shippingPartner.id)
        if (foundVendor) {
            value = foundVendor.gso_id || ""
        }
        return value
    }

    const onChangeText = (item: GeographyConvertObject, value) => {
        let foundVendor = item.ship_vendors?.find(el => el.id == shippingPartner.id)
        if (foundVendor) {
            foundVendor.gso_id = value || ""
        }
    }

    const checkHasShipVendor = () => {
        let foundVendor = item.ship_vendors?.find(el => el.code == shippingPartner.business_code)
        return Boolean(foundVendor)
    }

    const handleBlurUpdate = async (item: GeographyConvertObject, shipParty: ShippingPartnerWithAdministativeUnit) => {
        let foundVendor = item.ship_vendors?.find(el => el.id == shippingPartner.id)
        if (foundVendor) {
            shipParty.gso_id = foundVendor.gso_id
            shipParty.name_extension = foundVendor.name_extension
            onUpdate(item, shipParty)
        }
    }

    return (
        <>
            {checkHasShipVendor() ?
                <input
                    onBlur={() => handleBlurUpdate(item, shippingPartner)}
                    className="min-w-[120px] outline-none text-center h-[40px] border-b border-r border-gray-100"
                    value={onValue(item)}
                    onChange={(e) => {
                        onChangeText(item, e.target.value)
                    }}
                />
                :
                <input
                    onBlur={() => onUpdate(item, shipVendor)}
                    className="min-w-[120px] outline-none text-center h-[40px] border-b border-r border-gray-100"
                    value={shipVendor.gso_id || ""}
                    onChange={(e) => {
                        shipVendor.gso_id = e.target.value
                    }}
                />
            }
        </>
    )
})