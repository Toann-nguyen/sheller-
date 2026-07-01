
import { AdministrativeUnit } from 'core-model';
import { observer, useLocalObservable } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { SwiperStyleWapper } from 'web-components';
import { ItemAdministative } from './item-administrative';
interface IProps {

}
export const ListShowAdministativeUnits = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation("geography")

    let dataMenuStore = useLocalObservable(() => ({
        data: [
            {
                ... new AdministrativeUnit(),
                type: "nation"
            }
        ] as AdministrativeUnit[],
        setData(data: AdministrativeUnit[]) {
            this.data = data
        }
    }))

    return (
        <div className='w-full h-full flex flex-col'>
            <div className="flex flex-row h-[36px] w-full border-b border-gray-100">
                <div className="flex flex-1 flex-row justify-between items-center px-3 py-2 border-r border-gray-100">
                    <span className="font-medium text-lmd">{t("nation")}</span>
                </div>
                <div className="flex flex-1 flex-row justify-between items-center px-3 py-2 border-r border-gray-100">
                    <span className="font-medium text-lmd">{t("province")}</span>
                </div>
                <div className="flex flex-1 flex-row justify-between items-center px-3 py-2 border-r border-gray-100">
                    <span className="font-medium text-lmd">{t("district")}</span>
                </div>
                <div className="flex flex-1 flex-row justify-between items-center px-3 py-2 border-r">
                    <span className="font-medium text-lmd">{t("ward")}</span>
                </div>
            </div>
            <SwiperStyleWapper
                swiperClassName={"w-full h-full"}
                className='w-full h-[calc(100%-36px)]'
                slidesPerView={4}
                navigation={true}
                allowSlideNext
                data={dataMenuStore.data}
                renderItem={(item, index) => (
                    <ItemAdministative
                        key={index}
                        dataMenuStore={dataMenuStore}
                        itemMenu={item}
                    />
                )}
            />
        </div>
    )
})
