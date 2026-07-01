import { TRANSFER_STATUS, TRANSFER_TYPE } from "core-model";
import { useDetailTransferContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, RadioGroup } from "web-components";
import { SelectCreatorOrderWarehouseContainer, SelectWarehouseContainer } from "web-container";

interface IProps {

}

export const InforDetailTransfer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });
    const [tA] = useTranslation('transfer');
    const { detail } = useDetailTransferContext()

    return (
        <div className="w-full flex flex-row p-3 space-x-10">
            <div className="flex flex-col w-1/3">
                <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                    <span className='w-[150px] font-normal text-right text-md text-black'>{t("date_create")}:</span>
                    <div className="flex-[3]">
                        <span className='font-normal text-md text-black'>{moment(detail.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
                <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                    <span className='w-[150px] font-normal text-right text-md text-black'>{t('person_create')}:</span>
                    <div className="flex-[3] flex flex-col">
                        <SelectCreatorOrderWarehouseContainer
                            label={t('select_person') || ''}
                            placeholder={t('enter_search_staff') || ""}
                            item={detail?.created_by}
                            disabled
                        />
                    </div>
                </div>
                <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                    <span className='w-[150px] font-normal text-right text-md text-black'>{t('warehouse')}:</span>
                    <div className="flex-[3]" >
                        <SelectWarehouseContainer
                            label={t('select_warehouse') || ''}
                            item={detail.from_warehouse}
                            disabled
                        />
                    </div>
                </div>
                <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                    <span className='w-[150px] font-normal text-right text-md text-black'>{t('warehouse_manager')}:</span>
                    <div className="flex-[3]">
                        <SelectCreatorOrderWarehouseContainer
                            label={t('select_person') || ''}
                            item={detail.storekeeper}
                            disabled
                        />
                    </div>
                </div>
                <div className="w-full flex flex-row items-start justify-end space-x-2">
                    <span className='w-[150px] font-normal text-right text-md text-black'>{t('transfer_at')}:</span>
                    <div className="flex-[3] flex flex-col">
                        <DatePickerAnt
                            disabled
                            format='DD/MM/YYYY'
                            value={detail.transfer_date ? moment(detail.transfer_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                            minimumDate={moment()}
                            className="p-0"
                        />
                    </div>
                </div>
            </div>
            <div className="w-1/3 flex flex-col">
                <span className="font-medium">{t("type_transfer")}</span>
                <RadioGroup
                    disabled
                    primary
                    vertical
                    value={detail.reason_type}
                    data={[
                        {
                            label: t("product"),
                            value: TRANSFER_TYPE.PRODUCT
                        },
                        {
                            label: t("package"),
                            value: TRANSFER_TYPE.PACKAGE
                        }
                    ]}

                />
                {detail.status === TRANSFER_STATUS.STATUS_ACCEPTED &&
                    <div className="w-[183px] h-[52px] py-[2px] px-[2px] absolute top-[170px] right-1/3 border-2 border-red-300 rounded-[2px] origin-bottom -rotate-12">
                        <div className="w-full h-full flex justify-center items-center border border-red-300 rounded-[2px]">
                            <span className="font-medium text-xl text-red-300 uppercase">{tA('approved')}</span>
                        </div>
                    </div>}
                {detail.status === TRANSFER_STATUS.STATUS_WAIT_ACCEPTANCE &&
                    <div className="w-[183px] h-[52px] py-[2px] px-[2px] absolute top-[170px] right-1/3 border-2 border-blue-300 rounded-[2px] origin-bottom -rotate-12">
                        <div className="w-full h-full flex justify-center items-center border border-blue-300 rounded-[2px]">
                            <span className="font-medium text-xl text-blue-400 uppercase">{tA('wait_acceptance')}</span>
                        </div>
                    </div>}
                {detail.status === TRANSFER_STATUS.STATUS_DISCUSSING &&
                    <div className="w-[183px] h-[52px] py-[2px] px-[2px] absolute top-[170px] right-1/3 border-2 border-orange-300 rounded-[2px] origin-bottom -rotate-12">
                        <div className="w-full h-full flex justify-center items-center border border-orange-300 rounded-[2px]">
                            <span className="font-medium text-xl text-orange-300 uppercase">{tA('discussing')}</span>
                        </div>
                    </div>}
                {detail.status === TRANSFER_STATUS.STATUS_REFUSE &&
                    <div className="w-[183px] h-[52px] py-[2px] px-[2px] absolute top-[170px] right-1/3 border-2 border-green-400 rounded-[2px] origin-bottom -rotate-12">
                        <div className="w-full h-full flex justify-center items-center border border-green-400 rounded-[2px]">
                            <span className="font-medium text-xl text-green-400 uppercase">{tA('refuse')}</span>
                        </div>
                    </div>}
            </div>
            <div className="flex flex-col w-1/3">
                <span className="font-medium">{t("info_transfer")}:</span>
                <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                    <span className='font-normal text-right text-md text-black'>{t('receive_warehouse')}:</span>
                    <div className="flex-[3]">
                        <SelectWarehouseContainer
                            label={t('enter_warehouse') || ''}
                            disabled
                            item={detail.to_warehouse}
                        />
                    </div>
                </div>
                <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                    <span className='font-normal text-right text-md text-black'>{t('receiver')}:</span>
                    <div className="flex-[3]">
                        <SelectCreatorOrderWarehouseContainer
                            label={t('enter_receiver') || ''}
                            disabled
                            item={detail.receive_by}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
})
