import { Dropdown } from 'antd';
import classNames from 'classnames';
import { AddressPOSContextType, CreateAddressPOSProvider, useCreateAddressPOSContext } from 'core-modules';
import { cacheService } from 'core-service';
import { observer } from 'mobx-react';
import { useContext, useReducer, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, CheckBox, IconBase, RadioGroup, Toast } from 'web-components';
import { SelectCityDistrictWard } from 'web-container';
import { InputLabel } from '../components/input-label';
import { UploadImagesPos } from './upload-images-pos';
interface IProps {
    context: any;
}

export const AddressPOSCreateContainer = observer((props: IProps) => {
    return (
        <CreateAddressPOSProvider context={props.context}>
            <AddressPOSCreate context={props.context} />
        </CreateAddressPOSProvider>
    );
});

const AddressPOSCreate = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('address-pos', { keyPrefix: 'create_address_pos' });
    const { setCreate, itemUpdate, onRefresh, isCreate } = useContext(props.context) as AddressPOSContextType;
    const { data, onSubmit, onClear } = useCreateAddressPOSContext();
    const [openSelectLeader, setOpenSelectLeader] = useState<boolean>(false);
    const [openSelectCashier, setOpenSelectCashier] = useState<boolean>(false);

    const [_, forceUpdate] = useReducer(x => x + 1, 0)

    const onAddNew = async () => {
        let res = await onSubmit();
        if (res.status) {
            Toast(t(res.message), 'success');
            onClose();
            onRefresh()
        }
    };
    const dataRadioStatusPos = [
        {
            value: 1,
            label: t('active')
        },
        {
            value: 0,
            label: t('un_active')
        }
    ];
    const dataRadioStatusWereHouse = [
        {
            value: 1,
            label: t('in_active')
        },
        {
            value: 0,
            label: t('un_active')
        }
    ];

    const onClose = () => {
        setCreate(false);
        onClear();
    }

    const renderDropdownLeader = () => {
        let users = cacheService.users;
        return (
            <div className='flex-none w-full bg-white h-[120px] border-[1px] border-gray-100 rounded'>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {users.map((item, index) => (
                        <button
                            key={index}
                            className='flex-none h-7 w-full'
                            onClick={() => {
                                data.leader = item;
                                setOpenSelectLeader(false);
                            }}
                        >
                            <div className='flex w-full h-full hover:bg-gray-50 items-center px-3'>
                                <span>{item.fullname}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    };
    const renderDropdownCashier = () => {
        let users = cacheService.users;
        return (
            <div className='flex-none w-full bg-white h-[120px] border-[1px] border-gray-100 rounded'>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {users.map((item, index) => (
                        <button
                            key={index}
                            className='flex-none h-7 w-full'
                            onClick={() => {
                                data.cashier = item;
                                setOpenSelectCashier(false);
                            }}
                        >
                            <div className='flex w-full h-full hover:bg-gray-50 items-center px-3'>
                                <span>{item.fullname}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    // const readFile = (file) => {
    //     if (file) {
    //         let item = new ImagesProductModel()
    //         item.image_link = URL.createObjectURL(file);
    //         item.id_mapping = v4();
    //         data.images = item;
    //         let uc = new UploadFileCase(file, file.name);
    //         uploadProcessService.doJob(uc, true, item.id_mapping).then(async (resFile) => {
    //             if (resFile) {
    //                 item.id = resFile.id;
    //             }
    //         })
    //     }
    // }

    return (
        <>
            <div className='w-full'>
                <div className='py-[14px] px-3 border-b border-gray-100 font-medium'>
                    <span className=' text-llg text-black'>{t('POS')}</span>
                </div>
                <div className='flex flex-row w-full pl-3'>
                    <div className='w-1/2 space-y-2 pt-[2px] pr-4'>
                        <InputLabel
                            size='large'
                            label={t('name')}
                            placeholder={t('enter_name')}
                            value={data.name}
                            onChange={(name) => (data.name = name!)}
                            error={data.errName}
                        />
                        {/* <div className='w-full flex flex-row space-x-2'>
                            <div className=' w-[130px] flex flex-row justify-end flex-none '>
                                <span>{t('city')}:</span>
                            </div>
                            <div className='w-full'>
                                <div className='w-full'>
                                    <SelectAdress
                                        type='city'
                                        callbackAdress={(value) => {
                                            if (value != data.city) {
                                                data.district = undefined;
                                                data.wards = undefined;
                                            }
                                            data.city = value;
                                        }}
                                        value={data.city}
                                    />
                                </div>
                                {data.errCity && (
                                    <span className=' font-normal text-lsm text-red-300'>{t(data.errCity)}</span>
                                )}
                            </div>
                        </div>
                        <div className='w-full flex flex-row space-x-2'>
                            <div className=' w-[130px] flex flex-row justify-end flex-none '>
                                <span>{t('district')}:</span>
                            </div>
                            <div className='w-full'>
                                <div className='w-full'>
                                    {data.city != undefined && (
                                        <SelectAdress
                                            type='district'
                                            disable={!data.city}
                                            provinceId={data.city.gso_id}
                                            callbackAdress={(value) => {
                                                if (value !== data.district) {
                                                    data.wards = undefined;
                                                }
                                                data.district = value;
                                            }}
                                            value={data.district}
                                        />
                                    )}
                                </div>
                                {data.errDistrict && data.city != undefined && (
                                    <span className=' font-normal text-lsm text-red-300'>{t(data.errDistrict)}</span>
                                )}
                            </div>
                        </div>
                        <div className='w-full flex flex-row space-x-2'>
                            <div className=' w-[130px] flex flex-row justify-end flex-none '>
                                <span>{t('ward')}:</span>
                            </div>
                            <div className='w-full'>
                                <div className='w-full'>
                                    {data.district != undefined && (
                                        <SelectAdress
                                            type='wards'
                                            disable={!data.district}
                                            districtId={data.district.gso_id}
                                            callbackAdress={(value) => {
                                                data.wards = value;
                                            }}
                                            value={data.wards}
                                        />
                                    )}
                                </div>
                                {data.errWards && data.district != undefined && (
                                    <span className=' font-normal text-lsm text-red-300'>{t(data.errWards)}</span>
                                )}
                            </div>
                        </div> */}
                        <InputLabel
                            size='medium'
                            label={t('address')}
                            placeholder={t('enter_address')}
                            value={data.address}
                            onChange={(address) => (data.address = address!)}
                            error={data.errAddress}
                        />
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-[130px] flex-none text-right"></span>
                            <div className="flex flex-col w-full">
                                <SelectCityDistrictWard
                                    placeholder={t("enter_address2")!}
                                    onSelect={(province, district, ward) => {
                                        data!.district = district
                                        data!.city = province
                                        data!.wards = ward
                                        // data!.district.district_gso_id = district.gso_id
                                        // data!.city.province_gso_id = province.gso_id
                                        // data!.wards.ward_gso_id = ward.gso_id
                                        forceUpdate();
                                    }}
                                    provinceProps={data?.city}
                                    districtProps={data?.district}
                                    wardProps={data.wards}
                                    displayValue={data?.city?.name ? `${data?.wards?.name} - ${data?.district?.name} - ${data?.city?.name}` : undefined}
                                />
                                {/* {data.errorProvince && <span className='font-normal text-lsm text-red-300'>{t(data.errorProvince)}</span>} */}
                            </div>

                        </div>
                        <InputLabel
                            size='medium'
                            label={t('phone')}
                            placeholder={t('enter_phone')}
                            value={data.phone_number}
                            onChange={(phone) => (data.phone_number = phone!)}
                            error={data.errPhoneNumber}
                        />
                        <InputLabel
                            size='medium'
                            label={t('tax')}
                            placeholder={t('enter_tax')}
                            value={data.tax}
                            onChange={(tax) => (data.tax = tax!)}
                            error={data.errTax}
                        />
                        <InputLabel
                            size='medium'
                            label={t('branch_name')}
                            placeholder={t('enter_branch_name')}
                            value={data.branch_name}
                            onChange={(branch_name) => (data.branch_name = branch_name!)}
                            error={data.errBranchName}
                        />
                        <div className='w-full flex flex-row space-x-2'>
                            <div className=' w-[130px] flex flex-row justify-end flex-none '>
                                <span className='font-normal'>{t('lead')}:</span>
                            </div>
                            <div className='w-full'>
                                <Dropdown
                                    dropdownRender={() => renderDropdownLeader()}
                                    open={openSelectLeader}
                                    placement='bottom'
                                    trigger={['click']}
                                    arrow={{ pointAtCenter: true }}
                                    onOpenChange={(value) => {
                                        setOpenSelectLeader(value);
                                    }}
                                >
                                    <div className='flex flex-row w-full items-center justify-between space-x-1 border-b-[1px] border-gray-100'>
                                        <span className={data.leader ? '' : 'text-gray-500'}>{data.leader ? data.leader.fullname : t('enter_lead')}</span>
                                        <IconBase icon='arrowdown' size={16} />
                                    </div>
                                </Dropdown>
                                {data.errLeader && (
                                    <span className=' font-normal text-lsm text-red-300'>{t(data.errLeader)}</span>
                                )}
                            </div>
                        </div>
                        <div className='w-full flex flex-row space-x-2'>
                            <div className=' w-[130px] flex flex-row justify-end flex-none '>
                                <span className='font-normal'>{t('cashier')}:</span>
                            </div>
                            <div className='w-full'>
                                <Dropdown
                                    dropdownRender={() => renderDropdownCashier()}
                                    open={openSelectCashier}
                                    placement='bottom'
                                    trigger={['click']}
                                    arrow={{ pointAtCenter: true }}
                                    onOpenChange={(value) => setOpenSelectCashier(value)}
                                >
                                    <div className='flex flex-row w-full items-center justify-between space-x-1 border-b-[1px] border-gray-100'>
                                        <span className={data.cashier ? '' : 'text-gray-500'}>{data.cashier ? data.cashier.fullname : t('enter_cashier')}</span>
                                        <IconBase icon='arrowdown' size={16} />
                                    </div>
                                </Dropdown>
                                {data.errCashier && (
                                    <span className=' font-normal text-lsm text-red-300'>{t(data.errCashier)}</span>
                                )}
                            </div>
                        </div>
                        <div className='w-full flex flex-row items-center space-x-[2px]'>
                            <div className=' w-[130px] flex-none flex flex-row justify-end'>
                                <span className='font-normal'>{t('status')}:</span>
                            </div>
                            <RadioGroup
                                className='w-full'
                                data={dataRadioStatusPos}
                                value={data.status}
                                onChange={(value) => (data.status = value)}
                            />
                        </div>
                        <div className='w-full space-y-[2px]'>
                            <div className='w-[130px] flex flex-row flex-none justify-end'>
                                <span className='font-normal'>{t('note')}:</span>
                            </div>
                            <div className='w-full pl-[78px]'>
                                <textarea
                                    className='border border-gray-200 w-full h-20 px-3 py-[10px] resize-none outline-none focus:border-blue-500'
                                    placeholder={t('enter_note') || ''}
                                    value={data.note}
                                    onChange={(note) => (data.note = note.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                    <div className='w-1/2 flex flex-col justify-between items-center pt-[25px]'>
                        {/* {isCreate && <UploadSingleImage
                            image={data?.image}
                            onChangeImage={(e) => {
                                readFile(e)
                            }}
                            id={data?.image_ids && data?.image_ids[0]}
                            imageSizeLabel="[16:9]"
                            width={250}
                            height={140}
                            className='w-[250x] h-[140px] text-lxs px-2 object-contain '
                        />} */}
                        <UploadImagesPos />
                    </div>
                </div>
                <div className='w-1/2 mb-3 pl-3 pr-[10px]'>
                    {!itemUpdate &&
                        <div className={classNames('w-full space-y-1 pl-1')}>
                            <CheckBox
                                label={t('create_auto_warehouse')!}
                                checked={data.has_warehouse}
                                primary={true}
                                onChange={() => (data.has_warehouse = !data.has_warehouse)}
                            />
                        </div>
                    }
                    {itemUpdate &&
                        <div className={classNames('w-full space-y-1 pl-1')}>
                            {itemUpdate?.warehouse && itemUpdate.warehouse?.length > 0 ?
                                <span className=' text-lmd text-orange-400 font-medium'>{t("has_warehouse")}</span>
                                :
                                <span className=' text-lmd text-orange-400 font-medium'>{t("no_warehouse")}</span>
                            }
                        </div>
                    }
                </div>
            </div>
            <div className='w-full px-3 py-[10px] flex flex-row justify-end border-t border-b border-gray-100'>
                <div className='flex flex-row space-x-2'>
                    <ButtonBase label={t('cancel')!} onClick={onClose} size='xs' />
                    <ButtonBase
                        iconLeft='add-outline'
                        label={itemUpdate ? t('update')! : t('add_new')!}
                        template='ActionBlueOutline'
                        size='xs'
                        onClick={onAddNew}
                    />
                </div>
            </div>
        </>
    );
});
