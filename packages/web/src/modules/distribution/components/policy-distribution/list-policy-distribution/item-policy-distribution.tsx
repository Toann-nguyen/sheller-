import { Dropdown, MenuProps, Modal, Switch } from 'antd';
import { PolicyDistributionModel, STATUS_POLICY_DISTRIBUTION } from 'core-model';
import { PolicyDistributionContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase, Toast } from 'web-components';

interface IProps {
    item: PolicyDistributionModel;
    context: any;
}

export const ItemPolicyDistribution = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('distribution-policy');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { itemUpdate, setItemUpdate, setCreate, onDeletePolicyDistribution } = useContext(
        context
    ) as PolicyDistributionContextType;

    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleOk = () => {
        onDeletePolicyDistribution && onDeletePolicyDistribution(item);
        Toast(t('message_delete_success'), 'success');
        setIsModalOpen(false);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const items: MenuProps['items'] = [
        {
            key: 'update',
            label: t('update'),
            onClick: () => {
                console.log('update', item);
                setItemUpdate(item);
                setCreate(true);
            }
        },
        {
            key: 'delete',
            label: t('delete'),
            onClick: () => {
                showModal();
            }
        }
    ];

    return (
        <div className='w-full h-[86px] flex flex-row items-center p-3 hover:shadow-md'>
            <div className='h-full w-full flex flex-col items-center'>
                <div className='w-full flex items-start'>
                    <span className='font-medium text-lg text-gray-900 text-start'>{item.name}</span>
                </div>
                <div className='h-full w-full flex items-start'>
                    <div className='w-2/5 min-w-[377px] h-full flex flex-col'>
                        <div className='flex flex-row items-center gap-1'>
                            <IconBase icon='detail-3' color={Colors.gray[700]} size={'16px'} />
                            <span className='text-gray-700'>
                                {t('last_time')}: {item.releaseDate.toLocaleDateString('en-GB')}
                            </span>
                        </div>
                        <div className='flex flex-row items-center gap-1'>
                            <IconBase icon='detail-3' color={Colors.gray[700]} size={'16px'} />
                            <span className='text-gray-700'>
                                {t('apply')}: {item.applyDate.toLocaleDateString('en-GB')} - {t('now')}
                            </span>
                        </div>
                    </div>

                    <div className='w-2/5 min-w-[485px] flex flex-col'>
                        <span className='text-gray-500'>{t('apply')}:</span>
                        <span className='text-gray-700 font-medium'>
                            {t(item.applyServiceType[0] === 0 ? 'distribution_service' : 'brokerage_service')}
                        </span>
                    </div>
                </div>
            </div>

            <div className='w-full h-full relative'>
                <div className='w-full h-full flex justify-end items-center pr-[60px]'>
                    <Switch
                        size='small'
                        checked={item.status === STATUS_POLICY_DISTRIBUTION.ACTIVE}
                        onChange={(e) =>
                            (item.status = e ? STATUS_POLICY_DISTRIBUTION.ACTIVE : STATUS_POLICY_DISTRIBUTION.LOCK)
                        }
                    />
                </div>
                <Dropdown menu={{ items }} trigger={['click']} className='absolute top-0 right-0'>
                    <div className='size-7 flex items-center justify-center cursor-pointer active:bg-gray-50 rounded-full'>
                        <IconBase icon='more-2' color={Colors.gray[500]} size={'16px'} />
                    </div>
                </Dropdown>
            </div>
            <Modal
                open={isModalOpen}
                closeIcon={false}
                centered={true}
                width={360}
                onCancel={handleCancel}
                className='modal-variable-contract'
                footer={() => (
                    <div className='w-full h-14 border-t flex justify-center items-center space-x-4'>
                        <ButtonBase
                            label={t('cancel')!}
                            size='xs'
                            type='button'
                            template='ActionOrangeOutline'
                            onClick={handleCancel}
                            className='w-[141px] h-8 flex items-center justify-center'
                        />
                        <ButtonBase
                            label={t('confirm')!}
                            size='xs'
                            type='button'
                            template='ActionBlue'
                            onClick={handleOk}
                            className='w-[141px] h-8 flex items-center justify-center'
                        />
                    </div>
                )}
            >
                <div className='w-full flex flex-col items-center space-y-1'>
                    <div className='w-full h-[52px] px-4 flex items-center justify-between border-b'>
                        <span className='text-lg font-medium text-black'>{t('notification')}</span>
                        <div
                            className='size-7 rounded-full active:bg-gray-50 flex items-center justify-center'
                            onClick={handleCancel}
                        >
                            <IconBase
                                icon='close-outline'
                                className='cursor-pointer'
                                size='20px'
                                color={Colors.black}
                            />
                        </div>
                    </div>
                    <div className='pt-3 pb-5 w-full flex flex-col'>
                        <div className='w-full flex justify-center items-center space-x-1 pt-3'>
                            <IconBase icon='warning' color='#ED6E33' size={'24px'} />
                            <span className='text-lg font-medium text-orange-400'>{t('note')}:</span>
                        </div>
                        <div className='w-full flex flex-col items-center justify-center'>
                            <span className='text-black'>{t('warning_letter_delete')}</span>
                            <span className='text-black'>{item.name}</span>
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
});
