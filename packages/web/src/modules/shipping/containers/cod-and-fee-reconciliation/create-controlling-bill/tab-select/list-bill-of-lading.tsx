import { isNullOrEmpty } from "core-common";
import { ACTION_RECONCILIATION_TYPE, FEE_CHECK_BILL_STATUS } from "core-model";
import { CheckSheetBillOfLadingsContext, CheckSheetBillOfLadingsProvider, useCreateControllingBillsContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemBillOfLadingViewOnlyStep1 } from "src/modules/shipping/components/fee-and-cod-reconciliation/bill-of-lading-item/item-bill-of-lading-infor-view-only-strp1";
import { ItemBillOfLadingViewOnlyStep2 } from "src/modules/shipping/components/fee-and-cod-reconciliation/bill-of-lading-item/item-bill-of-lading-infor-view-only-strp2";
import { ItemOrderWithBillOfLadingStep1 } from "src/modules/shipping/components/fee-and-cod-reconciliation/bill-of-lading-item/item-order-with-bill-of-lading-step1";
import { ItemOrderWithBillOfLadingStep2 } from "src/modules/shipping/components/fee-and-cod-reconciliation/bill-of-lading-item/item-order-with-bill-of-lading-step2";
import { ShowEmtyItem } from "./show-emty-item";
import { ToolbarBillOfLadingCheck } from "./toolbar-bill-of-lading-check";
import { ToolbarSelectTranportOrder } from "./toolbar-select-transport-order";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListBillOfLading = observer(({ checkValidateCallBack }: Iprops) => {
    const { data } = useCreateControllingBillsContext();
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });

    let dataView
    if (data.isShowOrderTreeView) {
        dataView = data.dataOrder
    } else {
        dataView = data.dataBillOfLading
    }

    const checkStep1 = async () => {
        let isCheck = true
        data.errorEmtyBillOfLading = undefined
        if (data.dataOrder && data.dataOrder.length > 0) {
            data.dataOrder.forEach(el => {
                el.bill_of_lading.forEach(bill => {
                    bill.errorFullfill = undefined
                    if (
                        isNullOrEmpty(bill.ship_vendor_specification_name) ||
                        isNullOrEmpty(bill.ship_vendor_long) ||
                        isNullOrEmpty(bill.ship_vendor_height) ||
                        isNullOrEmpty(bill.ship_vendor_width) ||
                        isNullOrEmpty(bill.ship_vendor_weight) ||
                        isNullOrEmpty(bill.ship_vendor_fee) ||
                        bill.ship_vendor_pack_characteristic?.length == 0
                    ) {
                        bill.errorFullfill = "error_fullfill_ship_vendor_info"
                        isCheck = false
                    }
                })
            })
        }
        return isCheck
    }

    const checkStep2 = async () => {
        let isCheck = true
        data.dataOrder.forEach(el => {
            el.bill_of_lading.forEach(bill => {
                bill.errorContrllingAction = undefined
                if (bill.controlling_results_status == ACTION_RECONCILIATION_TYPE.DEFAULT ||
                    bill.controlling_results_status == ACTION_RECONCILIATION_TYPE.CHECK_PACKING_STATUS_NEED_TO_EXCHANGE) {
                    bill.errorContrllingAction = "error_contrlling_action"
                    isCheck = false
                }
            })
        })
        return isCheck
    }

    const onCheck = async () => {
        if (data.step == FEE_CHECK_BILL_STATUS.STATUS_NEW) {
            return await checkStep1();
        }
        if (data.step == FEE_CHECK_BILL_STATUS.STATUS_CONTROLING) {
            return await checkStep2();
        }
        return false
    }

    useEffect(() => {
        checkValidateCallBack && checkValidateCallBack(onCheck)
    }, [data.step])


    const renderItem = (step, item, index) => {
        if (step == FEE_CHECK_BILL_STATUS.STATUS_NEW) {
            return <ItemOrderWithBillOfLadingStep1 key={index} item={item} index={index} />
        }
        if (step == FEE_CHECK_BILL_STATUS.STATUS_CONTROLING) {
            return <ItemOrderWithBillOfLadingStep2 key={index} item={item} index={index} />
        }
        if (step == FEE_CHECK_BILL_STATUS.STATUS_FINISHED) {
            return <ItemOrderWithBillOfLadingStep2 key={index} item={item} index={index} />
        }
        return null
    }
    {/* <ItemBillOfLadingViewOnly item={item} key={item.package_id} */ }
    const renderBillOfLading = (step, item, index) => {
        if (step == FEE_CHECK_BILL_STATUS.STATUS_NEW) {
            return <ItemBillOfLadingViewOnlyStep1 key={index} item={item} />
        }
        if (step == FEE_CHECK_BILL_STATUS.STATUS_CONTROLING) {
            return <ItemBillOfLadingViewOnlyStep2 key={index} item={item} />
        }
        if (step == FEE_CHECK_BILL_STATUS.STATUS_FINISHED) {
            return <ItemBillOfLadingViewOnlyStep2 key={index} item={item} />
        }
        return null
    }

    console.log(dataView)
    return (
        <div className="w-full h-full flex flex-col">
            <CheckSheetBillOfLadingsProvider data={dataView}>
                <BaseListLocal
                    context={CheckSheetBillOfLadingsContext}
                    createItem={<ShowEmtyItem />}
                    renderToolbar={data.step === 1 && <ToolbarSelectTranportOrder context={CheckSheetBillOfLadingsContext} />}
                    headerTable={data.step === 2 && data.isShowOrderTreeView && <ToolbarBillOfLadingCheck />}
                    renderItem={(item, index) => {
                        if (data.isShowOrderTreeView) {
                            return renderItem(data.step, item, index)
                        } else {
                            return renderBillOfLading(data.step, item, index)
                        }
                    }}
                    label={t('list_bill_of_lading') || ''}
                />
            </CheckSheetBillOfLadingsProvider>
        </div>
    )
})