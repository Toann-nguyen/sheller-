import classNames from 'classnames';
import { ManageRoleContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

interface IProps {
    context: any;
}
export const ManageRoleFilterDefault = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('manage-role');
    const { filter, onRefresh, setFilter } = useContext(props.context) as ManageRoleContextType;

    return (
        <div className='w-full px-3 py-1 space-x-3 flex flex-row border-t border-gray-100'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-[10px] rounded-full mr-[6px]',
                        { 'bg-gray-100 ': filter.status != 'stop_active' },
                        { 'bg-blue-50 ': filter.status == 'active' }
                    )}
                    onClick={() => {
                        let status: 'active' | 'stop_active' = 'active';
                        filter.status = status;
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd ',
                            { 'text-gray-500': filter.status != 'active' },
                            { 'text-blue-600 font-medium ': filter.status == 'active' }
                        )}
                    >
                        {t('active')}
                    </span>
                </button>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-[10px] rounded-full bg-gray-100',
                        { 'bg-gray-100 ': filter.status != 'stop_active' },
                        { 'bg-blue-50 ': filter.status == 'stop_active' }
                    )}
                    onClick={() => {
                        let status: 'active' | 'stop_active' = 'stop_active';
                        filter.status = status;
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd',
                            { 'text-gray-500': filter.status != 'stop_active' },
                            { 'text-blue-600 font-medium ': filter.status == 'stop_active' }
                        )}
                    >
                        {t('stop_active')}
                    </span>
                </button>
            </div>
        </div>
    );
});
