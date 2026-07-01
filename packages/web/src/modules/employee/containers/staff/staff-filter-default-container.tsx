import classNames from 'classnames';
import { StaffContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { TextIcon } from 'src/based/components/common/text-icon';
interface IProps {
    context: any
}
export const StaffFilterDefaultContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('staff');
    const { filter, onRefresh } = useContext(props.context) as StaffContextType;
    return (
        <div className='w-full px-3 py-1 space-x-3 flex flex-row border-t border-gray-100'>
            <TextIcon size='medium' label={t('status') + ':'} icon='diamond-outline' />
            <div className='flex flex-row space-x-2'>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-[10px] rounded-full bg-blue-50',
                        { 'bg-gray-100 ': filter.is_active !== 1 },
                        { 'bg-blue-50 ': filter.is_active == 1 }
                    )}
                    onClick={() => {
                        filter.is_active = 1;
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd text-blue-600 ',
                            { 'text-gray-500': filter.is_active !== 1 },
                            { 'text-blue-600 font-medium ': filter.is_active == 1 }
                        )}
                    >
                        {t('active')}
                    </span>
                </button>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-[10px] rounded-full bg-blue-50',
                        { 'bg-gray-100 ': filter.is_active !== 0 },
                        { 'bg-blue-50 ': filter.is_active == 0 }
                    )}
                    onClick={() => {
                        filter.is_active = 0;
                        // if (filter.status?.includes(0)) {
                        //     filter.status = filter.status.filter(x => x != 0)
                        // } else {
                        //     filter.status = [...filter.status, 0]
                        // }
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd text-blue-600 ',
                            { 'text-gray-500': filter.is_active !== 0 },
                            { 'text-blue-600 font-medium ': filter.is_active == 0 }
                        )}
                    >
                        {t('un_active')}
                    </span>
                </button>
            </div>
        </div>
    );
});
