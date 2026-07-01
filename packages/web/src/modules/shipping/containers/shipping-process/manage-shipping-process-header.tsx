import { useManagementShippingProcessContext } from 'core-modules';
import { PackageSelectToHandOver } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonAdd, DatePickerCustom, IconBase } from 'web-components';
import { HandOverToShippingSModalScreen } from '../shipping-quote/modal-hand-over-quick/modal-hand-over-quick';
import { ModalWarningSelectMutipleShippingPartner } from '../shipping-quote/modal-waning-hand-over-mutiple-shippartner/modal-waning-select-many-shippartner';
import { ModalUploadTransportBillAndStatus } from './modal-upload-transport-infor/upload-transport-bill-and-status';
interface IProps {
}

export const ManageShippingProcessHeader = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const { filter, itemUpdate, setCreateOrUpdate, dataShippingProcess, isCreateOrUpdate } = useManagementShippingProcessContext()
    const divRef = useRef<HTMLDivElement>(null)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isOpenCheckDuplicate, onOpenCheckDuplicate] = useState(false)
    const [isOpenHandOVerQick, setOpenHandOverQuick] = useState(false)
    const [stateAction, setStateAction] = useState<"upload_excel" | "handover_quick">("upload_excel");
    let labelButton = t('update_bill_of_lading');
    if (stateAction === "handover_quick") {
        labelButton = t("fast_create_export_bill");
    }
    useEffect(() => {
        if (isCreateOrUpdate || itemUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreateOrUpdate, itemUpdate])


    const onToggleAction = async () => {
        try {
            if (stateAction === "upload_excel") {
                setIsModalOpen(true)
            }
            if (stateAction === "handover_quick") {
                // console.log("click1")

                createQuickHandOverPackage()
            }
        } catch (error) {
            console.log(error, "error")
        }
    }

    const createQuickHandOverPackage = () => {
        let packageToHandOver: PackageSelectToHandOver[] = []
        dataShippingProcess.dataPackage.filter(el => el.isCheck == true).forEach(pack => {
            let findItemExist = packageToHandOver.find(el => el.shippingPartner?.id == pack.ship_vendor?.id)
            if (!findItemExist) {
                packageToHandOver = [...packageToHandOver, { shippingPartner: pack.ship_vendor, packageSelected: [pack] }]
            } else {
                findItemExist.packageSelected = [...findItemExist.packageSelected, pack]
            }
        })
        console.log(dataShippingProcess.dataPackage, "handover")
        if (packageToHandOver.length == 0) return
        dataShippingProcess.packageToHandOver = packageToHandOver
        if (dataShippingProcess.packageToHandOver.length > 1) {
            onOpenCheckDuplicate(true)
        } else {
            setOpenHandOverQuick(true)
        }
    }

    const onConfirmAndOpenQuickHandOver = (e, value?: PackageSelectToHandOver) => {
        if (value) {
            dataShippingProcess.packageToHandOver = [value]
            onOpenCheckDuplicate(false)
            setOpenHandOverQuick(true)
        }
    }
    return (
        <div>
            {!isCreateOrUpdate &&
                <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('tranport')}</span>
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
                                startDate={moment(filter!.start, 'DD-MM-YYYY')}
                                endDate={moment(filter!.end, 'DD-MM-YYYY')}
                            />
                        </div>
                        <ButtonAdd
                            menus={[
                                {
                                    key: '1',
                                    icon: <IconBase icon='upload-outline' size={'16px'} />,
                                    label: t('update_bill_file'),
                                    onClick: () => {
                                        setStateAction("upload_excel")
                                    }
                                },
                                // {
                                //     key: '2',
                                //     icon: <IconBase icon='add-outline' size={'16px'} />,
                                //     label: t('fast_create_export_bill'),
                                //     onClick: () => {
                                //         setStateAction("handover_quick")
                                //     }
                                // },
                            ]}
                            iconLeft={"transportcost-outline"}
                            label={labelButton}
                            template='ActionBlueOutline'
                            onClick={onToggleAction}
                        />
                    </div>
                </div>
            }
            <ModalUploadTransportBillAndStatus
                isOpenModal={isModalOpen}
                onCloseModal={setIsModalOpen}
                item={{}}
            />


            {isOpenCheckDuplicate && <ModalWarningSelectMutipleShippingPartner
                icon="warning"
                onCloseModal={onOpenCheckDuplicate}
                isOpenModal={isOpenCheckDuplicate}
                data={dataShippingProcess.packageToHandOver}
                onCancel={() => { onOpenCheckDuplicate(false) }}
                onConfirm={(e, value?: PackageSelectToHandOver) => { onConfirmAndOpenQuickHandOver(e, value) }}
                message={
                    t("only_select_one", { shippingPartNerCount: dataShippingProcess.packageToHandOver.length })                    // <Trans i18nKey="only_select_one">
                }
            />}
            {isOpenHandOVerQick && <HandOverToShippingSModalScreen
                onCloseModal={setOpenHandOverQuick}
                isOpenModal={isOpenHandOVerQick}
                data={dataShippingProcess.packageToHandOver}
                onCancel={() => { setOpenHandOverQuick(false) }}
                onConfirm={(e, value?: PackageSelectToHandOver) => { onConfirmAndOpenQuickHandOver(e, value) }}
            />}
        </div>
    );
});
