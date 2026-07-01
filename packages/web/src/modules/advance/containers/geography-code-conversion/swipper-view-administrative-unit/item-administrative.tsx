
import classNames from 'classnames'
import { GsoAddressUseCase, useGeographyCodeOcnvertionContext } from 'core-modules'
import { GeographyConvertObject } from 'core-server'
import { observer } from 'mobx-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import 'react-toastify/dist/ReactToastify.css'
import { Colors } from 'web-assets'
import { ButtonIcon, IconBase, Loading } from 'web-components'

interface IProps {
    dataMenuStore: any;
    itemMenu: GeographyConvertObject;
}
export const ItemAdministative = observer(({ itemMenu, dataMenuStore, }: IProps) => {
    const [t, i18n, ready] = useTranslation("geography")
    const [dataProvider, setDatProvider] = useState<GeographyConvertObject[]>([])
    const [isFetchData, onFetchData] = useState(false)
    const [viewActive, SetViewActive] = useState(false)
    const { data } = useGeographyCodeOcnvertionContext()

    useMemo(async () => {
        if (itemMenu.type == "nation") {
            const addresUseCase = new GsoAddressUseCase()
            const res = await addresUseCase.fetchNation()
            let dataTemp: any[] = []
            res.data.forEach((nation) => {
                const newObject = Object.assign(new GeographyConvertObject(), nation)
                dataTemp.push(newObject)
            })
            setDatProvider(dataTemp)
        }
        if (itemMenu.type == "province") {
            onFetchData(true)
            const addresUseCase = new GsoAddressUseCase()
            const res = await addresUseCase.fetchProvince()
            let dataTemp: GeographyConvertObject[] = []
            res.data.forEach((province) => {
                const newObject = Object.assign(new GeographyConvertObject(), itemMenu)
                newObject.id = province.id
                newObject.province_gso_id = province.gso_id
                newObject.province_name = province.name
                newObject.ship_vendors = province.ship_vendors
                dataTemp.push(newObject)
            })
            setDatProvider(dataTemp)
            onFetchData(false)


        }
        if (itemMenu.type == "district") {
            onFetchData(true)
            const addresUseCase = new GsoAddressUseCase()
            const res = await addresUseCase.fetchDistrict(itemMenu.parentId)
            let dataTemp: any[] = []
            res.data.forEach((district) => {
                const newObject = Object.assign(new GeographyConvertObject(), itemMenu)
                newObject.id = district.id
                newObject.district_gso_id = district.gso_id
                newObject.district_name = district.name
                newObject.ship_vendors = district.ship_vendors
                dataTemp.push(newObject)
            })
            setDatProvider(dataTemp)
            onFetchData(false)
        }
        if (itemMenu.type == "ward") {
            onFetchData(true)
            const addresUseCase = new GsoAddressUseCase()
            const res = await addresUseCase.fetchWard(itemMenu.parentId)
            let dataTemp: any[] = []
            res.data.forEach((ward) => {
                const newObject = Object.assign(new GeographyConvertObject(), itemMenu)
                newObject.id = ward.id
                newObject.ward_gso_id = ward.gso_id
                newObject.ward_name = ward.name
                newObject.ship_vendors = ward.ship_vendors
                dataTemp.push(newObject)
            })
            setDatProvider(dataTemp)
            onFetchData(false)
        }
    }, [itemMenu, itemMenu.parentId, data.viewActveType])

    const checkHasValue = () => {
        let result = dataMenuStore.data.find((el: GeographyConvertObject) => el.type === "emty")
        if (result) {
            if (result.type == itemMenu.type) {
                return true
            } {
                return false
            }
        }
        return false
    }

    return (
        <div className='w-full h-full bg-white item flex flex-col border-x border-gray-100'>
            <div className="flex flex-row  w-full">
                {itemMenu.type == "nation" &&
                    <div className="flex flex-1 h-[40px] flex-row justify-between items-center px-3 border-b border-gray-100">
                        <span className="font-medium text-lmd">{t("nation")}</span>
                        <ButtonIcon
                            onClick={() => {
                                data.viewActveType = itemMenu.type
                                data.dataActiveView = dataProvider
                            }}
                            icon='eye-outline'
                            size='xxs'
                            color={data.viewActveType == itemMenu.type ? Colors.green[400] : Colors.gray[400]}
                        />
                    </div>
                }
                {itemMenu.type == "province" &&
                    <div className="flex flex-1 h-[40px] flex-row justify-between items-center px-3 border-b border-gray-100">
                        <span className="font-medium text-lmd">{t("province")}</span>
                        <ButtonIcon
                            onClick={() => {
                                data.dataActiveView = dataProvider
                                data.viewActveType = itemMenu.type
                            }}
                            icon='eye-outline'
                            size='xxs'
                            color={data.viewActveType == itemMenu.type ? Colors.green[400] : Colors.gray[400]}
                        />
                    </div>

                }
                {itemMenu.type == "district" &&
                    <div className="flex flex-1 h-[40px] flex-row justify-between items-center px-3 border-b border-gray-100">
                        <span className="font-medium text-lmd">{t("district")}</span>
                        <ButtonIcon
                            onClick={() => {
                                data.dataActiveView = dataProvider
                                data.viewActveType = itemMenu.type
                            }}
                            icon='eye-outline'
                            size='xxs'
                            color={data.viewActveType == itemMenu.type ? Colors.green[400] : Colors.gray[400]}
                        />
                    </div>

                }
                {itemMenu.type == "ward" &&
                    <div className="flex flex-1 h-[40px] flex-row justify-between items-center px-3 border-b border-gray-100">
                        <span className="font-medium text-lmd">{t("ward")}</span>
                        <ButtonIcon
                            onClick={() => {
                                data.dataActiveView = dataProvider
                                data.viewActveType = itemMenu.type
                            }}
                            icon='eye-outline'
                            size='xxs'
                            color={data.viewActveType == itemMenu.type ? Colors.green[400] : Colors.gray[400]}
                        />
                    </div>
                }
            </div>
            <div className='w-full bg-white flex flex-col'>
                {!isFetchData && dataProvider.map((item, index) => (
                    <ItemCategory
                        key={index}
                        item={item}
                        itemMenu={itemMenu}
                        dataMenuStore={dataMenuStore}
                        dataProvider={dataProvider}
                    />
                ))}
            </div>
            {isFetchData &&
                <div className="h-[450px] w-full flex flex-col justify-center items-center" >
                    <Loading />
                </div>
            }
            {checkHasValue() &&
                <div className=" h-full flex flex-col justify-center items-center" >
                    <IconBase icon='location-outline' color={Colors.gray[300]} size={'50px'} />
                </div>
            }

        </div>
    )
}
)

