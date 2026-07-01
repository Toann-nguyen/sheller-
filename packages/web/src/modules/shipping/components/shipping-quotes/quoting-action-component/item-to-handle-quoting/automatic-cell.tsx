import classNames from "classnames";
import { currencyFormat } from "core-common";
import { PACKAGE_CALL_AUTO_PRORESS_STATUS } from "core-model";
import { useManagementShippingQuotesContext } from "core-modules";
import { PackageTransportModelExtend, ShippingPartnerExtend, TranportEstimateFee } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { Toast } from "web-components";


interface Iprops {
    shippingPartner: ShippingPartnerExtend
    packageItem: PackageTransportModelExtend
}

export const InputCellAutoMatic = observer(({ shippingPartner, packageItem }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });
    const { dataShippingQuotes, onUpdateQuotingPrice } = useManagementShippingQuotesContext()
    const [pauseContinue, setContinue] = useState(false)

    const checkAllPackageHasShipPartner = () => {
        return dataShippingQuotes.dataPackage.every(el => el.shipping_partner_selected?.includes(shippingPartner))
    }

    const toggleBorder = (pack: PackageTransportModelExtend, shipPartner) => {
        let foundPackage = dataShippingQuotes.dataPackage.find(el => el.id == pack.id)
        if (foundPackage) {
            if (foundPackage.shipping_partner_selected?.includes(shipPartner)) {
                foundPackage.shipping_partner_selected = foundPackage.shipping_partner_selected.filter(el => el.id != shipPartner.id)
                if (!checkAllPackageHasShipPartner()) {
                    dataShippingQuotes.partnerIdArray = dataShippingQuotes.partnerIdArray.filter(el => el != shipPartner.id)
                }
                if (checkAllPackageHasShipPartner()) {
                    dataShippingQuotes.partnerIdArray = [...dataShippingQuotes.partnerIdArray || [], shipPartner.id!]
                }
            } else {
                foundPackage.shipping_partner_selected = [...foundPackage.shipping_partner_selected || [], shipPartner!]
                if (!checkAllPackageHasShipPartner()) {
                    dataShippingQuotes.partnerIdArray = dataShippingQuotes.partnerIdArray.filter(el => el != shipPartner.id)
                }
                if (checkAllPackageHasShipPartner()) {
                    dataShippingQuotes.partnerIdArray = [...dataShippingQuotes.partnerIdArray || [], shipPartner.id!]
                }
            }
        }
    }

    const checkAndShowQuoteFee = (pack: PackageTransportModelExtend, shipVendor: ShippingPartnerExtend) => {
        let listFeeCallComplete = pack.transport_estimate_fees?.filter(el => el.ship_vendor_id == shipVendor.id)
        let statusActionIsCalling = [
            PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_IN_WAITING,
            PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_IS_TAKING,
            PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_REFUND,
            PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_REFRESH,
        ]

        let stillCallingPrice = listFeeCallComplete.some(el => statusActionIsCalling.includes(el.transport_schedule_status!))
        if (!stillCallingPrice) {
            return true
        } else {
            return false
        }
    }

    const checkPackageAlreadyCallPrice = (pack: PackageTransportModelExtend, shipVendor: ShippingPartnerExtend) => {
        let packageHasQuoteFromVendor = pack.transport_estimate_fees?.find(el => el.ship_vendor_id == shipVendor.id)
        if (packageHasQuoteFromVendor) {
            return true
        } else {
            return false
        }
    }

    const checkPriceInput = async () => {
        let pass: {
            status?: boolean,
            message?: string,
        } = {
            status: true,
            message: ""
        }
        let shipingToUpdatePrice = packageItem.transport_estimate_fees?.find(el => el.ship_vendor_id == shippingPartner.id)
        if (shipingToUpdatePrice) {
            if (shipingToUpdatePrice?.total_fee == "0" || shipingToUpdatePrice?.total_fee == null || shipingToUpdatePrice?.total_fee == undefined) {
                pass.status = false;
                pass.message = "error_input_fee"
            }
        } else {
            pass.status = false;
            pass.message = "error_input_fee"
        }
        return pass
    }


    const onUpdateShippingFee = async (item: PackageTransportModelExtend, feeObejct: TranportEstimateFee) => {
        let check1 = await checkPriceInput()
        if (check1.status) {
            showLoading()
            let res = await onUpdateQuotingPrice(item, feeObejct);
            if (res.status) {
                Toast(t('update_inventory_warehouse_success') || '', 'success');
            } else {
                Toast(t("update_inventory_warehouse_failed") || '', 'error');
            }
            hideLoading()
        } else {
            Toast(t(check1.message || "") || '', 'error');
        }
    }

    const onValue = (pack: PackageTransportModelExtend, shipVendor: ShippingPartnerExtend) => {
        let value: any = ""
        let listFeeCallComplete = pack.transport_estimate_fees?.filter(el => el.ship_vendor_id == shipVendor.id && el.transport_schedule_status == PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_FINISHED)
        if (listFeeCallComplete && listFeeCallComplete.length > 0) {
            let theLastestQuoteItem = listFeeCallComplete?.sort((a, b) => moment(b.created_at).valueOf() - moment(a.created_at).valueOf())[0]
            value = theLastestQuoteItem.total_fee
        }
        if (value == "" || value == null || value == undefined) {
            return null
        }
        return <span>{currencyFormat(Number(value))}</span>
    }

    const onChangeQty = (value) => {
        let shipingToUpdatePrice = packageItem.transport_estimate_fees?.find(el => el.ship_vendor_id == shippingPartner.id)
        if (shipingToUpdatePrice) {
            if (!isNaN(value)) {
                shipingToUpdatePrice!.total_fee = value
            } else {
                shipingToUpdatePrice!.total_fee = "0"
            }
        }
    }

    const handleBlurUpdate = () => {
        let findFeeObject = packageItem.transport_estimate_fees?.find(el => el.ship_vendor_id == shippingPartner.id)
        if (findFeeObject) {
            onUpdateShippingFee(packageItem, findFeeObject)
        }
    }

    useEffect(() => {
        let time = setTimeout(() => {
            setContinue(true)
        }, 2000)
        return () => {
            clearTimeout(time)
        }
    }, [])

    return (
        <div
            onClick={() => {
                toggleBorder(packageItem, shippingPartner)
            }}
            className={classNames(
                "cursor-pointer flex flex-row w-full px-3 py-2 0 space-x-3 justify-center items-center   h-[66px]",
                { "border-gray-100 border-r border-b": !packageItem?.shipping_partner_selected?.includes(shippingPartner!) },
                { "border border-blue-600": packageItem?.shipping_partner_selected?.includes(shippingPartner!) },
            )}>
            {
                checkPackageAlreadyCallPrice(packageItem, shippingPartner) ?
                    Boolean(checkAndShowQuoteFee(packageItem, shippingPartner)) ?
                        // <input
                        //     onBlur={() => handleBlurUpdate()}
                        //     onClick={(e) => e.stopPropagation()}
                        //     value={currencyFormat(Number(onValue()))}
                        //     onChange={(e) => onChangeQty(currencyFormatToInt(e.target.value))}
                        //     placeholder=""
                        //     className="outline-none w-full border-b text-right bg-transparent"
                        // />
                        onValue(packageItem, shippingPartner)
                        :
                        <div className="flex flex-row items-center space-x-2">
                            <img src="/images/loadinggif.gif"
                                className="w-7 h-7"
                            />
                            <span>    {t("not_has_quoting_price")}</span>
                        </div>
                    : null
            }
        </div>
    )
})



