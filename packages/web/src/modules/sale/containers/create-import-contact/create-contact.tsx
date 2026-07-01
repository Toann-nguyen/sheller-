import { GENDER_TYPE, LANGAUGE_TYPE } from 'core-model';
import { ContactsContextType, CreateContactProvider } from 'core-modules';
import { IResponseSource } from 'core-server';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DatePickerWithoutFormIcon } from 'src/based/components/custom/DatePickerWithoutFormIcon';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, CollapseExtend, IconBase, InputEditing, RadioGroup, Toast } from 'web-components';
import { AddSourceContact } from '../../components/import-contact/add-source-contact';
import { ItemSource } from '../../components/import-contact/item-source';

interface IProps {
    context: any
}

export const CreateContactContainer = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'createContact' });
    const [provider, setProvider] = useState<CreateContactProvider>(new CreateContactProvider())
    const [showDetail, setShowDetail] = useState<boolean>(false);
    const { itemUpdate, setCreate, onRefresh, isCreate, setItemUpdate } = useContext(context) as ContactsContextType;
    const [sourceView, setSourceView] = useState<IResponseSource[]>([]);
    const [isOpenWarehouse, setOpenWarehouse] = useState<boolean>(false);
    const divRef = useRef<HTMLDivElement>(null)
    const { cacheStore } = useCoreStores()

    useEffect(() => {
        setSourceView(cacheStore.sources.slice(0, 4))
    }, [cacheStore.sources])

    useEffect(() => {
        if (!isCreate) {
            setProvider(new CreateContactProvider());
        }
    }, [isCreate])

    useMemo(async () => {
        if (!itemUpdate) return;
        await provider.initDataUpdate(itemUpdate);
        let source = cacheStore.sources.filter(x => itemUpdate.source.includes(x.code))
        if (source.length > 0)
            setSourceView(source);
    }, [itemUpdate])

    const onSubmit = async () => {
        try {
            let res;
            showLoading();
            if (provider.id)
                res = await provider.onUpdate()
            else
                res = await provider.onSubmit()
            hideLoading();
            if (!res) return;
            if (res?.Status) {
                Toast(t("check_duplicate"), 'success')
                onRefresh()
                setCreate(false)
            } else {
                Toast(res?.Message || "", 'error')
            }
        } catch (error) {
            hideLoading();
        }
    }

    const onCancel = () => {
        setCreate(false)
        setItemUpdate(undefined)
    }

    useEffect(() => {
        if (isCreate || itemUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreate, itemUpdate])

    return (
        <div ref={divRef} className='w-full pt-4 space-y-2 '>
            <div className='w-full flex flex-row pl-3'>
                <div className='w-1/2 pl-1 space-y-3'>
                    <div className='flex flex-row space-x-2 items-baseline'>
                        <div className='w-6 h-6 bg-blue-300 rounded-full flex justify-center items-center font-medium'>
                            <span className=' text-lmd text-white'>1</span>
                        </div>
                        <span className='text-llg font-medium'>{t('basic_information')}</span>
                    </div>
                    <div className=' space-y-1'>
                        <div className='w-full flex flex-col space-y-2'>
                            <div className='w-full flex space-x-2'>
                                <div className=' w-24 flex-none flex justify-end'>
                                    <span className='text-llg'>{t('name')}:</span>
                                </div>
                                <div className='w-full'>
                                    <InputEditing
                                        onBlur={() => { }}
                                        autoFocus
                                        value={provider.fullname}
                                        onChange={(name) => provider.fullname = name}
                                        placeholder={t('enter_name')!}
                                        className=' text-llg'
                                    />
                                    {provider.errName && (
                                        <span className=' font-normal text-lsm text-red-300'>
                                            {t(provider.errName)}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className='w-full flex space-x-2 group2'>
                                <div className='w-24 flex-none flex justify-end'>
                                    <span className=' text-2lmd font-normal'>{t('phone_number')}:</span>
                                </div>
                                <div className='w-full'>
                                    <div className='flex items-end w-full'>
                                        <div className='w-full'>
                                            {provider.phones.map((item, index) =>
                                                <div key={index} className='group2 w-full'>
                                                    <div className='flex flex-row items-center space-x-2 w-full'>
                                                        <InputEditing
                                                            onBlur={() => { }}
                                                            autoFocus
                                                            value={item.phone}
                                                            onChange={(value) => { item.phone = value }}
                                                            placeholder={t('enter_phone')!}
                                                            className='text-2lmd '
                                                        />
                                                        {provider.phones.length > 1 &&
                                                            <button onClick={() => provider.onRemoveItemPhone(item)}
                                                                className='hidden group2-hover:block group2-hover:text-red-300'>
                                                                <IconBase icon='delete-outline' size={"16px"} color="currentColor" />
                                                            </button>
                                                        }
                                                    </div>

                                                    {!!item.err && (
                                                        <span className='text-lsm font-normal text-red-300'>
                                                            {t(item.err)}
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        {provider.phones.length < 3 && (
                                            <button onClick={provider.onAddPhone} className='group2-hover:block hidden  items-center hover: bg-transparent'>
                                                <div className='flex flex-row space-x-[2px]'>
                                                    <IconBase icon='add-outline' size={12} color={Colors.blue[400]} />
                                                    <span className=' text-lsm font-normal text-blue-400'>Thêm</span>
                                                </div>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className='w-full flex space-x-2 group2'>
                                <div className='w-24 flex-none flex justify-end'>
                                    <span className=' text-2lmd font-normal'>{t('email')}:</span>
                                </div>
                                <div className='w-full'>
                                    <div className='flex items-end w-full'>
                                        <div className='w-full'>
                                            {provider.emails.map((item, index) =>
                                                <div className='group2' key={index}>
                                                    <div className='flex flex-row items-center space-x-2 w-full'>
                                                        <InputEditing
                                                            onBlur={() => { }}
                                                            autoFocus
                                                            value={item.email}
                                                            onChange={(value) => { item.email = value }}
                                                            placeholder={t('enter_email')!}
                                                            className='text-2lmd'
                                                        />
                                                        {provider.emails.length > 1 &&
                                                            <button onClick={() => provider.onRemoveItemEmail(item)}
                                                                className='hidden group2-hover:block group2-hover:text-red-300'>
                                                                <IconBase icon='delete-outline' size={"16px"} color="currentColor" />
                                                            </button>
                                                        }
                                                    </div>
                                                    {item.err && (
                                                        <span className='text-lsm font-normal text-red-300'>
                                                            {t(item.err)}
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                        {provider.emails.length < 3 && (
                                            <button onClick={provider.onAddEmail} className='mb-1 group2-hover:block hidden hover:bg-transparent'>
                                                <div className='flex flex-row  space-x-[2px]  items-center'>
                                                    <IconBase icon='add-outline' size={12} color={Colors.blue[400]} />
                                                    <span className=' text-lsm font-normal text-blue-400'>{t("add")}</span>
                                                </div>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                            {provider.errPhoneOrEmail &&
                                <div className='flex space-x-2'>
                                    <div className='w-24'></div>
                                    <span className='text-lsm font-normal text-red-300'>{t(provider.errPhoneOrEmail)}</span>
                                </div>
                            }
                            <div className='w-full flex space-x-2 group2'>
                                <div className='w-24 flex-none flex justify-end'>
                                    <span className=' text-2lmd font-normal'>FB Profile:</span>
                                </div>
                                <div className='flex flex-row items-center space-x-2 w-full'>
                                    <InputEditing
                                        onBlur={() => { }}
                                        autoFocus
                                        value={provider.acc_facebook_link}
                                        onChange={(value) => { provider.acc_facebook_link = value }}
                                        placeholder={"Link..."}
                                        className='text-2lmd'
                                    />

                                </div>
                            </div>


                            {/* <div className='w-full flex space-x-2 '>
                                <div className=' w-24 flex-none flex justify-end mt-1'>
                                    <span className=' text-2lmd font-normal'>{t('save_as')}:</span>
                                </div>
                                <div className='w-full'>
                                    <Dropdown
                                        trigger={["click"]}
                                        open={isOpenWarehouse}
                                        onOpenChange={(value) => setOpenWarehouse(value)}
                                        overlayStyle={{ zIndex: 9999 }}
                                        dropdownRender={()=>
                                            <DropdownWarehouse
                                                itemSelected={provider.owarehouse_id}
                                                callbackItemSelected={(item) => {
                                                    provider.owarehouse = item;
                                                    if (item.id !== null) {
                                                        provider.owarehouse_id = item.id;
                                                    } else {
                                                        provider.owarehouse_id = undefined;
                                                    }
                                                    setOpenWarehouse(false)
                                                }} />
                                        }>
                                        {provider.owarehouse ?
                                            <button
                                                onClick={() => setOpenWarehouse(true)}
                                                className='flex flex-none items-center'>
                                                <div className="border rounded space-x-2 px-1">
                                                    <IconBase icon="database" size={16} />
                                                    <span className="font-normal text-2lmd">{provider.owarehouse.name}</span>
                                                </div>
                                            </button>
                                            :
                                            <button
                                                onClick={() => setOpenWarehouse(true)}
                                                className='flex flex-none items-center'>
                                                <div className="border rounded space-x-2 px-1">
                                                    <IconBase icon="database" size={16} />
                                                    <span className="font-normal text-2lmd">{t('select_warehouse')}</span>
                                                </div>
                                            </button>
                                        }
                                    </Dropdown>
                                    {provider.errOwarehouse && (
                                        <span className='text-lsm font-normal text-red-300'>
                                            {t(provider.errOwarehouse)}
                                        </span>
                                    )}
                                </div>
                            </div> */}
                            <CollapseExtend isOpen={showDetail}>
                                <div className=' space-y-2'>
                                    <div className='w-full flex space-x-2'>
                                        <div className='w-24 flex-none flex justify-end'>
                                            <span className=' text-2lmd font-normal'>{t('company')}:</span>
                                        </div>
                                        <div className='w-full'>
                                            <InputEditing
                                                onBlur={() => { }}
                                                autoFocus
                                                value={provider.company}
                                                onChange={(value) => provider.company = value}
                                                placeholder={t('enter_company')!}
                                                className=' text-2lmd font-normal'
                                            />
                                        </div>
                                    </div>
                                    <div className='w-full flex space-x-2'>
                                        <div className='w-24 flex-none flex justify-end'>
                                            <span className=' text-2lmd font-normal'>{t('position')}:</span>
                                        </div>
                                        <div className='w-full'>
                                            <InputEditing
                                                onBlur={() => { }}
                                                autoFocus
                                                value={provider.position}
                                                onChange={(value) => provider.position = value}
                                                placeholder={t('enter_position')!}
                                                className=' text-2lmd font-normal'
                                            />
                                        </div>
                                    </div>
                                    <div className='w-full flex space-x-2 '>
                                        <div className='w-24 flex-none flex justify-end'>
                                            <span className=' text-2lmd font-normal'>{t('address')}:</span>
                                        </div>
                                        <div className='w-full'>
                                            <InputEditing
                                                onBlur={() => { }}
                                                autoFocus
                                                value={provider.address}
                                                onChange={(value) => provider.address = value}
                                                placeholder={t('enter_address')!}
                                                className=' text-2lmd font-normal'
                                            />
                                        </div>
                                    </div>
                                    <div className='w-full flex space-x-2 '>
                                        <div className='w-24 flex-none flex justify-end'>
                                            <span className=' text-2lmd font-normal'>{t('date_of_birth')}:</span>
                                        </div>
                                        <DatePickerWithoutFormIcon
                                            placeholder='Nhập ngày sinh'
                                            format='DD/MM/YYYY'
                                            date={provider.dob}
                                            onChange={(value) => provider.dob = value}
                                        />
                                    </div>
                                    <div className='w-full flex space-x-2 '>
                                        <div className='w-24 flex-none flex justify-end'>
                                            <span className=' text-2lmd font-normal'>{t('gender')}:</span>
                                        </div>
                                        <div className='w-full'>
                                            <RadioGroup
                                                data={[
                                                    {
                                                        label: t('female'),
                                                        value: GENDER_TYPE.FEAMALE
                                                    },
                                                    {
                                                        label: t('male'),
                                                        value: GENDER_TYPE.MALE
                                                    },
                                                    {
                                                        label: t('other'),
                                                        value: GENDER_TYPE.OTHER
                                                    }
                                                ]}
                                                className='text-2lmd'
                                                onChange={(value) => provider.gender = Number(value) as any}
                                                value={String(provider.gender)}
                                            />
                                        </div>
                                    </div>
                                    <div className='w-full flex space-x-2 '>
                                        <div className='w-24 flex-none flex justify-end'>
                                            <span className=' text-2lmd font-normal'>{t('language')}:</span>
                                        </div>
                                        <div className='w-full flex flex-row space-x-6 items-center'>
                                            <RadioGroup
                                                data={[
                                                    {
                                                        label: t('vietnamese'),
                                                        value: LANGAUGE_TYPE.VIETNAMESE
                                                    },
                                                    {
                                                        label: t('japanese'),
                                                        value: LANGAUGE_TYPE.JAPANESE
                                                    }
                                                ]}
                                                className='text-2lmd'
                                                onChange={(value) => provider.language = Number(value) as any}
                                                value={String(provider.language)}
                                            />
                                            {/* <div className='flex flex-row space-x-[2px] items-center'>
                                                <IconBase icon='add-outline' size={12} color={Colors.blue[400]} />
                                                <span className=' text-lsm font-normal text-blue-400'>
                                                    {t('other')}
                                                </span>
                                            </div> */}
                                        </div>
                                    </div>
                                    <div className='w-full flex space-x-2 '>
                                        <div className='w-24 flex-none flex justify-end'>
                                            <span className=' text-2lmd font-normal'>{t('note')}:</span>
                                        </div>
                                        <div className='w-full'>
                                            <InputEditing
                                                onBlur={() => { }}
                                                autoFocus
                                                value={provider.note}
                                                onChange={(value) => provider.note = value}
                                                placeholder={t('enter_note')!}
                                                className=' text-2lmd font-normal'
                                            />
                                        </div>
                                    </div>
                                </div>
                            </CollapseExtend>

                        </div>
                        <button className='w-full flex justify-center items-center self-center'>
                            <span
                                onClick={() => setShowDetail(!showDetail)}
                                className='font-normal text-3xs text-blue-400 underline'
                            >
                                {showDetail ? t('hide_details') : t('more_details')}
                            </span>
                        </button>
                    </div>
                </div>
                <div className='w-1/2 pl-3 space-y-3 pr-8'>
                    <div className='flex flex-row space-x-2 items-baseline'>
                        <div className='w-6 h-6 bg-blue-300 rounded-full flex justify-center items-center font-medium'>
                            <span className=' text-lmd text-white'>2</span>
                        </div>
                        <span className=' text-llg font-medium'>{t('source_and_interested_products')}</span>
                    </div>
                    <div className='space-y-2'>
                        <div className='items-start w-full flex flex-row space-x-2 group'>
                            <div className='w-24 flex-none flex justify-end'>
                                <span className='font-normal text-2lmd'>{t('source')}:</span>
                            </div>
                            <div className='w-full'>
                                <div className='flex flex-row gap-2 items-center w-2/3 flex-wrap'>
                                    {sourceView.map((item, index) =>
                                        <ItemSource label={item.name || ""}
                                            key={index}
                                            checked={provider.source?.includes(item.code!)}
                                            onChange={() => {
                                                if (!provider.source?.includes(item.code!))
                                                    provider.source = [...provider.source || [], item.code!]
                                                else {
                                                    provider.source = provider.source?.filter(x => x != item.code);
                                                }
                                            }}
                                        />
                                    )}

                                </div>
                                <AddSourceContact excludeIds={sourceView.map(x => x.code!)}
                                    onSelect={(item) => {
                                        setSourceView([...sourceView, item]);
                                        provider.source = [item.code!, ...provider.source || []];
                                    }} />
                            </div>
                        </div>
                        {/* <div className='w-full flex flex-row space-x-2'>
                            <div className='w-24 flex-none flex justify-end'>
                                <span className='font-normal text-2lmd'>{t('care_about')}:</span>
                            </div>
                            <div className='w-full'>
                                {provider.products.map((item, index) =>
                                    <div key={index} className="flex flex-row space-x-2 items-center">
                                        {item.image_ids && item.image_ids.length > 0 ?
                                            <ImageView id={item.image_ids[0]} className="w-9 h-9" />
                                            :
                                            <img src={item.logo} className="w-9 h-9" />
                                        }
                                        <div className='flex flex-col'>
                                            <span className='text-gray-900'>{item.name}</span>
                                            <span className='text-lsm text-gray-700'>SKU: {item.sku}</span>
                                        </div>
                                    </div>
                                )}
                                <SelectProductContainer label="Thêm"
                                    excludeIds={provider.products?.map(x => x.id!)}
                                    onSelect={(item) => {
                                        provider.onAddProduct(item)

                                    }} />
                            </div>
                        </div> */}
                    </div>
                </div>
            </div>
            <div className='flex flex-row space-x-2 justify-end py-3 pr-3 border-t border-b border-gray-100'>
                <ButtonBase label={t('cancel')!}
                    onClick={onCancel}
                    template='ActionBase'
                    size='small'
                />
                <ButtonBase
                    iconLeft='save-outline'
                    size='small'
                    label={provider.id ? t('update')! : t('add_new')!}
                    onClick={onSubmit}
                    template='ActionBlue'
                />

            </div>
        </div>
    );
})