interface IPropItems {
    item: GeographyConvertObject;
    itemMenu: GeographyConvertObject;
    dataMenuStore: any;
    dataProvider: GeographyConvertObject[];
}

export const ItemCategory = observer(({ item, itemMenu, dataMenuStore, dataProvider }: IPropItems) => {
    const { data } = useGeographyCodeOcnvertionContext()

    const onSelect = (item: GeographyConvertObject) => {
        data.dataActiveView = []
        data.viewActveType = undefined
        if (itemMenu.type == "nation") {
            itemMenu.activeId = item.country_code
            let dataSelect = dataMenuStore.data.slice(0, 1)
            dataSelect = [...dataSelect, { ...item, parentId: item.country_code, activeId: undefined, type: "province" }]
            dataMenuStore.setData(dataSelect)

        }
        if (itemMenu.type == "province") {
            itemMenu.activeId = item.province_gso_id
            let index = dataMenuStore.data.findIndex((x) => x.parentId == item.country_code)
            let dataSelect = dataMenuStore.data.slice(0, index + 1)
            dataSelect = [...dataSelect, { ...item, parentId: item.province_gso_id, activeId: undefined, type: "district" }]
            dataMenuStore.setData(dataSelect)

        }
        if (itemMenu.type == "district") {
            itemMenu.activeId = item.district_gso_id
            let index = dataMenuStore.data.findIndex((x) => x.parentId == item.province_gso_id)
            let dataSelect = dataMenuStore.data.slice(0, index + 1)
            dataSelect = [...dataSelect, { ...item, parentId: item.district_gso_id, activeId: undefined, type: "ward" }]
            dataMenuStore.setData(dataSelect)
        }
        if (itemMenu.type == "nation") {
        }
    }

    return (
        <div className={classNames(`px-2 w-full flex flex-row items-center h-[40px] border-b border-gray-100 flex-none hover:bg-blue-50 `,
            { 'bg-blue-50': item.country_code == itemMenu.activeId },
            { 'bg-blue-50': item.province_gso_id == itemMenu.activeId && Boolean(item.province_gso_id) },
            { 'bg-blue-50': item.district_gso_id == itemMenu.activeId && Boolean(item.district_gso_id) },
            { 'bg-blue-50': item.ward_gso_id == itemMenu.activeId && Boolean(item.ward_gso_id) },
        )}>
            <button
                onClick={() => {
                    onSelect(item)
                }}
                onContextMenu={(e) => {
                    e.preventDefault()
                }}
                className={classNames(
                    `w-full flex flex-row flex-none items-center justify-between `
                )}
                type='button'
            >
                <div className='flex flex-row items-center'>
                    <span
                        className={classNames('text-md',
                            { 'text-blue-600': item.country_code == itemMenu.activeId },
                            { 'text-blue-600': item.province_gso_id == itemMenu.activeId && Boolean(item.province_gso_id) },
                            { 'text-blue-600': item.district_gso_id == itemMenu.activeId && Boolean(item.district_gso_id) },
                            { 'text-blue-600': item.ward_gso_id == itemMenu.activeId && Boolean(item.ward_gso_id) },
                        )}
                    >
                        {itemMenu.type == "nation" && item.country_name}
                        {itemMenu.type == "province" && item.province_name}
                        {itemMenu.type == "district" && item.district_name}
                        {itemMenu.type == "ward" && item.ward_name}
                    </span>
                </div>
                <div className={classNames('')}>
                    {data.viewActveType == "nation" && itemMenu.type == "nation" && item.country_code}
                    {data.viewActveType == "province" && itemMenu.type == "province" && item.province_gso_id}
                    {data.viewActveType == "district" && itemMenu.type == "district" && item.district_gso_id}
                    {data.viewActveType == "ward" && itemMenu.type == "ward" && item.ward_gso_id}
                    <IconBase icon='arrowright' color={Colors.gray[400]} size={'24px'} />
                </div>
            </button>
        </div>
    );
})
