import classNames from 'classnames';
import { USING_TYPE } from 'core-model';
import { TemplateEmailContext, TemplateEmailContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { FilterSelectPersonCreate } from './filter-select-persont-create';

interface IProps {
    context: any;
}

export const TemplateEmailFilterDefault = observer((context: IProps) => {
    const [t, i18n, ready] = useTranslation('template-email');
    const { filter, onRefresh, isShowFilter } = useContext(
        TemplateEmailContext
    ) as TemplateEmailContextType;

    const dataFilter = [
        {
            id: USING_TYPE.CONTACT,
            label: t('contact')
        },
        {
            id: USING_TYPE.CUSTOMER,
            label: t('customer')
        },
        {
            id: USING_TYPE.AGENCY,
            label: t('agency')
        }
    ];
    const toggleItem = (itemId) => {
        const itemIndex = filter.used_for_entity!.indexOf(itemId);
        if (itemIndex === -1) {
            filter.used_for_entity = ([...filter.used_for_entity!, itemId]);
        } else {
            const updatedItems = [...filter.used_for_entity!];
            updatedItems.splice(itemIndex, 1);
            filter.used_for_entity = (updatedItems);
        }
    };



    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='tag-outline' size={14} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('useing')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter.used_for_entity!.includes(item.id) },
                                { 'bg-blue-50 ': filter.used_for_entity!.includes(item.id) }
                            )}
                            onClick={() => {
                                toggleItem(item.id);
                                onRefresh();
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter.used_for_entity!.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter.used_for_entity!.includes(item.id) }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            {isShowFilter &&
                <div className='flex flex-row items-center space-x-2 pb-3'>
                    <div className='flex flex-none flex-row space-x-1 items-center'>
                        <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('create_by')}:</span>
                    </div>
                    <div className="flex flex-row w-full ">
                        <FilterSelectPersonCreate context={context} />
                    </div>
                </div>
            }
        </div>
    );
});
