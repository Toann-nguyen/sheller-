import { useDetailPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { SelectCreatorOrderWarehouseContainer } from "src/based/containers/select-creator-order-warehouse";
import { SelectWarehouseContainer } from "src/based/containers/select-warehouse";
import { DatePickerAnt } from "web-components";

interface IProps {
}
export const Info = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { detail } = useDetailPackingWarehousesContext();

    return <div className="flex flex-col w-1/3">
        <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
            <span className='w-[100px] font-normal text-md text-black'>{t('created_at')}:</span>
            <div className="flex-[3]">
                <span className='font-normal text-md text-black'>{moment(detail.created_at).format('DD/MM/YYYY')}</span>
            </div>
        </div>
        <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
            <span className='w-[100px] font-normal text-md text-black'>{t('person_create')}:</span>
            <div className="flex-[3] flex flex-col">
                <SelectCreatorOrderWarehouseContainer
                    label={t('select_person') || ''}
                    id={detail.created_by?.id}
                    disabled
                    warehouse_id={detail.warehouse?.id}
                />
            </div>
        </div>
        <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
            <span className='w-[100px] font-normal text-md text-black'>{t('warehouse')}:</span>
            <div className="flex-[3]" >
                <SelectWarehouseContainer
                    label={t('select_warehouse') || ''}
                    item={detail.warehouse}
                    disabled={true}
                />
            </div>
        </div>
        <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
            <span className='w-[100px] font-normal text-md text-black'>{t('warehouse_manager')}:</span>
            <div className="flex-[3]">
                <SelectCreatorOrderWarehouseContainer
                    label={t('select_person') || ''}
                    item={detail.storekeeper}
                    disabled={true}
                    warehouse_id={detail.warehouse?.id}
                />

            </div>
        </div>

        <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
            <span className='w-[100px] font-normal text-md text-black'>{t('packers')}:</span>
            <div className="flex-[3]">
                <SelectCreatorOrderWarehouseContainer
                    label={t('select_person') || ''}
                    id={detail.packing_by?.id}
                    disabled
                    warehouse_id={detail.warehouse?.id}
                />
            </div>
        </div>
        <div className="w-full flex flex-row items-start justify-end space-x-2">
            <span className='w-[100px] font-normal text-md text-black'>{t('packing_due_date')}:</span>
            <div className="flex-[3] flex flex-col border-b-[1px] border-gray-100">
                <DatePickerAnt
                    placeholder={t('packing_due_date') || ''}
                    format='DD/MM/YYYY'
                    value={detail.due_date ? moment(detail.due_date, "YYYY-MM-DD") : undefined}
                    minimumDate={moment().startOf('date')}
                    className="p-0"
                    disabled
                />
            </div>
        </div>
    </div>
})