import { STATUS_POLICY_DISTRIBUTION, TYPE_SERVICE_POLICY_DISTRIBUTION } from 'core-model';
import {
    PolicyCreateOrUpdateProvider,
    PolicyDistributionContextType,
    PolicyDistributionCreateContext
} from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, InputEditing } from 'web-components';
import { PolicyDistributionInputCheckbox } from '../../../components/policy-distribution/policy-distribution-create/policy-distribution-checkbox';
import { PolicyDistributionRadio } from '../../../components/policy-distribution/policy-distribution-create/policy-distribution-radio';
import { DetailBrokerageService } from './policy-distribution-detail-brokerage-service';
import { DetailDistributionService } from './policy-distribution-detail-distribution-service';

interface IProps {
    context: any;
}

export const PolicyDistributionCreateContainer = (props: IProps) => {
    return (
        <PolicyCreateOrUpdateProvider>
            <PolicyDistributionCreate context={props.context} />
        </PolicyCreateOrUpdateProvider>
    );
};

export const PolicyDistributionCreate = observer((props: IProps) => {
    const { t, i18n, ready } = useTranslation('distribution-policy');
    const { setCreate, isCreate, setItemUpdate, itemUpdate } = useContext(
        props.context
    ) as PolicyDistributionContextType;
    const { data, onAddPolicy, onUpdatePolicy } = useContext(PolicyDistributionCreateContext);

    const onChange = (checked: boolean, value: number) => {
        data.onAddApplyServiceType(value, checked);
    };

    return (
        <div className='w-full flex flex-col  '>
            <div className='w-full px-3 h-12 flex items-center border-gray-100 border-b'>
                <span className='font-medium text-llg'>{t('policy_list')}</span>
            </div>
            <div className='w-full flex flex-col pt-3 pb-5 px-3'>
                <div className='w-full flex flex-col'>
                    <div className='w-full flex flex-row items-start space-x-2'>
                        <span className='w-[165px] text-end text-gray-900'>{t('name_policy')}:</span>
                        <div className='w-full flex flex-col items-start'>
                            <div className='w-full flex flex-row items-start space-x-5'>
                                <div className={`flex flex-row min-w-[700px]`}>
                                    <InputEditing
                                        value={data.name}
                                        className='w-full outline-none text-gray-900 font-medium bg-transparent'
                                        onChange={(value) => {
                                            data.name = value!;
                                        }}
                                        maxLength={200}
                                    />
                                </div>
                                <span className='text-gray-900'>
                                    {t('code')}: {data.code}
                                </span>
                            </div>
                            {data.errMessage.name && (
                                <span className='text-sx text-red-300'>{t(data.errMessage.name)}</span>
                            )}
                        </div>
                    </div>

                    <PolicyDistributionRadio
                        label={t('status')}
                        size='xs'
                        listItems={[
                            { label: t('active'), value: STATUS_POLICY_DISTRIBUTION.ACTIVE },
                            { label: t('lock'), value: STATUS_POLICY_DISTRIBUTION.LOCK }
                        ]}
                        onChange={(value) => {
                            data.status = value;
                            console.log(value);
                        }}
                        value={data.status}
                    />

                    <div className='w-full flex flex-row space-x-2 items-center'>
                        <span className='w-[165px] text-end text-gray-900'>{t('release_date')}:</span>
                        <div className='flex flex-row w-[700px] space-x-3'>
                            <span className='text-gray-900'>{data.releaseDate.toLocaleDateString('en-GB')}</span>
                        </div>
                    </div>

                    <PolicyDistributionInputCheckbox
                        label={t('apply')}
                        value={data.applyServiceType}
                        listItems={[
                            {
                                label: t('distribution_service'),
                                value: TYPE_SERVICE_POLICY_DISTRIBUTION.DISTRIBUTION_SERVICE
                            },
                            { label: t('brokerage_service'), value: TYPE_SERVICE_POLICY_DISTRIBUTION.BROKERAGE_SERVICE }
                        ]}
                        onChange={onChange}
                    />
                </div>

                <DetailDistributionService
                    show={data.applyServiceType.includes(TYPE_SERVICE_POLICY_DISTRIBUTION.DISTRIBUTION_SERVICE)}
                />

                <DetailBrokerageService
                    show={data.applyServiceType.includes(TYPE_SERVICE_POLICY_DISTRIBUTION.BROKERAGE_SERVICE)}
                />

                <div className='w-full flex flex-col space-y-1 mt-4'>
                    <span className='text-lg font-medium text-gray-900'>{t('other_regulations')}</span>
                    <textarea
                        className='w-full h-[120px] resize-none overflow-hidden border border-gray-100 outline-none rounded-sm py-[10px] px-3'
                        placeholder={t('enter_other_regulations')!}
                        style={{ wordWrap: 'break-word' }}
                        onChange={(e) => {
                            data.other = e.target.value;
                        }}
                        value={data.other}
                    />
                </div>
            </div>
            <div className='w-full flex flex-row justify-end items-center px-3 py-[10px] space-x-2 border-t border-b border-gray-100'>
                <ButtonBase
                    label={t('cancel')!}
                    size='xs'
                    type='button'
                    onClick={() => {
                        setCreate(false);
                        data.reset();
                        setItemUpdate(undefined);
                    }}
                />
                <ButtonBase
                    label={!itemUpdate ? t('add_new')! : t('update')!}
                    size='xs'
                    type='button'
                    template='ActionBlue'
                    iconLeft={!itemUpdate ? 'add-outline' : 'complete'}
                    onClick={() => {
                        !itemUpdate ? onAddPolicy!() : onUpdatePolicy!();
                    }}
                />
            </div>
        </div>
    );
});
