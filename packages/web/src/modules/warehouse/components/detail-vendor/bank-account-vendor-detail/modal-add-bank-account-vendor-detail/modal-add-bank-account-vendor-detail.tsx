import { useVendorDetailContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase, RadioGroup, Toast } from 'web-components';
import { SelecBanks } from 'web-container';

interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalAddBankAccountVendorDetail = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'modal_create_bank_account' });
    const { onValidateFormCreateBank, onCreateBank, dataCreateBank, setDataCreateBank, onResetFormBankAccount, isUpdateBankAccount, onUpdateBankAccount } = useVendorDetailContext();


    const dataRadioAccountType = [
        {
            value: 1,
            label: t('personal')
        },
        {
            value: 2,
            label: t('company')
        }
    ];

    const onCreate = async () => {
        try {
            let isValid = await onValidateFormCreateBank();
            if (isValid) {
                showLoading()
                const rs = await onCreateBank();
                if (rs.status) {
                    props.onCloseModal(false)
                    Toast(rs.message || "", "success")
                } else {
                    Toast(rs.message || "", "error")
                }
                hideLoading()
            }

        } catch (error) {
            console.log(error)
        }
    }

    const onUpdate = async (bankAccountId) => {
        try {
            let isValid = await onValidateFormCreateBank();
            if (isValid) {
                showLoading()
                const rs = await onUpdateBankAccount!(bankAccountId);
                if (rs.status) {
                    props.onCloseModal(false)
                    Toast(rs.message || "", "success")
                    // onRefresh();
                } else {
                    Toast(rs.message || "", "error")
                }
                hideLoading()
            }

        } catch (error) {
            console.log(error)
        }
    }

    const onSelectBank = (item) => {
        setDataCreateBank!(dataCreateBank!);
        dataCreateBank!.bankObject = item;
        dataCreateBank!.bank_id = item.id;
        dataCreateBank!.bank_code = item.code;
        dataCreateBank!.bank_bin = item.bin;
        dataCreateBank!.bank_name = item.name;
        dataCreateBank!.bank_short_name = item.shortName;
        dataCreateBank!.bank_logo = item.logo;
        dataCreateBank!.bank_transfer_supported = item.transferSupported;
        dataCreateBank!.bank_lookup_supported = item.lookupSupported;

    }
    return (
        <div className='flex flex-col w-full h-ful'>
            <div className='flex flex-row justify-between items-center h-[52px] w-full border-b px-4 border-gray-100'>
                <span className='text-llg text-black font-medium'>{!isUpdateBankAccount ? t('label_create') : t('label_update')}</span>
            </div>
            <div className='p-4 h-[196px]'>
                <div className='flex flex-row items-center space-x-2 py-1'>
                    <span className="w-[90px] flex-none text-right">{t('account_holder')}:</span>
                    <div className="flex flex-col w-full">
                        <input
                            className='border-b w-full focus:outline-none focus:border-blue-500 text-llg'
                            type="text"
                            placeholder={t("enter_account_holder")!}
                            value={dataCreateBank?.account_name}
                            onChange={(e) => dataCreateBank!.account_name = e.target.value}
                        />
                        {dataCreateBank?.errorAccountHolder && <span className='font-normal text-lsm text-red-300'>{t(dataCreateBank?.errorAccountHolder)}</span>}
                    </div>

                </div>
                <div className='flex flex-row items-center space-x-2 py-1'>
                    <span className="w-[90px] flex-none text-right">{t('bank_name')}:</span>
                    {/* <InputBank /> */}
                    <div className="flex flex-col w-full">
                        <SelecBanks
                            label={t('enter_bank') || ''}
                            placeholder={t('enter_bank') || ''}
                            onSelect={onSelectBank}
                            item={dataCreateBank?.bankObject}
                        />
                        {dataCreateBank?.errorBankName && <span className='font-normal text-lsm text-red-300'>{t(dataCreateBank?.errorBankName)}</span>}
                    </div>
                </div>
                <div className='flex flex-row items-center space-x-2 py-1'>
                    <span className="w-[90px] flex-none text-right">{t('account_number')}:</span>
                    <div className="flex flex-col w-full">
                        <input
                            className='border-b w-full focus:outline-none focus:border-blue-500 text-llg'
                            type="text"
                            placeholder={t("enter_account_number")!}
                            value={dataCreateBank?.account_number}
                            onChange={(e) => dataCreateBank!.account_number = e.target.value}
                        />
                        {dataCreateBank?.errorAccountNumber && <span className='font-normal text-lsm text-red-300'>{t(dataCreateBank?.errorAccountNumber)}</span>}
                    </div>

                </div>
                <div className='flex flex-row items-center space-x-2 py-1'>
                    <span className="w-[90px] flex-none text-right">{t('account_type')}:</span>
                    <RadioGroup
                        data={dataRadioAccountType}
                        value={dataCreateBank?.account_type}
                        onChange={(value) => dataCreateBank!.account_type = Number(value)}
                    />
                </div>
            </div>
            <div className='flex flex-row justify-end items-center h-[56px] space-x-2 px-3  border-t-[1px] border-gray-100'>
                <ButtonBase size='xs' label={t('label_cancel') || ''} onClick={() => {
                    props.onCloseModal(false)
                    onResetFormBankAccount();
                }} />

                {
                    !isUpdateBankAccount && <button className='text-white bg-blue-500 text-lmd font-medium cursor-pointer w-[109px] h-8 flex items-center justify-center gap-2'
                        onClick={() => {
                            onCreate();
                        }}
                    >
                        <IconBase icon='add-outline' size='16' color={Colors.white} />
                        {t('label_save')}
                    </button>
                }

                {
                    isUpdateBankAccount && <button className='text-white bg-blue-500 text-lmd font-medium cursor-pointer w-[109px] h-8 flex items-center justify-center gap-2'
                        onClick={() => {
                            onUpdate(dataCreateBank!.id);
                        }}
                    >
                        {isUpdateBankAccount && <IconBase icon='complete' size='16' color={Colors.white} />}
                        {t('label_confirm')}
                    </button>
                }
            </div>
        </div>
    )
});
