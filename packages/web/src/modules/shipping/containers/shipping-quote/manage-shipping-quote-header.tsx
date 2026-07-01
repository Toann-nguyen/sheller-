import { QUOTE_ACTION_TYPE, SHIPPING_INTERGRATE } from 'core-model';
import { useManagementShippingQuotesContext } from 'core-modules';
import { PackageSelectToHandOver } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonAdd, DatePickerCustom, IconBase, Toast } from 'web-components';
import { HandOverToShippingSModalScreen } from './modal-hand-over-quick/modal-hand-over-quick';
import { ModalWarningSelectMutipleShippingPartner } from './modal-waning-hand-over-mutiple-shippartner/modal-waning-select-many-shippartner';
interface IProps {
}

export const ManageShippingQuotesHeader = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const { filter, itemUpdate, onCallQuotingPrice, isCreateOrUpdate, dataShippingQuotes, onRefresh } = useManagementShippingQuotesContext()
    const [stateAction, setStateAction] = useState<string>(QUOTE_ACTION_TYPE.AUTO);
    const [isOpentModal, onOpentModal] = useState(false)
    const [isOpenHandOVerQick, setOpenHandOverQuick] = useState(false)
    const divRef = useRef<HTMLDivElement>(null)
    let labelButton = t('shipping_quote_automatic');
    // if (stateAction === QUOTE_ACTION_TYPE.MANUAL) {
    //     labelButton = t("shipping_quote_manual");
    // }
    if (stateAction === QUOTE_ACTION_TYPE.CREATE_HANH_OVER_BILL) {
        labelButton = t("fast_create_export_bill");
    }

    useEffect(() => {
        if (isCreateOrUpdate || itemUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreateOrUpdate, itemUpdate])

    const checkSelectCellNotForCallAutomatic = async () => {
        return dataShippingQuotes.dataPackage.some(el => el.shipping_partner_selected?.find(el => el.is_integrated == SHIPPING_INTERGRATE.NOT_INTERGRATED))
    }
    const checkSelectCellNotForCallManualy = async () => {
        return dataShippingQuotes.dataPackage.some(el => el.shipping_partner_selected?.find(el => el.is_integrated == SHIPPING_INTERGRATE.ALREADY_INTERGRATED))
    }

    const callQuotingPriceAutomatic = async () => {
        let check1 = await checkSelectCellNotForCallAutomatic()
        if (!check1) {
            dataShippingQuotes.isFetching = true
            showLoading()
            let res = await onCallQuotingPrice()
            if (res.status) {
                Toast(res.message || "", "success")
                dataShippingQuotes.partnerIdArray = []
            } else {
                Toast(res.message || "", "error")
            }
            setTimeout(() => {
                dataShippingQuotes.isFetching = false
            }, 2000);
            hideLoading()
        } else {
            Toast(t("please_chose_intergrated_cell"), "warning")
        }
    }

    const callQuotingPriceManually = async () => {
        let check1 = await checkSelectCellNotForCallManualy()
        if (!check1) {
            showLoading()
            let res = await onCallQuotingPrice()
            if (res.status) {
                Toast(t("call_prices_success"), "success")
                dataShippingQuotes.partnerIdArray = []
            } else {
                Toast(t("call_prices_fail"), "error")
            }
            hideLoading()
        } else {
            Toast(t("please_chose_not_intergrated_cell"), "warning")
        }
    }

    const createQuickHandOverPackage = () => {
        dataShippingQuotes.packageToHandOver = []
        dataShippingQuotes.dataPackage.forEach(pack => {
            pack.shipping_partner_selected?.forEach(partner => {
                let newItemToHandOver = new PackageSelectToHandOver()
                newItemToHandOver.shippingPartner = { ...partner }
                newItemToHandOver.packageSelected = [{ ...pack }]
                let findItemExist = dataShippingQuotes.packageToHandOver.find(el => el.shippingPartner?.id == partner.id)
                if (!findItemExist) {
                    dataShippingQuotes.packageToHandOver = [...dataShippingQuotes.packageToHandOver, newItemToHandOver]
                } else {
                    findItemExist.packageSelected = [...findItemExist.packageSelected, { ...pack }]
                }
            })
        })
        if (dataShippingQuotes.packageToHandOver.length > 1) {
            onOpentModal(true)
        } else {
            setOpenHandOverQuick(true)
        }
    }

    const onToggleAction = async () => {
        try {
            if (stateAction === QUOTE_ACTION_TYPE.AUTO) {
                callQuotingPriceAutomatic()
            }
            // if (stateAction === QUOTE_ACTION_TYPE.MANUAL) {
            //     callQuotingPriceManually()
            // }
            if (stateAction === QUOTE_ACTION_TYPE.CREATE_HANH_OVER_BILL) {
                createQuickHandOverPackage()
            }
        } catch (error) {
            console.log(error, "error")
        }
    }

    const onConfirmAndOpenQuickHandOver = (e, value?: PackageSelectToHandOver) => {
        if (value) {
            dataShippingQuotes.packageToHandOver = [value]
            onOpentModal(false)
            setOpenHandOverQuick(true)
        }
    }

    return (
        <div>
            {!isCreateOrUpdate &&
                <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('report_quote')}</span>
                    <div className='flex flex-row space-x-4 items-center'>
                        <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>
                            <div className='flex flex-row items-center space-x-1'>
                                <IconBase icon='detail-3' size={'16px'} />
                                <span className='text-md font-normal'>{t('date_import')}</span>
                            </div>
                            <DatePickerCustom
                                onChange={(start, end) => {
                                    filter!.start = start.format('DD-MM-YYYY');
                                    filter!.end = end.format('DD-MM-YYYY');
                                }}
                                startDate={moment(filter?.start, 'DD-MM-YYYY')}
                                endDate={moment(filter?.end, 'DD-MM-YYYY')}
                            />
                        </div>
                        <ButtonAdd
                            menus={[
                                {
                                    key: '1',
                                    icon: <IconBase icon='pricing-outline' size={'16px'} />,
                                    label: t('automatic'),
                                    onClick: () => {
                                        setStateAction(QUOTE_ACTION_TYPE.AUTO)
                                    }
                                },
                                // {
                                //     key: '2',
                                //     icon: <IconBase icon='pricing-outline' size={'16px'} />,
                                //     label: t('manual'),
                                //     onClick: () => {
                                //         setStateAction(QUOTE_ACTION_TYPE.MANUAL)
                                //     }
                                // },
                                {
                                    key: '3',
                                    icon: <IconBase icon='add-outline' size={'16px'} />,
                                    label: t('fast_create_export_bill'),
                                    onClick: () => {
                                        setStateAction(QUOTE_ACTION_TYPE.CREATE_HANH_OVER_BILL)
                                    }
                                },
                            ]}
                            iconLeft={"transportcost-outline"}
                            label={labelButton}
                            template='ActionBlueOutline'
                            onClick={onToggleAction}
                        />
                    </div>
                </div>
            }

            {isOpentModal && <ModalWarningSelectMutipleShippingPartner
                icon="warning"
                onCloseModal={onOpentModal}
                isOpenModal={isOpentModal}
                data={dataShippingQuotes.packageToHandOver}
                onCancel={() => { onOpentModal(false) }}
                onConfirm={(e, value?: PackageSelectToHandOver) => { onConfirmAndOpenQuickHandOver(e, value) }}
                message={
                    t("only_select_one", { shippingPartNerCount: dataShippingQuotes.packageToHandOver.length })                    // <Trans i18nKey="only_select_one">
                }
            />}
            {isOpenHandOVerQick && <HandOverToShippingSModalScreen
                onCloseModal={setOpenHandOverQuick}
                isOpenModal={isOpenHandOVerQick}
                data={dataShippingQuotes.packageToHandOver}
                onCancel={() => { setOpenHandOverQuick(false) }}
                onConfirm={(e, value?: PackageSelectToHandOver) => { onConfirmAndOpenQuickHandOver(e, value) }}
            />}
        </div>
    );
});
