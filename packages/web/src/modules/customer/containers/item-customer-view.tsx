import classNames from 'classnames';
import { CustomerModel } from 'core-model';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';
// import '../containers/modal-assign-quick/modal-assign-quick.css';
interface IProps {
    item: CustomerModel;
    className?: string;
    template?: 'assign' | 'eviction';
}
export const ItemCustomerView = ({ item, className, template }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact');
    return (
        <div className={classNames('flex flex-col ' + className)}>
            <div className='w-full pr-3 flex flex-row justify-between'>
                <div className='space-x-1 flex flex-row items-center'>
                    <span className=' text-llg font-medium text-black '>
                        {item.fullname}
                    </span>

                </div>
            </div>
            <div className='w-full flex flex-row'>
                <div className=' w-1/2 pr-3 space-y-1'>
                    <div>
                        <div className='flex space-x-[50px]'>
                            {item.phone_number && (
                                <div className='flex flex-row items-center space-x-1'>
                                    <IconBase icon='call-outline' size={16} />
                                    <span className='text-lmd'>{item.phone_number}</span>
                                </div>
                            )}
                            {item.email && (
                                <div className='flex flex-row items-center space-x-1'>
                                    <IconBase icon='mail-outline' size={16} />
                                    <span className=''>{item.email}</span>
                                </div>
                            )}
                        </div>
                        <div className='flex flex-row items-center mb-1 space-x-1'>
                            <IconBase icon='clock-outline' size={16} />
                            <span className=''>
                                {t('created_date')}:{' '}
                                {moment(item.created_at, 'YYYY-MM-DD HH:mm:ss').format('DD/MM/YYYY')}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
