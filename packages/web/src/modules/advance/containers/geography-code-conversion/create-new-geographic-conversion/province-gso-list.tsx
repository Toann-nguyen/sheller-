import { Spin } from "antd";
import { ProvinceAdministrativeUnitContext, ProvinceAdministrativeUnitContextType, useGeographyCodeOcnvertionContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon } from "web-components";

export const ProvinceGsoList = observer(() => {
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
    const { indexPage, pageSize, loading, onRefresh, filter, total, onNext, onPrev, data } = useContext(ProvinceAdministrativeUnitContext) as ProvinceAdministrativeUnitContextType
    const { data: dataContext } = useGeographyCodeOcnvertionContext()
    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    useEffect(() => {
        dataContext.dataAdminstrativeUnitSelect = data
    }, [data])

    return (
        <div className="flex flex-col w-full flex-1  border-r border-gray-100">
            <div className="flex flex-row justify-between flex-none h-[40px] items-center px-3 border-b border-gray-100">
                <div className="flex-[2] flex flex-row items-center h-full">
                    <span className="text-lmd">{t("province")}</span>
                </div>
                <div className="flex-1 border-l h-full border-gray-100 items-center justify-center flex flex-row">
                    <span className="text-lmd">GSO</span>
                </div>
            </div>
            <div className="w-full px-3 border-b border-gray-100 h-[44px] items-center justify-center flex flex-row">
                <input
                    className='w-full text-md bg-transparent px-1 py-1 outline-none border border-gray-100'
                    placeholder={t("search")!}
                    onChange={debounce((value) => {
                        filter.query = value.target.value;
                        onRefresh()
                    }, 500)}
                />
            </div>
            <div className="flex flex-row items-center h-[44px] justify-end border-b border-gray-100">
                <span className='text-xs mr-2 text-gray-800'>
                    {showIndexTemp}-{pageSizeTemp} {t('of')} {total}
                </span>
                <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs'
                // disabled={indexPage === 1}
                />
                <ButtonIcon icon='arrowright' onClick={onNext} size='xs'
                // disabled={pageSize * indexPage >= total}
                />
            </div>
            <div className="w-full flex flex-col">
                {!loading && data?.map((item, index) => (
                    <div key={index} className="w-full h-[40px] px-3 flex fle-row items-center border-b border-gray-100">
                        <div className="flex-[2] flex flex-row items-center h-full">
                            <span className="text-lmd">{item.name}</span>
                        </div>
                        <div className="flex-1 border-l h-full border-gray-100 items-center justify-center flex flex-row">
                            <span className="text-lmd">{item.gso_id}</span>
                        </div>
                    </div>
                ))}
                {!loading && data.length === 0 &&
                    <div className='w-full h-full flex flex-col justify-center items-center'>
                        {/* <IconBase icon='product' size={60} color={Colors.gray[300]} /> */}
                        <img src='/images/app/not-found.jpg' className='w-40 h-40' />
                        <span className='text-gray-300'>{t("data_not_found")}</span>
                    </div>
                }
                {loading &&
                    <div className="min-h-[400px] opacity-100 z-50 flex justify-center items-center flex-col"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                        <Spin />
                        <span>Loading...</span>
                    </div>
                }
            </div>
        </div>
    )
})