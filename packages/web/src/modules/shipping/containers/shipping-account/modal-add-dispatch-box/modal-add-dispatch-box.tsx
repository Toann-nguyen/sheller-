import { Dropdown } from 'antd';
import classNames from 'classnames';
import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase, InputEditing, RadioGroup } from 'web-components';
import { SelectAdress } from 'web-container';
import { cacheService } from '../../../../../../../core/src/based/services/CacheService';
import { useAddStoreContext } from '../../../../../../../core/src/modules/shipping';

interface IProps {
    onCloseModal: (value?: boolean) => void;
    style: 'storehouse' | 'store';
}
export const ModalDispatchBox = observer(({ onCloseModal, style }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'modal' });
    const [openSelect, setOpen] = useState<boolean>(false);
    const { data } = useAddStoreContext();
    useEffect(() => {
        data.style = style;
    }, [style]);
    const renderDropdown = () => {
        let users = cacheService.users;
        return (
            <div className='flex-none w-full bg-white h-[120px] border-[1px] border-gray-100 rounded'>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {users.map((item, index) => (
                        <button
                            key={index}
                            className='flex-none h-7 w-full'
                            onClick={() => {
                                data.responsible = item;
                                setOpen(false);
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

    return (
        <div className={classNames('flex flex-col w-[691px] h-[490px] rounded justify-between')}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('label')}</span>
                    <button onClick={() => onCloseModal(undefined)}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex flex-col justify-center w-full h-full py-2 space-y-2'>
                <div className='flex flex-row items-center justify-start space-x-2'>
                    <div className='flex-none w-[150px] text-end'>
                        <span className='text-llg text-black font-medium'>{t('location')}:</span>
                    </div>
                    <div className='w-9/12 pl-3'>
                        <InputEditing
                            placeholder={t('location_placeholder') || ''}
                            className='w-full'
                            autoFocus
                            value={data.name}
                            onChange={(value) => {
                                if (value) data.name = value;
                            }}
                        />
                    </div>
                </div>
                <div className='flex flex-row items-center justify-start'>
                    <div className='flex-none w-[150px] text-end'>
                        <span>{t('style')}:</span>
                    </div>
                    <div className='flex w-9/12'>
                        <RadioGroup
                            data={[
                                {
                                    label: t('storehouse'),
                                    value: 'storehouse'
                                },
                                {
                                    label: t('store'),
                                    value: 'store'
                                }
                            ]}
                            value={data.style}
                            className='text-2lmd'
                            onChange={(value) => {
                                data.style = value;
                            }}
                        />
                    </div>
                </div>
                <div className='flex flex-row items-center justify-start space-x-2'>
                    <div className='flex-none w-[150px] text-end'>
                        <span>{t('adress')}:</span>
                    </div>
                    <div className='w-9/12 pl-3'>
                        <InputEditing
                            placeholder={t('adress_placeholder') || ''}
                            className='w-full'
                            autoFocus
                            value={data.adress}
                            onChange={(value) => {
                                if (value) data.adress = value;
                            }}
                        />
                    </div>
                </div>
                <div className='flex flex-row items-center justify-start space-x-2'>
                    <div className='flex-none w-[150px] text-end'>
                        <span>{t('city')}:</span>
                    </div>
                    <div className='flex w-9/12'>
                        <SelectAdress
                            type='city'
                            callbackAdress={(value) => {
                                data.city = value;
                                console.log('dddd', value);
                            }}
                            value={data.city}
                        />
                    </div>
                </div>

                <div className='flex flex-row items-center justify-start space-x-2'>
                    <div className='flex-none w-[150px] text-end'>
                        <span>{t('district')}:</span>
                    </div>
                    <div className='flex w-9/12'>
                        {data.city != undefined && (
                            <SelectAdress
                                type='district'
                                disable={!data.city}
                                provinceId={data.city.gso_id}
                                callbackAdress={(value) => {
                                    data.district = value;
                                }}
                                value={data.district}
                            />
                        )}
                    </div>
                </div>

                <div className='flex flex-row items-center justify-start space-x-2'>
                    <div className='flex-none w-[150px] text-end'>
                        <span>{t('wards')}:</span>
                    </div>
                    <div className='flex w-9/12'>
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
                </div>

                <div className='flex flex-row items-center justify-start space-x-2'>
                    <div className='flex-none w-[150px] text-end'>
                        <span>{t('responsible')}:</span>
                    </div>
                    <div className='flex w-9/12'>
                        <Dropdown
                            dropdownRender={() => renderDropdown()}
                            open={openSelect}
                            placement='bottom'
                            trigger={['click']}
                            arrow={{ pointAtCenter: true }}
                            onOpenChange={(value) => setOpen(value)}
                        >
                            <div className='flex flex-row w-full items-center justify-between space-x-1 border-b-[1px] border-gray-100'>
                                <span>{data.responsible ? data.responsible.fullname : undefined}</span>
                                <IconBase icon='arrowdown' />
                            </div>
                        </Dropdown>
                    </div>
                </div>
                <div className='flex flex-row items-center justify-start space-x-2'>
                    <div className='flex-none w-[150px] text-end'>
                        <span>{t('phone_number')}:</span>
                    </div>
                    <div className='w-9/12 pl-3'>
                        <InputEditing
                            placeholder={t('phone_number_placeholder') || ''}
                            className='w-full'
                            autoFocus
                            value={data.phone_number}
                            onChange={(value) => {
                                if (value) data.phone_number = value;
                            }}
                        />
                    </div>
                </div>
                <div className='flex flex-row items-center justify-start'>
                    <div className='flex-none w-[150px] text-end'>
                        <span>{t('status')}:</span>
                    </div>
                    <div className='flex w-9/12'>
                        <RadioGroup
                            data={[
                                {
                                    label: t('using'),
                                    value: 'using'
                                },
                                {
                                    label: t('stop_using'),
                                    value: 'stop_using'
                                }
                            ]}
                            value={data.status}
                            className='text-2lmd'
                            onChange={(value) => {
                                data.status = value;
                            }}
                        />
                    </div>
                </div>
                <div className='flex flex-row items-start justify-start space-x-2'>
                    <div className='flex-none w-[150px] text-end'>
                        <span>{t('note')}:</span>
                    </div>
                    <div className='flex-none h-[67px] w-9/12'>
                        <div className='flex w-full h-full border-[1px]'>
                            <textarea
                                placeholder={t('note_placeholder') || ''}
                                style={{ border: '1px' }}
                                className='w-full h-full pl-3 pt-[10px] text-md boder-[1px] border-gray-100'
                            ></textarea>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex-none h-[56px] w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase size='xs' label={t('button_cancel') || ''} onClick={() => onCloseModal(undefined)} />
                    <ButtonBase
                        template='ActionBaseBorder'
                        size='xs'
                        label={t('button_save') || ''}
                        onClick={() => onCloseModal(undefined)}
                    />
                </div>
            </div>
        </div>
    );
});
