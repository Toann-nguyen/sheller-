import {
    CreatePackagingManagementContextType,
    CreatePackagingTemplateManagementProvider,
    PackagingTemplateManagementContextType,
    useCreatePackagingTemplateManagementContext
} from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, RadioGroup, Toast } from 'web-components';

interface IProps {
    context: any;
}

export const CreatePackagingManagementContainer = observer((props: IProps) => {
    return (
        <CreatePackagingTemplateManagementProvider context={props.context}>
            <CreatePackagingManagement context={props.context} />
        </CreatePackagingTemplateManagementProvider>
    );
});

export const CreatePackagingManagement = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'packaging_management' });
    const { setCreate, itemUpdate, onRefresh, setItemUpdate } = useContext(props.context) as PackagingTemplateManagementContextType;
    const { data, onSubmit, dataPackageType, onUpdate, onClear, clearError } = useCreatePackagingTemplateManagementContext() as CreatePackagingManagementContextType;
    const newArr = dataPackageType.slice();

    const onClose = () => {
        setCreate(false);
        setItemUpdate(undefined);
        onClear();
    }

    const onAddNew = async () => {
        let res;
        if (data?.id) {
            res = await onUpdate();
        } else {
            res = await onSubmit();
        }
        if (res.status) {
            if (data?.id) {
                Toast(t('update_success'), 'success')
            } else {
                Toast(t('create_success'), 'success')
            }
            onClose();
            onRefresh();
        } else {
            Toast(res.message, 'error');
        }
    }

    const dataPackage = newArr.map((element, index) => {
        return {
            value: index + 1,
            label: element.name
        }
    })

    const onChangeValueDataPackage = (value) => {
        data.specifications = dataPackageType.find((x) => x.id === value)
    }

    const dataActive = [
        {
            value: 0,
            label: t("in_active")
        },
        {
            value: 1,
            label: t("active")
        }
    ]

    return (
        <div>
            <div className='py-3 px-6 flex '>
                <div className='space-y-2 w-1/2 '>
                    <div className='flex w-2/3 space-x-4 py-1'>
                        <span className='text-lmd font-medium'>{t("parcel_sample")}:</span>
                        <input
                            className='border-b focus:outline-none'
                            placeholder={t('name_package_sample')!}
                            value={data.name || ""}
                            onChange={(event) => { data.name = event.target.value }}
                        />
                        <span className='text-center font-normal text-lsm text-red-300'>{data.err_name ? t(data.err_name) : undefined} </span>
                    </div>
                    <div>
                        <span className='text-lmd'>{t("type_packing")}</span>
                        <RadioGroup
                            data={dataPackage}
                            //Value là giá trị -id- của thằng object specifications
                            value={data.specifications?.id}
                            // Viết một hàm onChange để thay đổi giá trị
                            onChange={onChangeValueDataPackage}
                            primary={true}
                        />
                    </div>
                    <div>
                        <div className='flex space-x-3 '>
                            <span className='text-lmd '>{t("material")}</span>
                            <span className=' text-center font-normal text-lsm text-red-300'>{data.err_material ? t(data.err_material) : undefined}</span>
                        </div>
                        {data.specifications && <RadioGroup
                            data={data.specifications?.package_materials.map((element, index) => {
                                return {
                                    value: element.id,
                                    label: element.name
                                }
                            })}
                            value={data.material || undefined}
                            onChange={(value) => (data.material = value)}
                            primary={true}
                        />
                        }
                    </div>
                    <span className='text-lmd'>{t("size")}</span>
                    <div className='flex px-2 space-x-5'>
                        <div className='flex space-x-1'>
                            <span className='text-lmd'>{t("long")}</span>
                            <div className='flex flex-col '>
                                <input type="text" className='focus:outline-none text-center w-12 border-b text-lmd' value={data.long || ""} onChange={(e) => { data.long = Number(e.target.value) || undefined }} />
                                <span className='text-center font-normal text-lsm text-red-300'>{data.err_long ? t(data.err_long) : undefined}</span>
                            </div>

                        </div>
                        <div className='flex space-x-1'>
                            <span className='text-lmd'>{t("width")}</span>
                            <div className='flex flex-col '>
                                <input type="text" className='focus:outline-none text-center w-12 border-b text-lmd' value={data.width || ""} onChange={(e) => { data.width = Number(e.target.value) || undefined }} />
                                <span className=' text-center font-normal text-lsm text-red-300'>{data.err_width ? t(data.err_width) : undefined}</span>
                            </div>
                        </div>

                        <div className='flex space-x-1'>
                            <span className='text-lmd'>{t("high")}</span>
                            <div className='flex flex-col '>
                                <input type="text" className='focus:outline-none text-center w-12 border-b text-lmd' value={data.height || ""} onChange={(e) => { data.height = Number(e.target.value) || undefined }} />
                                <span className=' text-center font-normal text-lsm text-red-300'>{data.err_height ? t(data.err_height) : undefined}</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <span className='text-lmd '>{t("status")}</span>
                        <RadioGroup
                            data={dataActive}
                            primary={true}
                            value={data.status}
                            onChange={(value) => (data.status = value)}
                        />
                    </div>
                </div>
                {/* right */}
                <div className='py-9 w-1/2'>
                    <label className='text-lmd'>{t("note")}:</label>
                    <textarea
                        className='resize-none w-full border h-[144px] focus:outline-none border-gray-100 px-3 py-[10px]'
                        placeholder={t('note')!}
                        value={data.note || ""}
                        onChange={(e) => { data.note = e.target.value }}
                    />
                </div>
            </div>
            <div className='border flex py-2 px-4 justify-end '>
                <ButtonBase onClick={onClose} size='xs' template='ActionBase' label='Hủy bỏ' />
                <ButtonBase size='xs' template="ActionBlue" iconLeft="save" label='Lưu lại' onClick={() => { onAddNew() }} />
            </div>
        </div>
    );
});
