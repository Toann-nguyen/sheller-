import { useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
interface Iprops {
}

export const InformationpDetailExport = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailExportContext();
    return (
        <div className="basis-1/3 flex flex-col pl-[47px] pr-4">
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('created_at')}:</span>
                <div className="flex-[3]">
                    <span className='font-normal text-md text-black'>{moment(detail?.created_at).format('DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('person_create')}:</span>
                <div className="flex-[3]">
                    <span className='font-normal text-md text-black'>{detail?.created_by?.fullname} </span>
                </div>
            </div>
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('export_warehouse')}:</span>
                <div className="flex-[3]">
                    <span className='font-normal text-md text-black'>{detail?.warehouse?.name} </span>
                </div>
            </div>
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('warehouse_manager')}:</span>
                <div className="flex-[3]">
                    <span className='font-normal text-md text-black'>{detail?.storekeeper?.fullname} </span>
                </div>
            </div>
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('exporter')}:</span>
                <div className="flex-[3]">
                    <span className='font-normal text-md text-black'>{detail.export_by?.fullname} </span>
                </div>
            </div>
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('exported_at')}:</span>
                <div className="flex-[3]">
                    <span className='font-normal text-md text-black'>{moment(detail?.export_at).format("DD/MM/YYYY")} </span>
                </div>
            </div>
        </div>
    )
})