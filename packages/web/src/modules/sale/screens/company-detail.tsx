import { CompanyDetailProvider } from 'core-modules';
import { CompanyAPI } from 'core-server';
import { observer } from 'mobx-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { Colors } from 'web-assets';
import { isObject } from 'web-common';
import { IconBase, Loading } from 'web-components';
import { DashboardCompanyDetail } from '../components/company/company-detail/dashboard-company-detail';
import { InformationCompanyDetail } from '../components/company/company-detail/information-company-detail';
import { TabConentCompanyDetail } from '../containers/company/company-detail/tab-content-company-detail';


export const CompanyDetailScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const pathNames = useLocation().pathname;
    const companyId = pathNames.split("/").pop()
    const [data, setData] = useState([])
    const [isFetching, setFetching] = useState(false)
    const getDetailCompany = async (companyId) => {
        let resApi = await CompanyAPI.detailCompany(companyId)
        if (resApi.Status) {
            await setData(resApi?.Data?.data)
        }
        else {
            await setData([])
        }
    }

    useMemo(async () => {
        await setFetching(true)
        await getDetailCompany(Number(companyId))
        await setFetching(false)
    }, [companyId])

    console.log(data)
    return (
        <CompanyDetailProvider companyId={Number(companyId)!}>
            {(!isFetching && !isObject(data)) && <EmptyPageCompanyDetail />}
            {(!isFetching && isObject(data)) &&
                <div className='w-full h-full flex flex-col overflow-y-auto'>
                    <InformationCompanyDetail />
                    <DashboardCompanyDetail />
                    <TabConentCompanyDetail />
                </div>}
            {isFetching &&
                <div className='w-full h-full flex items-center justify-center'>
                    <Loading />
                </div>
            }

        </CompanyDetailProvider>
    );
});

const EmptyPageCompanyDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    return (
        <div className='w-full h-full flex flex-col gap-3 items-center justify-center'>
            <IconBase icon='none-outline' size={60} color={Colors.gray[300]} />
            <span className='text-lmd font-medium text-gray-500'>{t('no_information')}</span>
        </div>
    )
});
