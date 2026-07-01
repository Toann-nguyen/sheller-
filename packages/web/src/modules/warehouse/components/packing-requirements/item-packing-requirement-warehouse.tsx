import { PACKING_REQUIREMENTS_WAREHOUSE_STATUS, PackingRequirementsWarehouseModel } from "core-model";
import { useManagementPackingRequirementsWarehousesContext } from "core-modules";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    item: PackingRequirementsWarehouseModel;
    context?: any;
}

export const ItemPackingRequirementWarehouse = ({ item, context }: IProps) => {
    const [t] = useTranslation('packing_requirements');
    const { setItemUpdate, setCreateOrUpdate } = useManagementPackingRequirementsWarehousesContext()

    return <div className='flex flex-row group px-3 py-2 group2 hover:bg-gray-50 w-full relative'>
        <div className='flex w-1/2 flex-col'>
            <div className="font-medium text-llg">
                <span className='text-black cursor-pointer'
                    onClick={() => {
                        if (item.status !== PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DRAFT) {
                            return window.open("/warehouses/packing_repuirements/" + item.id, '_blank')
                        }
                        return null
                    }}
                >{item.code} </span>
                {item.reason_type == "1" && <span className="text-blue-500">({t("new_product")})</span>}
            </div>
            <div className="flex flex-row flex-none w-full">
                <div className='flex flex-col w-1/2 space-y-1'>
                    <div className='w-full flex flex-row items-center space-x-[6px]'>
                        <IconBase icon='profile-outline' size={'16px'} />
                        <span className='font-normal text-md'>
                            {t('person_create')}: {item.created_by.fullname}
                        </span>
                    </div>
                    <div className='w-full flex flex-row items-center space-x-[6px] text-gray-500'>
                        <IconBase icon='clock-outline' size={'16px'} />
                        <span className='font-normal text-md'>
                            {t('created_at')}: {moment(item.created_at).format('DD/MM/YYYY')}
                        </span>
                    </div>
                </div>
                <div className="flex flex-col w-1/2 space-y-1">
                    {item.request_by &&
                        <div className='w-full flex flex-row items-center space-x-[6px]'>
                            <IconBase icon='profile-outline' size={'16px'} />
                            <span className='font-normal text-md'>
                                {t("person_requied")} : {item.request_by?.fullname}
                            </span>
                        </div>
                    }
                    {item?.packing_due_date &&
                        <div className='w-full flex flex-row items-center space-x-[6px] text-gray-500'>
                            <IconBase icon='clock-outline' size={'16px'} />
                            <span className='font-normal text-md'>
                                {t('packing_at')}: {moment(item?.packing_due_date).format('DD/MM/YYYY')}
                            </span>
                        </div>
                    }
                </div>
            </div>
        </div>
        <div className="flex flex-row w-1/2 items-center">
            <span className="w-1/3 text-center">
                {item.reason_type == "2" ? <span>{t("radio_combo")}</span> : <span>{t("radio_new_product")}</span>}
            </span>
            <div className="w-1/3 flex justify-center items-center">
                {(item.status == PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DRAFT || item.status === PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE) &&
                    <button className="flex flex-row space-x-2 items-center border border-blue-600 rounded-[2px] px-3 py-2
                group2-hover:visible group2-focus-within:visible invisible"
                        onClick={(e) => {
                            setItemUpdate(item);
                            setCreateOrUpdate(true)
                            e.stopPropagation()
                        }}
                    >
                        <IconBase icon="reload1-outline" size={16} color={Colors.blue[600]} />
                        <span className="text-lmd font-medium text-blue-600">{t('edit')}</span>
                    </button>
                }
            </div>
            {item.status == PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE && <span className="w-1/3 text-orange-400 text-center font-medium">{t("wait_approve")}</span>}
            {item.status == PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_ACCEPTED && <span className="w-1/3 text-center text-green-500 font-medium">{t("approved")}</span>}
            {item.status == PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DISCUSSING && <span className="w-1/3 text-orange-400 text-center font-medium">{t("exchange")}</span>}
            {item.status == PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_CANCELED && <span className="w-1/3 text-red-400 text-center font-medium">{t("cancel")}</span>}
            {item.status == PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_REFUSE && <span className="w-1/3 text-red-400 text-center font-medium">{t("refuse")}</span>}
            {item.status == PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DRAFT && <span className="w-1/3 text-gray-900 text-center font-medium">{t("draft")}</span>}
        </div>
    </div>
}
