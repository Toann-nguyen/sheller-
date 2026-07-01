import { REASON_PACKING_REQUIREMENTS_TYPE } from "core-model"
import { CreatePackingRequirementsWarehouseContextType, useCreatePackingRequirementsgWarehousesContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { DatePickerAnt, RadioGroup } from "web-components"
import { SelectCreatorOrderWarehouseContainer, SelectWarehouseContainer } from "web-container"

export const InfoPackingRequirements = observer(() => {
    const [t] = useTranslation('packing_requirements');
    const { data, onCreateNewPackReqDraft } = useCreatePackingRequirementsgWarehousesContext() as CreatePackingRequirementsWarehouseContextType;

    return <div className="w-full px-10 py-10 flex space-x-20">
        <div className="flex flex-col w-1/3 space-y-1.5">
            <div className="w-full flex flex-row items-center justify-end space-x-2">
                <span className='w-[100px] font-normal text-md text-black'>{t('created_at')}:</span>
                <div className="flex-[3]">
                    <span className='font-normal text-md text-black'>{moment().format('DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className="w-full flex flex-row items-center justify-end space-x-2">
                <span className='w-[100px] font-normal text-md text-black'>{t('person_create')}:</span>
                <div className="flex-[3] flex flex-col">
                    <span className='font-normal text-md text-black'>{data.created_by?.fullname}</span>
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2 ">
                <span className='w-[100px] font-normal text-md text-black'>{t('warehouse')}:</span>
                <div className="flex-[3]">
                    <SelectWarehouseContainer
                        label={t('warehouse_label') || ''}
                        placeholder={t('warehouse_label') || ''}
                        onSelect={(item) => { data.warehouse = item }}
                        item={data?.warehouse}
                        disabled
                    />
                    <span className='text-start font-normal text-lsm text-red-300'>{data.err_warehouse ? t(data.err_warehouse) : undefined}</span>
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2">
                <span className='w-[100px] font-normal text-md text-black'>{t('person_requied')}:</span>
                <div className="flex-[3]">
                    <SelectCreatorOrderWarehouseContainer
                        label={t('person_requied') || ''}
                        placeholder={t('enter_search_req') || ""}
                        onSelect={(value) => data!.request_by = value}
                        id={data?.request_by?.id}
                        warehouse_id={data.warehouse?.id}
                    />
                    <span className='text-center font-normal text-lsm text-red-300'>{data.err_req_by ? t(data.err_req_by) : undefined} </span>
                </div>
            </div>

            <div className="w-full flex flex-row items-start justify-end space-x-2">
                <span className='w-[100px] font-normal text-md text-black'>{t('packing_at')}:</span>
                <div className="flex-[3] flex flex-col border-b-[1px] border-gray-100">
                    <DatePickerAnt
                        format='DD/MM/YYYY'
                        value={data.packing_due_date ? moment(data.packing_due_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                        onChange={(e) => { data.packing_due_date = e }}
                        minimumDate={moment().startOf('date')}
                        className="p-0"
                    />
                </div>
            </div>
        </div>
        <div className="w-1/4 flex flex-col">
            <span className="font-medium" >
                {t("target")}
            </span>
            <RadioGroup vertical
                primary
                data={[
                    {
                        label: t("radio_new_product"),
                        value: REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_BUNDLE
                    },
                    {
                        label: t("radio_combo"),
                        value: REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_GROUP,
                    }
                ]}
                value={data.reason_type}
                onChange={(value) => {
                    data.reason_type = value;
                    data.items = [];
                }}
            />
            <span className=' font-normal text-lsm text-red-300'>{data.err_reason_type ? t(data.err_reason_type) : undefined} </span>
        </div>
    </div>
})