import { Modal } from 'antd';
import classNames from 'classnames';
import { CURRENCY_MONEY } from 'core-assets';
import { currencyFormat, isNullOrEmpty } from 'core-common';
import { REFFERENCE_EXPENDITURE_TYPE } from 'core-model';
import { useExpenseBillDetailContext, useManagementExpenditureBillsContext } from 'core-modules';
import { ACCCOUNTING_CATEGORY_TYPE, ACCOUNTING_EXPENSE_CATEGORY_SYSTEM_DEFAULT, CategoryInBillDetail } from 'core-server';
import { observer } from 'mobx-react';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ItemContractAlocation } from 'src/modules/accountant/components/income-planning/item-contract-allocation';
import { ItemOrderAllocation } from 'src/modules/accountant/components/income-planning/item-order-allocation';
import { Colors } from 'web-assets';
import { hideLoading, showLoading, useWindowSize } from 'web-common';
import { ButtonBase, ButtonIcon, IconBase, Toast } from 'web-components';
import { DropdownSelectAccountingCategory } from 'web-container';
import "./modal-update-allocation.css";

interface IProps {
}

export const ModalUpdateAllocation = observer(forwardRef(({ }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "list" });
    const [openModal, setOpenModal] = useState<boolean>(false)
    const componentRef = useRef<any>();
    const { onRefresh } = useManagementExpenditureBillsContext()
    const { data, onUpdateAllocation, loading } = useExpenseBillDetailContext()
    const [width, height] = useWindowSize()

    const onCloseModal = () => {
        setOpenModal(false)
    }
    const onOpenModal = () => {
        setOpenModal(true)
    }

    const onCloseUpdate = () => {
        setOpenModal(false)
        onRefresh()
    }

    useEffect(() => {
        if (loading) {
            showLoading()
        } else {
            hideLoading()
        }
    }, [loading])

    useImperativeHandle(ref, () => ({
        componentRef,
        open: onOpenModal,
        close: onCloseModal,
    }))

    const addAllovation = (category?: any) => {
        let newAlocation = new CategoryInBillDetail()
        if (category) {
            newAlocation = { ...newAlocation, ...category }
        }
        data.billDetail?.category?.push(newAlocation)
    }
    const contractAllocation = (category?: any) => {
        let newAlocation = new CategoryInBillDetail()
        newAlocation.orderList = data.billDetail?.contract?.order ? data.billDetail?.contract?.order : []
        data.billDetail?.category?.push(newAlocation)
    }

    const removeAllocation = (value) => {
        data.billDetail!.category = data.billDetail?.category?.filter(el => el.uuid != value.uuid)
    }

    const validateAllocationToOrder = async () => {
        let pass = true
        data.billDetail!.errorSelectPaymentMethod = undefined
        data.billDetail!.errorAllocation = undefined
        data.billDetail!.errorAllocationAmountToOrder = undefined
        let totalAllocation = data.billDetail!.category?.reduce((total, item) => total + Number(item.amount), 0)
        if (data.billDetail!.payment_method_id == undefined) {
            data.billDetail!.errorSelectPaymentMethod = 'error_select_payment_method'
            pass = false
        }
        if (data.billDetail!.category?.length == 0) {
            data.billDetail!.errorAllocation = 'error_allocation'
            pass = false
        }
        if (totalAllocation != data.billDetail!.accounts_receipt) {
            data.billDetail!.errorAllocationAmountToOrder = 'error_allocation_amount_to_order'
            pass = false
        }
        return pass
    }

    const validateSubCategoryAmount = () => {
        let pass = true
        data.billDetail!.category?.forEach((item) => {
            item.errorAmount = undefined
            item.errorOrder = undefined
            item.errorAllocation = undefined
            item.errorTotalSubCateGory = undefined
            let totalSubCategory = item.subCategory?.reduce((total, subItem) => total + Number(subItem.amount), 0)
            if (isNullOrEmpty(item.amount)) {
                item.errorAmount = 'error_amount'
                pass = false
            }
            if (isNullOrEmpty(item.orderSelect?.id)) {
                item.errorOrder = 'error_order'
                pass = false
            }
            if (item.subCategory?.length == 0) {
                item.errorAllocation = 'error_allocation'
                pass = false
            }
            if (totalSubCategory != Number(item.amount)) {
                item.errorTotalSubCateGory = 'error_total_sub_category'
                pass = false
            }
        })
        return pass
    }

    const validateAllocationToContract = async () => {
        let pass = true
        data.billDetail!.errorSelectPaymentMethod = undefined
        data.billDetail!.errorAllocation = undefined
        data.billDetail!.errorAllocationAmountToContract = undefined
        let totalAllocation = data.billDetail!.category?.reduce((total, item) => total + Number(item.amount), 0)
        if (data.billDetail!.category?.length == 0) {
            data.billDetail!.errorAllocation = 'error_allocation'
            pass = false
        }
        if (totalAllocation != data.billDetail!.accounts_receipt) {
            data.billDetail!.errorAllocationAmountToContract = 'error_allocation_amount_to_contract'
            pass = false
        }
        if (!validateSubCategoryAmount()) {
            pass = false
        }
        return pass
    }

    const validateOrder = async () => {
        let pass = true
        pass = await validateAllocationToOrder()
        return pass
    }

    const validateContract = async () => {
        let pass = true
        pass = await validateAllocationToContract()
        return pass
    }


    const validatorAllocation = async () => {
        let pass = true
        if (data.billDetail?.expense_type === REFFERENCE_EXPENDITURE_TYPE.ORDER || data.billDetail?.expense_type === REFFERENCE_EXPENDITURE_TYPE.OTHER) {
            pass = await validateOrder()
        }
        if (data.billDetail?.expense_type === REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
            pass = await validateContract()
        }
        return pass
    }

    const onUpdateAllocationBill = async () => {
        try {
            let pass = await validatorAllocation()
            if (pass) {
                showLoading()
                let res = await onUpdateAllocation()
                if (res.status) {
                    Toast(res.message || "", "success")
                    onCloseUpdate()
                } else {
                    Toast(res.message || "", "error")
                }
                hideLoading()
            }
        } catch (error) {
            hideLoading()
            console.log(error)
        }
    }


    const returnCategoriesParentId = () => {
        return ACCOUNTING_EXPENSE_CATEGORY_SYSTEM_DEFAULT.EXPENSE
    }


    return (
        <Modal
            className='modal-update-allocation'
            closable={false}
            // width={"400px"}
            footer={null}
            open={openModal} >
            <div className='h-[500px] min-w-[400px] flex flex-col'>
                <div className='flex flex-row justify-between items-center p-2 border-b border-gray-100'>
                    <span className='text-llg font-medium'>{t("detail_print_bill")}: {data.billDetail?.code}</span>
                    <ButtonIcon
                        size='xs'
                        icon='close-outline'
                        onClick={() => onCloseModal()}
                    />
                </div>
                <div className='w-full h-full overflow-y-auto flex flex-col p-3'>
                    <div className="text-md font-medium">{t("revenue_allocation")}</div>
                    <div className="w-1/2 flex flex-row justify-between bg-gray-50 p-2 mt-2">
                        <span className="text-lmd">{CURRENCY_MONEY.VND}</span>
                        <span className="text-lmd">{currencyFormat(Number(data.billDetail?.accounts_receipt))}</span>
                    </div>
                    <div className="flex flex-col pl-2">
                        {data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.CONTRACT && data.billDetail.category?.map((item, index) => (
                            <div className="flex flex-row text-lmd" key={index}>
                                <ItemContractAlocation
                                    index={index}
                                    lastIndex={data.billDetail?.category && data.billDetail?.category!.length - 1}
                                    type={ACCCOUNTING_CATEGORY_TYPE.EXPENSE}
                                    categoryParentId={returnCategoriesParentId()}
                                    excludeIds={data.billDetail?.category?.map(x => x.orderSelect?.id!) || []}
                                    onRemove={(value) => removeAllocation(value)}
                                    item={item} />
                            </div>
                        ))}
                        {(data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.OTHER || data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.ORDER) && data.billDetail?.category?.map((item, index) => (
                            <div className="flex flex-row text-lmd" key={index}>
                                <div className="flex flex-col">
                                    <div className="w-5  border-l border-b flex-1 border-gray-200 ">
                                    </div>
                                    <div className={classNames("w-5 flex-1 border-gray-200",
                                        { "border-l": index != (data.billDetail!.category!.length - 1) },
                                        { "border-none": index == (data.billDetail!.category!.length - 1) }
                                    )}>
                                    </div>
                                </div>
                                <div className="pt-2">
                                    <ItemOrderAllocation
                                        categoryParentId={returnCategoriesParentId()}
                                        onRemove={(value) => removeAllocation(value)}
                                        item={item} />
                                </div>
                            </div>
                        ))}
                    </div>
                    {data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.CONTRACT && data.billDetail.category?.length != data.billDetail.contract?.order?.length && <div
                        onClick={() => {
                            contractAllocation()
                        }}
                        className="cursor-pointer flex flex-row items-center space-x-2 py-2">
                        <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                        <span className="text-lmd text-blue-400">{t("add_allocation")}</span>
                    </div>}
                    {(data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.OTHER || data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.ORDER) &&
                        <div className='py-2'>
                            <DropdownSelectAccountingCategory
                                categoryParentId={returnCategoriesParentId()}
                                exclude_ids={data.billDetail.category?.map(x => x.id!) || []}
                                type={ACCCOUNTING_CATEGORY_TYPE.EXPENSE}
                                showButtonAdd={true}
                                onSelect={(category) => addAllovation(category)}
                            />
                        </div>
                    }
                    {data?.billDetail?.errorAllocation && <span className="text-red-500 text-md">{t(data?.billDetail.errorAllocation)}</span>}
                    {data?.billDetail?.errorAllocationAmountToOrder && <span className="text-red-500 text-md">{t(data?.billDetail.errorAllocationAmountToOrder)}</span>}
                    {data?.billDetail?.errorAllocationAmountToContract && <span className="text-red-500 text-md">{t(data?.billDetail.errorAllocationAmountToContract)}</span>}
                </div>
                <div className="flex flex-row p-2 justify-end space-x-2 border-t border-gray-100">
                    <ButtonBase
                        template="ActionBase"
                        label={t("close1")!}
                        onClick={() => onCloseModal()}
                        size="xs"
                    />
                    <ButtonBase
                        template="ActionBlue"
                        iconLeft='complete-outline'
                        label={t("save")!}
                        onClick={() => onUpdateAllocationBill()}
                        size="xs"
                    />
                </div>
            </div>
        </Modal >
    )
}));
