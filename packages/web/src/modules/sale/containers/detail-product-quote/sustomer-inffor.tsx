import { useProductQuoteDetailsContext } from 'core-modules'
import { observer } from 'mobx-react'
import { useTranslation } from 'react-i18next'
import { IconBase } from 'web-components'

export const CustomerInfor = observer(() => {
    const item = useProductQuoteDetailsContext()
    const [t, i18n, ready] = useTranslation("product_price_quote", { keyPrefix: "create" });

    return (
        <div className='flex flex-col flex-[2] p-3 border border-gray-100 space-y-3' >
            <div className='flex flex-col w-full space-y-3 border-b border-dashed dashed border-gray-100 pb-3'>
                <div className='flex flex-row space-x-2 items-center'>
                    <IconBase icon='profile-outline' size={16} />
                    <span className='font-medium text-lg'>{t("customer_information")}</span>
                </div>
                <div className='flex flex-col space-y-1'>
                    <span className='text-md font-normal'>{item.object_name} {item.object_phone}</span>
                    <span className='text-md font-normal'>{item.object_address}</span>
                    <span className='text-md font-normal'>{item.object_company}</span>
                </div>
            </div>
            <div className='flex flex-col space-y-3'>
                <div className='flex flex-row space-x-2 items-center'>
                    <span className='font-medium text-lg'>{t('send_via')}</span>
                </div>
                <div className='flex flex-col space-y-1 items-center justify-center h-10'>
                    <span className='text-md font-normal'>{t("no_information_available")}</span>
                </div>
            </div>
        </div>
    )
})
