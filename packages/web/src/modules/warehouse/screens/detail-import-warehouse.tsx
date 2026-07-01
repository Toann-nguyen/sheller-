import { INVENTORY_IMPORT_STATUS } from 'core-model';
import { DetailImportWarehouseProvider, useDetailImportWarehousesContext } from "core-modules";
import { observer } from 'mobx-react';
import { useState } from 'react';
import Barcode from 'react-barcode';
import { useTranslation } from 'react-i18next';
import { useParams } from "react-router-dom";
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { CompleteImport } from "../components/create-import-warehouse/complete-import";
import { InforDetailImport } from '../components/detail-import-warehouse/info-detail-import/info-detail-import';
import { TabDetailImportWarehouse } from '../components/detail-import-warehouse/tab-detail-import/tab-detail-import';
import { PrintImportModal } from '../containers/import-warehouse/print-bill-modal/print-bill-import-modal';

export const DetailImportWarehouseScreen = observer(() => {
    const params = useParams()

    return <DetailImportWarehouseProvider id={params.id}>
        <DetailImportContainer />
    </DetailImportWarehouseProvider>

})

interface IProps {
}
export const DetailImportContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext();
    const [openPrintBill, setOpenPrintBill] = useState<boolean>(false)
    return (
        <div
            className='w-full border-b border-gray-100 h-full overflow-y-auto'>
            <div className="w-full flex flex-none justify-between items-center h-[48px] px-3 py-3 border-b-[1px] border-gray-100">
                <span className='text-llg text-black font-medium'>{t('detail_title')} {detail.code}</span>
                <div className="flex flex-row items-center space-x-[20px]">
                    <button className="flex flex-row space-x-2 items-center"
                        onClick={() => setOpenPrintBill(true)}
                    >
                        <IconBase icon='printer-outline' size={16} color={Colors.blue[600]} />
                        <span className='font-medium text-blue-600'>{t('print_import_sheet')}</span>
                    </button>
                </div>
            </div>
            <div className="w-full relative">
                {detail?.step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED &&
                    <CompleteImport />
                }
                {detail?.step === INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS &&
                    <div className="w-[205px] h-[52px] py-[2px] px-[2px] absolute top-16 right-1/3 border-2 border-orange-300 rounded-[2px] origin-bottom -rotate-12">
                        <div className="w-full h-full flex justify-center items-center border border-orange-300 rounded-[2px]">
                            <span className="font-medium text-xl text-orange-300 uppercase">{t('bill_inprogress')}</span>
                        </div>
                    </div>
                }
                <div className='w-full flex flex-row justify-between pl-1 pr-3 pb-3 pt-1 items-center border-b-[1px] border-dashed border-gray-200'>
                    <div className="flex flex-col items-start">
                        <div className="w-[165px] h-[78px] flex flex-col flex-none">
                            {detail.code &&
                                <>
                                    <Barcode value={detail?.code || ''} width={1} height={44} displayValue={false} marginLeft={0} />
                                    <span className='font-normal text-lxs px-[9px]'>{t('code')}: {detail?.code}</span>
                                </>
                            }
                        </div>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className='text-xl text-black font-medium'>{t('header')}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-1">

                    </div>
                </div>
                <InforDetailImport />
            </div>

            <TabDetailImportWarehouse />
            <PrintImportModal data={detail} isOpen={openPrintBill} onClose={(value) => setOpenPrintBill(value)} />
        </div>
    );
});