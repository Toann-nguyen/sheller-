import { Dropdown } from 'antd';
import { IBaseContextType } from 'core-context';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { ButtonIcon, IconBase } from 'web-components';
interface IProps<T, F> {
    label?: string;
    context?: any;
    deleteMulti?: boolean;
    printBarcode?: boolean;
}
export const ListToolbar2 = <T, F>({ label, context, deleteMulti, printBarcode }: IProps<T, F>) => {
    const { indexPage, pageSize, setPageSize, onRefresh, filter, total, onNext, onPrev, data, dataSelect, setDataSelect, onDelete } = useContext(
        context
    ) as IBaseContextType<T, F>;
    const [t, i18n, ready] = useTranslation('common');
    const navigate = useNavigate();
    const location = useLocation()

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }
    const selectAll = () => {
        setDataSelect(data);
    };
    const unselectAll = () => {
        setDataSelect([]);
    };
    const _onDelete = () => {
        onDelete && onDelete();
    };

    const handlePrintBarcode = () => {
        if (dataSelect.length == 0) return
        if (location.pathname == "/product/product_list") {
            navigate('/product/print_barcode_product', { state: { data: JSON.stringify(dataSelect) } });
        }
    }

    return (
        <div className='h-[32px] min-w-[440px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
            <div className='flex flex-row space-x-1'>
                <span className='text-xs text-gray-700'>{t('show')}:</span>
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: [
                            { key: 10, label: '10' },
                            { key: 25, label: '25' },
                            { key: 50, label: '50' },
                            { key: 100, label: '100' },
                        ],
                        selectable: true,
                        selectedKeys: [pageSize.toString()],
                        onClick: (item) => {
                            setPageSize(Number(item.key));
                            onRefresh();
                        }
                    }}>
                    <div className='px-1 flex flex-row items-center'>
                        <span className='text-xs text-black'>{pageSize}</span>
                        <IconBase icon='arrowdown' size={12} />
                    </div>
                </Dropdown>
                <span className='text-xs text-gray-700'>{label ? label : ''}</span>
            </div>
            {total > 0 && (
                <div className='flex flex-row items-center'>
                    {(printBarcode && dataSelect.length > 0) &&
                        <>
                            <button
                                onClick={() => {
                                    handlePrintBarcode()
                                }}
                                className='flex flex-row items-center space-x-2 px-3 py-1 mr-2 border border-gray-100 bg-white rounded-[2px]'>
                                <IconBase icon='barcodescanner-outline' size={16} />
                                <span className='font-medium text-lmd text-black'>{t('print_code')}</span>
                            </button>
                        </>
                    }
                    {/* {deleteMulti != false && (
                        <div className='flex flex-row items-center justify-end'>
                            {dataSelect.length == 0 && (
                                <button className='text-blue-300 mr-2 text-xs italic' onClick={() => selectAll()}>
                                    {t('select_all')}
                                </button>
                            )}
                            {dataSelect.length != 0 && dataSelect.length == data.length && (
                                <div className='flex flex-row items-center space-x-1 mr-2'>
                                    <button className='text-blue-300 text-xs italic' onClick={() => unselectAll()}>
                                        {t('unselect_all')}
                                    </button>
                                </div>
                            )}
                            {dataSelect.length != 0 && dataSelect.length != data.length && (
                                <div className='flex flex-row items-center space-x-1 mr-2'>
                                    <button className='text-blue-300 text-xs italic' onClick={() => unselectAll()}>
                                        {t('unselect_all')}
                                    </button>
                                    <span className='text-gray-800 text-xs italic'>{t('or')}</span>
                                    <button className='text-blue-300 text-xs italic' onClick={() => selectAll()}>
                                        {t('select_all')}
                                    </button>
                                </div>
                            )}
                        </div>
                    )} */}
                    <span className='text-xs mr-2 text-gray-800'>
                        {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {label ? label : ''}
                    </span>
                    <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                        disabled={indexPage === 1}
                    />
                    <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                        disabled={pageSize * indexPage >= total}
                    />
                </div>
            )}
        </div>
    );
};
