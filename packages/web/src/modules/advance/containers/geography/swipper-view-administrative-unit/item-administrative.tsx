
import classNames from 'classnames'
import { AdministrativeUnit } from 'core-model'
import { GsoAddressUseCase, useCreateSetupShippingFeeContext } from 'core-modules'
import { observer } from 'mobx-react'
import { useEffect, useMemo, useState } from 'react'
import 'react-toastify/dist/ReactToastify.css'
import { Colors } from 'web-assets'
import { IconBase, Loading } from 'web-components'

interface IProps {
    dataMenuStore: any;
    itemMenu: AdministrativeUnit;
}
export const ItemAdministative = observer(({ itemMenu, dataMenuStore, }: IProps) => {
    const [dataProvider, setDatProvider] = useState<AdministrativeUnit[]>([])
    const [isFetchData, onFetchData] = useState(false)
    const { data } = useCreateSetupShippingFeeContext()

    useEffect(() => {
        if (data.provinces && data.provinces.length > 0 && dataProvider.length > 0) {
            let provinceExist = data.provinces.find(el => el.province_gso_id == dataProvider[0].province_gso_id)
            if (!provinceExist) {
                dataMenuStore.setData(dataMenuStore.data.slice(0, 2))
            }
        }
    }, [data.provinces])

    useMemo(async () => {
        if (itemMenu.type == "nation") {
            const addresUseCase = new GsoAddressUseCase()
            const res = await addresUseCase.fetchNation()
            let dataTemp: any[] = []
            res.data.forEach((nation) => {
                const newObject = Object.assign(new AdministrativeUnit(), nation)
                dataTemp.push(newObject)
            })
            setDatProvider(dataTemp)
        }
        if (itemMenu.type == "province") {
            onFetchData(true)
            const addresUseCase = new GsoAddressUseCase()
            const res = await addresUseCase.fetchProvince()
            let dataTemp: AdministrativeUnit[] = []
            res.data.forEach((province) => {
                const newObject = Object.assign(new AdministrativeUnit(), itemMenu)
                newObject.province_gso_id = province.gso_id
                newObject.province_name = province.name
                dataTemp.push(newObject)
            })
            if (data.provinces && data.provinces.length > 0) {
                dataTemp = dataTemp.filter(item => data.provinces.find(el => el.province_gso_id == item.province_gso_id))
            }
            setDatProvider(dataTemp)
            onFetchData(false)


        }
        if (itemMenu.type == "district") {
            onFetchData(true)
            const addresUseCase = new GsoAddressUseCase()
            const res = await addresUseCase.fetchDistrict(itemMenu.parentId)
            let dataTemp: any[] = []
            res.data.forEach((district) => {
                const newObject = Object.assign(new AdministrativeUnit(), itemMenu)
                newObject.district_gso_id = district.gso_id
                newObject.district_name = district.name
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
                const newObject = Object.assign(new AdministrativeUnit(), itemMenu)
                newObject.ward_gso_id = ward.gso_id
                newObject.ward_name = ward.name
                dataTemp.push(newObject)
            })
            setDatProvider(dataTemp)
            onFetchData(false)
        }
    }, [itemMenu, itemMenu.parentId, data.provinces])

    return (
        <div className={classNames('w-full h-full overflow-y-auto overflow-auto overflow-x-hidden bg-white border-r-[1px] border-gray-50 flex flex-col')}>
            {!isFetchData && dataProvider.map((item, index) => (
                <ItemCategory
                    key={index}
                    item={item}
                    itemMenu={itemMenu}
                    dataMenuStore={dataMenuStore}
                    dataProvider={dataProvider}
                />
            ))}
            {isFetchData &&
                <div className="h-full w-full flex flex-col justify-center items-center" >
                    <Loading />
                </div>
            }
        </div>
    )
}
)

interface IPropItems {
    item: AdministrativeUnit;
    itemMenu: AdministrativeUnit;
    dataMenuStore: any;
    dataProvider: AdministrativeUnit[];
}

export const ItemCategory = observer(({ item, itemMenu, dataMenuStore, dataProvider }: IPropItems) => {
    const onSelect = (item: AdministrativeUnit) => {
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
                    <IconBase icon='arrowright' color={Colors.gray[400]} size={'24px'} />
                </div>
            </button>
        </div>
    );
})
