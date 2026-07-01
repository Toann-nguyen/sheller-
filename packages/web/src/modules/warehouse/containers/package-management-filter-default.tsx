import classNames from 'classnames';
import { PackagingTemplateManagementContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

interface IProps {
    context: any;
}
export const PackageManagementFilterDefaultContainer = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'packaging_management' });
    const { filter, onRefresh } = useContext(context) as PackagingTemplateManagementContextType
    return (
        <div className='flex flex-col w-full h-auto px-3 border-t border-gray-100 pt-2.5'>
            <div className='flex flex-row items-center mb-2 space-x-1'>
                <div>
                    <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-0.5 mr-3'>{t('status')}</span>
                </div>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-2.5 rounded-full mr-1.5',
                        { 'bg-gray-100 ': filter.active != 0 },
                        { 'bg-blue-50 ': filter.active == 0 }
                    )}
                    onClick={() => {
                        filter.active = 0;
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd ',
                            { 'text-gray-500': filter.active != 0 },
                            { 'text-blue-600 font-medium ': filter.active == 0 }
                        )}
                    >
                        {t('in_active')}
                    </span>
                </button>
                <button
                    className={classNames(
                        'flex items-center justify-center py-1 px-2.5 rounded-full ',
                        { 'bg-gray-100 ': filter.active != 1 },
                        { 'bg-blue-50 ': filter.active == 1 }
                    )}
                    onClick={() => {
                        filter.active = 1;
                        onRefresh();
                    }}
                >
                    <span
                        className={classNames(
                            'text-lmd',
                            { 'text-gray-500': filter.active != 1 },
                            { 'text-blue-600 font-medium ': filter.active == 1 }
                        )}
                    >
                        {t('active')}
                    </span>
                </button>
            </div>

        </div>
    );
});
