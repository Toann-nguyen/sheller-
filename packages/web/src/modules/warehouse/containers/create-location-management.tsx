import {
    CreateLocationManagementContextType,
    CreateLocationManagementProvider,
    LocationManagementContextType,
    UploadFileCase,
    useCreateLocationManagementContext
} from 'core-modules';
import { ImagesProductModel } from 'core-server';
import { observer } from 'mobx-react';
import { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { SelectStoreContainer } from 'src/based/containers/select-store';
import { v4 } from 'uuid';
import { uploadProcessService } from "web-common";
import { ButtonBase, Toast, UploadSingleImage } from 'web-components';
import { SelectWarehouseContainer } from 'web-container';
import { InputLabel } from '../components/input-label';

interface IProps {
    context: any;
    type: "pose" | "warehouse";
}

export const CreateLocationManagementContainer = observer((props: IProps) => {
    return (
        <CreateLocationManagementProvider type={props.type}>
            <CreateLocationManagement context={props.context} type={props.type} />
        </CreateLocationManagementProvider>
    );
});

export const CreateLocationManagement = observer(({ context, type }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'location_management' });
    const { setCreate, itemUpdate, onRefresh } = useContext(context) as LocationManagementContextType;
    const { data, onSubmit, initDataUpdate, onUpdate, onClear } = useCreateLocationManagementContext() as CreateLocationManagementContextType;

    useMemo(async () => {
        if (!itemUpdate) return;
        await initDataUpdate(itemUpdate);
    }, [itemUpdate])

    const onAddNew = async () => {
        let res;
        if (data?.id) {
            res = await onUpdate();
        } else {
            res = await onSubmit();
        }
        if (res.status) {
            if (data?.id) {
                Toast(t('update_success'), 'success');
            } else {
                Toast(t('create_success'), 'success');
            }
            onClose();
            onRefresh();
        } else {
            Toast(res.message, 'error');
        }
    };

    const onClose = () => {
        onClear()
        setCreate(false);
    }
    const readFile = (file) => {
        if (file) {
            let item = new ImagesProductModel()
            item.image_link = URL.createObjectURL(file);
            item.id_mapping = v4();
            data.images = item;
            let uc = new UploadFileCase(file, file.name);
            uploadProcessService.doJob(uc, true, item.id_mapping).then(async (resFile) => {
                if (resFile) {
                    item.id = resFile.id;
                }
            })
        }
    }

    return (
        <div className='w-full'>
            <div className='w-full py-[14px] px-3 border-b border-gray-100'>
                <span className='font-medium text-llg'>{t('location_management')}</span>
            </div>
            <div className='w-full flex flex-row'>
                <div className='w-1/2 pt-2 pb-4 pr-4 space-y-1'>
                    <InputLabel
                        label={t('location_code')}
                        placeholder={t('example_location_code')}
                        size='large'
                        value={data.code_location}
                        error={data.err_code_location}
                        onChange={(code_location) => (data.code_location = code_location!)}
                    />
                    <div className='w-full flex flex-row space-x-2'>
                        <div className='w-[120px] flex-none flex flex-row justify-end '>
                            {type === "warehouse" &&
                                <span className='text-md'>{t('warehouse2')}:</span>
                            }
                            {type === "pose" &&
                                <span className='text-md'>{t('store')}:</span>
                            }
                        </div>
                        <div className='w-full flex flex-col space-y-1'>
                            {type === "warehouse" &&
                                <SelectWarehouseContainer
                                    label={t('warehouse_label') || ''}
                                    placeholder={t('warehouse_label') || ''}
                                    onSelect={(item) => {
                                        data!.object_id = String(item.id);
                                        data.object_name = item.name;
                                    }}
                                    item={{
                                        name: data?.object_name,
                                        id: data?.object_id
                                    } as any}
                                />
                            }
                            {type === "pose" &&
                                <SelectStoreContainer
                                    label={t('pos_label') || ''}
                                    placeholder={t('pos_label') || ''}
                                    onSelect={(item) => {
                                        data!.object_id = String(item.id);
                                        data.object_name = item.name;
                                    }}
                                    item={{
                                        name: data?.object_name,
                                        id: data?.object_id
                                    } as any}
                                />
                            }

                            {data?.err_warehouse && <span className=' font-normal text-lsm text-red-300'>{t(data?.err_warehouse)}</span>}
                        </div>
                    </div>

                    <InputLabel
                        label={t('coordinates')}
                        placeholder={t('enter_coordinates')}
                        size='medium'
                        value={data.coordinates}
                        onChange={(coordinates) => (data.coordinates = coordinates!)}
                    />
                    <div className='w-full space-y-1'>
                        <div className='w-[120px] flex flex-row justify-end'>
                            <span className='font-normal text-md'>{t('describe') + ':'}</span>
                        </div>
                        <div className='w-full pl-[82px]'>
                            <textarea
                                className='resize-none w-full border h-[144px] focus:outline-none border-gray-100 px-3 py-2.5'
                                placeholder={t('enter_describe')!}
                                onChange={(describe) => (data.describe = describe.target.value)}
                                value={data.describe}
                            />
                        </div>
                    </div>
                </div>
                <div className='w-1/2 flex justify-center items-center'>
                    <UploadSingleImage
                        image={data?.image}
                        onChangeImage={(e) => {
                            readFile(e)
                        }}
                        id={data?.image_ids && data?.image_ids[0]}
                        imageSizeLabel="[400:200]"
                        width={320}
                        height={160}
                        className='w-[320px] h-[160px] text-lsm'
                    />
                </div>
            </div>
            <div className='w-full px-3 py-2.5 flex flex-row justify-end border-b border-t border-gray-100'>
                <div className='space-x-2 flex flex-row'>
                    <ButtonBase label={t('cancel')!} size='xs' onClick={() => onClose()} />
                    <ButtonBase label={t('add_new')!} size='xs' template='ActionBlueOutline' onClick={onAddNew} />
                </div>
            </div>
        </div >
    );
});
