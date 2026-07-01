import { PACKING_REQUIREMENTS_WAREHOUSE_STATUS, REASON_PACKING_REQUIREMENTS_TYPE } from "core-model"
import { useDetailRequestPackingsgWarehousesContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { DatePickerAnt, RadioGroup } from "web-components"
import { SelectCreatorOrderWarehouseContainer, SelectWarehouseContainer } from "web-container"

export const Info = observer(() => {
    const [t] = useTranslation('packing_requirements');
    const { detail } = useDetailRequestPackingsgWarehousesContext()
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
                    <span className='font-normal text-md text-black'>{detail.created_by?.fullname}</span>
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2 ">
                <span className='w-[100px] font-normal text-md text-black'>{t('warehouse')}:</span>
                <div className="flex-[3]">
                    <SelectWarehouseContainer
                        label={t('warehouse_label') || ''}
                        item={detail?.warehouse}
                        disabled
                    />
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2">
                <span className='w-[100px] font-normal text-md text-black'>{t('person_requied')}:</span>
                <div className="flex-[3]">
                    <SelectCreatorOrderWarehouseContainer
                        label={t('person_requied') || ''}
                        id={detail?.request_by?.id}
                        disabled
                    />
                </div>
            </div>

            <div className="w-full flex flex-row items-start justify-end space-x-2">
                <span className='w-[100px] font-normal text-md text-black'>{t('packing_at')}:</span>
                <div className="flex-[3] flex flex-col border-b-[1px] border-gray-100">
                    <DatePickerAnt
                        format='DD/MM/YYYY'
                        value={detail.packing_due_date ? moment(detail.packing_due_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                        minimumDate={moment().startOf('date')}
                        className="p-0"
                        disabled
                    />
                </div>
            </div>
        </div>
        <div className="w-1/4 flex flex-col">
            <span className="font-medium" >
                {t("target")}
            </span>
            <RadioGroup vertical
                disabled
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
                value={detail.reason_type}
            />
        </div>

        {detail.status == PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE &&
            <div className="w-[183px] h-[52px] py-[2px] px-[2px] absolute top-48 right-1/3 border-2 border-blue-300 rounded-[2px] origin-bottom -rotate-12">
                <div className="w-full h-full flex justify-center items-center border border-blue-300 rounded-[2px]">
                    <span className="font-medium text-xl text-blue-400 uppercase">{t('wait_approve')}</span>
                </div>
            </div>
        }
        {detail.status == PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_ACCEPTED &&
            <div className="w-[183px] h-[52px] py-[2px] px-[2px] absolute top-48 right-1/3 border-2 border-red-300 rounded-[2px] origin-bottom -rotate-12">
                <div className="w-full h-full flex justify-center items-center border border-red-300 rounded-[2px]">
                    <span className="font-medium text-xl text-red-300 uppercase">{t('approved')}</span>
                </div>
            </div>
        }

        {detail.status == PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DISCUSSING &&
             <div className="w-[183px] h-[52px] py-[2px] px-[2px] absolute top-48 right-1/3 border-2 border-orange-300 rounded-[2px] origin-bottom -rotate-12">
             <div className="w-full h-full flex justify-center items-center border border-orange-300 rounded-[2px]">
                 <span className="font-medium text-xl text-orange-400 uppercase">{t('exchange')}</span>
             </div>
         </div>
        }
        {detail.status == PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_REFUSE &&
            <div className="w-[183px] h-[52px] py-[2px] px-[2px] absolute top-48 right-1/3 border-2 border-green-400 rounded-[2px] origin-bottom -rotate-12">
            <div className="w-full h-full flex justify-center items-center border border-green-400 rounded-[2px]">
                <span className="font-medium text-xl text-green-500 uppercase">{t('refuse')}</span>
            </div>
        </div>
        }
    </div>
})