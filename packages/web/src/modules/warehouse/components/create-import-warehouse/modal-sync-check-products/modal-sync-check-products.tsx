import { SelectFileCase, WarehouseImportProductsContext, WarehouseImportProductsContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, RadioGroup } from "web-components";

interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalSyncCheckProducts = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const {
        readFile, file, removeFile
    } = useContext(WarehouseImportProductsContext) as WarehouseImportProductsContextType;

    const onUploadFormLocal = async () => {
        const select_file_case = new SelectFileCase("file", false, ".xls, .xlsx");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        readFile(files[0])
    }

    const dataQuality = [
        {
            key: 'ensure',
            label: t('ensure_qlty')
        },
        {
            key: 'not_ensured',
            label: t('not_ensured_qlty')
        },
    ]

    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title_modal_sync_product')}</span>
                    <button onClick={() => { onCloseModal(false) }}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex-none h-[496px] w-full'>
                <div className="w-full px-4 pt-[14px] pb-3">
                    <div className="flex flex-col">
                        <div className="flex flex-row items-center space-x-2">
                            <span className="text-gray-900 font-medium">{t('upload_file_products_modal')}:</span>
                            <button className="flex flex-row items-center space-x-1"
                                onClick={onUploadFormLocal}
                            >
                                {!file &&
                                    <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                                }
                                <span className="text-lxs text-blue-400 underline underline-offset-2">{!file ? t('upload') : t('upload_file_other')}</span>
                            </button>
                            <button className="flex flex-row items-center space-x-1 pl-1">
                                <span className="text-lxs text-blue-400">(</span>
                                <IconBase icon="printer-outline" size={12} color={Colors.blue[400]} />
                                <span className="text-lxs text-blue-400">{t('print_check_sheet')}</span>
                                <span className="text-lxs text-blue-400">)</span>
                            </button>
                        </div>
                        {file &&
                            <div className="flex flex-row items-center space-x-2 mt-[6px]">
                                <span className="text-blue-400">&bull;</span>
                                <span className="text-blue-400 text-lmd">{file.name}</span>
                                <button className="pr-[5px]"
                                    onClick={removeFile}
                                >
                                    <IconBase icon="delete-outline" size={16} color={Colors.gray[400]} />
                                </button>
                            </div>
                        }
                    </div>
                </div>
                <div className="w-full px-[75px]">
                    <div className="w-full flex flex-col px-[20px] py-2 bg-gray-50">
                        <span className="">{t('modal_sync_desc1')} PTT20221710001 {t('modal_sync_desc2')}</span>
                        <div className="w-full flex flex-row">
                            <div className="w-1/3">
                                <span>{t('modal_sync_desc3')}:</span>
                            </div>
                            <RadioGroup
                                primary
                                vertical
                                data={dataQuality.map((item) => {
                                    return {
                                        label: item.label,
                                        value: item.key,
                                    } as any
                                })}
                                className='w-full'
                                onChange={(value) => { }}
                            />
                        </div>
                        <span className="">{t('modal_sync_desc4')} <button>"{t('button_confirm')}"</button> {t('modal_sync_desc5')}</span>
                    </div>
                </div>
                <div className="w-full px-4 pt-3 pb-[20px]">
                    <div className="flex flex-col">
                        <span>{t('modal_sync_status1')}: {t('complete')}</span>
                        <span>{t('modal_sync_status2')}: {t('ready_to_import')}</span>
                    </div>
                </div>
              
                <div className="w-full overflow-y-auto">
                    
                </div>
            </div>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase label={t('button_cancel') || ''} size='xs' onClick={() => onCloseModal(false)} />
                    <ButtonBase
                        template='ActionBlue'
                        size='xs'
                        label={t('button_confirm') || ''}
                        iconLeft='save'
                        onClick={() => { }}
                    />
                </div>
            </div>
        </div>
    );
})