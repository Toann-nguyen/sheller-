import { useCompanyDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemBusinessCompanyDetail } from "src/modules/sale/components/company/company-detail/item-business-company";
import { TitleListBusinessCompanyDetail } from "src/modules/sale/components/company/company-detail/title-business-company";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const ListBusinessInCompany = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    const { dataDetail } = useCompanyDetailContext();
    const data = dataDetail?.industry ?? []

    return <div className="w-full h-full overflow-y-auto">
        <TitleListBusinessCompanyDetail />
        {data.length === 0 ?
            <EmptyListBusinessInCompany />
            :
            data?.map((item, index) =>
                <ItemBusinessCompanyDetail item={item} key={index} />
            )
        }
    </div>
});

export const EmptyListBusinessInCompany = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    return (
        <div className='w-full h-full flex flex-col gap-3 items-center justify-center'>
            <IconBase icon='vali-outline' size={60} color={Colors.gray[300]} />
            <span className='text-lmd font-medium text-gray-500'>{t('there_is_no_information_about_the_field_of_operation')}</span>
        </div>
    )
})