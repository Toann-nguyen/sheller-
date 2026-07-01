import classNames from "classnames";
import { useDetailImportWarehousesContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt } from "web-components";
import { SelectCreatorOrderWarehouseContainer, SelectWarehouseContainer } from "web-container";

interface IProps {

}

export const InforBillDetailImport = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext()
    const { sessionStore } = useCoreStores();
console.log("detail.deliver_man", detail.storekeeper);

    return (
        <div className="w-full flex flex-col pr-3">
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('created_at')}:</span>
                <div className="w-3/4">
                    <span className='font-normal text-md text-black'>{moment(detail?.created_at).format('DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('person_create')}:</span>
                <div className="w-3/4">
                    <SelectCreatorOrderWarehouseContainer
                        label={t('select_person') || ''}
                        id={detail?.importer.id}
                        disabled
                    />
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('import_warehouse')}:</span>
                <div className="w-3/4">
                    <SelectWarehouseContainer
                        label={t('select_warehouse') || ''}
                        includes={sessionStore.myWarehouses?.map((x => x.id))}
                        item={detail.warehouse}
                        disabled
                    />
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('warehouse_manager')}:</span>
                <div className="w-3/4">
                  {detail.storekeeper.fullname}
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('importer')}:</span>
                <div className="w-3/4">
                    <SelectCreatorOrderWarehouseContainer
                        label={t('select_person') || ''}
                        id={detail.deliver_man && detail.deliver_man.id}
                        disabled={(detail?.step !== 1) ? true : false}
                    />
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2">
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('imported_at')}:</span>
                <div className={classNames("w-3/4 border-gray-100")}>
                    {(detail?.step !== 1) &&
                        <span className='font-normal text-md text-black'>{moment(detail?.imported_at).format('DD/MM/YYYY')}</span>
                    }
                    {detail?.step === 1 &&
                        <DatePickerAnt
                            disabled
                            format='DD/MM/YYYY'
                            value={detail.imported_at ? moment(detail.imported_at, "YYYY-MM-DD HH:mm:ss") : undefined}
                            minimumDate={moment().startOf('date')}
                            className="p-0 w-full"
                        />
                    }
                </div>
            </div>
        </div>
    );
})