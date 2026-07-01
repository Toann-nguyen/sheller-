import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE } from 'core-model';
import { useApproveProductQuoteContext } from 'core-modules';
import { useTranslation } from 'react-i18next';
import { ButtonIcon, CheckBox } from 'web-components';
interface IProps {
}
export const ListToolbar = ({ }: IProps) => {
    const { indexPage, onRefresh, pageSize, total, onNext, onPrev, dataSelect, setDataSelect, data } = useApproveProductQuoteContext()
    const [t, i18n, ready] = useTranslation('product_price_quote');

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    return (
        <div className='min-h-[32px] min-w-[440px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
            <div className='flex flex-row space-x-2'>
                <CheckBox
                    checked={dataSelect.length > 0}
                    onChange={(isCheck) => {
                        if (isCheck) {
                            setDataSelect(data.filter((item) => item.approval_status == APPROVE_PRODUCT_QUOTE_SHEET_TYPE.WAIT_APPROVE))
                        } else {
                            setDataSelect([])
                        }
                    }}
                />
                <ButtonIcon
                    onClick={() => onRefresh()}
                    template='ActionBaseMedium' icon='refresh-outline' iconSize='20' size='small' />
            </div>
            <div className='flex flex-row items-center'>
                <span className='text-xs mr-2 text-gray-800'>
                    {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t("quotation_form")}
                </span>
                <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                    disabled={indexPage === 1}
                />
                <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                    disabled={pageSize * indexPage >= total}
                />
            </div>
        </div>
    );
};
