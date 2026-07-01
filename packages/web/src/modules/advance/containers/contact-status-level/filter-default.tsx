import classNames from 'classnames';
import { ContactLevelStatusContextType, ContactStatusLevelContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { DropdownSelectionProduct } from 'src/based/containers/dropdown-selection-product';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
import { FilterSelectPersonCreate } from './filter-select-persont-create';

interface IProps {
    context: any;
}

export const ContactLevelFilterDefualt = observer((context: IProps) => {
    const [t, i18n, ready] = useTranslation("contact-status-level");
    const { filter, onRefresh, isShowFilter } = useContext(
        ContactStatusLevelContext
    ) as ContactLevelStatusContextType;

    const dataFilter = [
        {
            id: 1,
            label: t('active')
        },
        {
            id: 0,
            label: t('lock')
        },
    ];

    const onTriggerFilter = () => {
        onRefresh()
    }
    const onUnSortFilter = () => {
        filter.create_by = []
        filter.product = undefined
        filter.created_by_id = undefined
        filter.product_ids = undefined
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 py-2 space-y-1.5 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': filter.is_active != item.id },
                                { 'bg-blue-50 ': filter.is_active == item.id }
                            )}
                            onClick={() => {
                                filter.is_active = item.id;
                                onRefresh();
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': filter.is_active != item.id },
                                    { 'text-blue-600 font-medium': filter.is_active == item.id }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            {isShowFilter &&
                <div className='flex flex-row items-center space-x-2'>
                    <div className='flex flex-none flex-row space-x-1 items-center'>
                        <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('person_create')}:</span>
                    </div>
                    <div className="flex flex-row w-full">
                        <FilterSelectPersonCreate />
                    </div>
                </div>
            }
            {(isShowFilter) &&
                <div className='w-full flex flex-row items-center'>
                    <div className='flex flex-row items-center'>
                        <IconBase icon='profile-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('product')}:</span>
                    </div>
                    <DropdownSelectionProduct onSelect={(item) => filter.product = item}>
                        <button
                            className={classNames(
                                'flex items-center justify-center space-x-1 py-1 px-[10px] rounded-full bg-blue-50 ',
                            )}
                            onClick={() => {
                                filter.product = undefined
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600 font-medium',
                                )}
                            >
                                {filter.product?.name || t("all")}
                            </span>
                            <IconBase icon='close-outline' size={16} color={Colors.gray[500]} />
                        </button>
                    </DropdownSelectionProduct>
                </div>
            }
            {isShowFilter && <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
                <ButtonBase
                    label={t('cancel_filter') || ''}
                    size='xs'
                    onClick={() => onUnSortFilter()}
                    template='ActionBase'
                />
                <ButtonBase
                    label={t("apply") || ""}
                    size='xs'
                    onClick={() => onTriggerFilter()}
                    template={"ActionBlue"}
                    iconLeft='complete'
                />
            </div>}
        </div>
    );
});
