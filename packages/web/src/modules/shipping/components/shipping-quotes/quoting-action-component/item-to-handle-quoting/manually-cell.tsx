import classNames from "classnames";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { SHIPPING_INTERGRATE } from "core-model";
import { useManagementShippingQuotesContext } from "core-modules";
import { PackageTransportModelExtend, ShippingPartnerExtend, TranportEstimateFee } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { Toast } from "web-components";
import { InputEditing } from "./input-edditting";

interface Iprops {
    shippingPartner: ShippingPartnerExtend
    packageItem: PackageTransportModelExtend
    index?: number
}

export const InputCellManual = observer(({ shippingPartner, packageItem, index }: Iprops) => {
    const { dataShippingQuotes, onUpdateQuotingPrice, onCallQuotingPrice } = useManagementShippingQuotesContext()
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });

    const toggleBorder = (pack: PackageTransportModelExtend, shipPartner) => {
        let foundPackage = dataShippingQuotes.dataPackage.find(el => el.id == pack.id)
        let allPackageSelect = dataShippingQuotes.dataPackage.every(el => el.shipping_partner_selected?.includes(shippingPartner))
        if (foundPackage) {
            if (foundPackage.shipping_partner_selected?.includes(shipPartner)) {
                foundPackage.shipping_partner_selected = foundPackage.shipping_partner_selected.filter(el => el.id != shipPartner.id)
                if (!allPackageSelect) {
                    dataShippingQuotes.partnerIdArray = dataShippingQuotes.partnerIdArray.filter(el => el != shipPartner.id)
                }
                if (allPackageSelect) {
                    dataShippingQuotes.partnerIdArray = [...dataShippingQuotes.partnerIdArray || [], shipPartner.id!]
                }
            } else {
                foundPackage.shipping_partner_selected = [...foundPackage.shipping_partner_selected || [], shipPartner!]
                if (!allPackageSelect) {
                    dataShippingQuotes.partnerIdArray = dataShippingQuotes.partnerIdArray.filter(el => el != shipPartner.id)
                }
                if (allPackageSelect) {
                    dataShippingQuotes.partnerIdArray = [...dataShippingQuotes.partnerIdArray || [], shipPartner.id!]
                }
            }
        }
    }

    const checkPriceInput = async (fee?: string) => {
        let pass: { status?: boolean, message: string } = { status: true, message: "" }
        if (fee == null || fee == undefined || fee == "") {
            pass.status = false;
            pass.message = t("error_input_fee")
        }
        return pass
    }
    const checkSelectCellNotForCallManualy = async () => {
        return dataShippingQuotes.dataPackage.some(el => el.shipping_partner_selected?.find(el => el.is_integrated == SHIPPING_INTERGRATE.ALREADY_INTERGRATED))
    }

    const onUpdateShippingFee = async (item: PackageTransportModelExtend, feeObejct: TranportEstimateFee) => {
        let check1 = await checkPriceInput(feeObejct.total_fee)
        if (check1.status) {
            showLoading()
            let res = await onUpdateQuotingPrice(item, feeObejct);
            if (res.status) {
                Toast(res.message || '', 'success');
            } else {
                Toast(res.message || '', 'error');
            }
            hideLoading()
        } else {
            Toast(t(check1.message || "") || '', 'error');
        }
    }
    const callQuotingPriceManually = async () => {
        let check1 = await checkPriceInput(shippingPartner.fee)
        if (check1.status) {
            showLoading()
            let res = await onCallQuotingPrice()
            if (res.status) {
                Toast(res.message || "", "success")
                shippingPartner.fee = ""
            } else {
                Toast(res.message || "", "error")
            }
            hideLoading()
        } else {
            Toast(check1.message || '', 'error');
        }

    }

    const onValue = () => {
        let value: undefined | string = undefined
        let foundPack = dataShippingQuotes.dataPackage?.find(el => el.id == packageItem.id)
        if (foundPack) {
            let shipingToUpdatePrice = foundPack.transport_estimate_fees?.find(el => el.ship_vendor_id == shippingPartner.id)
            if (shipingToUpdatePrice?.total_fee == null || shipingToUpdatePrice?.total_fee == undefined) {
                value = ""
            } else {
                value = Number(shipingToUpdatePrice?.total_fee).toString()
            }
        }
        return value
    }

    const onInputPrice = (value) => {
        let shipingToUpdatePrice = packageItem.transport_estimate_fees?.find(el => el.ship_vendor_id == shippingPartner.id)
        if (shipingToUpdatePrice) {
            if (isNaN(value)) {
                shipingToUpdatePrice!.total_fee = "0"
            }
            if (!isNaN(value)) {
                shipingToUpdatePrice!.total_fee = (value).toString()
            }
        }
    }
    const onChnagePartnerPrice = (value) => {
        if (isNaN(value)) {
            shippingPartner.fee = ""
        }
        if (!isNaN(value)) {
            shippingPartner.fee = (value).toString()
        }
    }

    const handleBlurUpdate = () => {
        let feeObject = packageItem.transport_estimate_fees?.find(el => el.ship_vendor_id == shippingPartner.id)
        if (Number(feeObject?.feeToCampare) == Number(feeObject?.total_fee)) return
        onUpdateShippingFee(packageItem, feeObject || {})
    }

    const checkPackageAlreadyCallPrice = (pack: PackageTransportModelExtend, shipVendor: ShippingPartnerExtend) => {
        let packageHasQuoteFromVendor = pack.transport_estimate_fees?.find(el => el.ship_vendor_id == shipVendor.id)
        if (packageHasQuoteFromVendor) {
            return true
        } else {
            return false
        }
    }

    const onChoseCell = () => {
        return packageItem?.shipping_partner_selected?.includes(shippingPartner!)
    }

    return (
        <>
            {(checkPackageAlreadyCallPrice(packageItem, shippingPartner)) ?
                <div
                    onClick={() => {
                        toggleBorder(packageItem, shippingPartner)
                    }}
                    className={classNames(
                        "group cursor-pointer flex flex-row w-full px-3 py-2 0 space-x-3 justify-center items-center   h-[66px]",
                        { "border-gray-100 border-r border-b": !onChoseCell() },
                        { "border border-blue-600": onChoseCell() },
                    )}>
                    <div
                        onClick={e => onChoseCell() ? e.stopPropagation() : null}>
                        <InputEditing
                            onBlur={() => handleBlurUpdate()}
                            value={(currencyFormat(onValue()))}
                            onChange={(value) => onInputPrice(currencyFormatToInt((value)))}
                            className="text-right"
                        />
                    </div>
                </div>
                :
                <div
                    onClick={() => {
                        toggleBorder(packageItem, shippingPartner)
                    }}
                    className={classNames(
                        "group cursor-pointer flex flex-row w-full px-3 py-2 0 space-x-3 justify-center items-center   h-[66px]",
                        { "border-gray-100 border-r border-b": !onChoseCell() },
                        { "border border-blue-600": onChoseCell() },
                    )}>
                    {onChoseCell() &&
                        <div onClick={e => e.stopPropagation()}>
                            <InputEditing
                                onBlur={() => callQuotingPriceManually()}
                                value={(shippingPartner.fee)}
                                onChange={(value) => onChnagePartnerPrice(((value)))}
                                className="text-right"
                            />
                        </div>
                    }
                </div>
            }
        </>
    )
})