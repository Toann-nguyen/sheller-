
import classNames from 'classnames'
import { AddressApplyFeePolicy } from 'core-model'
import { GsoAddressUseCase, useCreateSetupShippingFeeContext } from 'core-modules'
import { observer } from 'mobx-react'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import 'react-toastify/dist/ReactToastify.css'
import { Colors } from 'web-assets'
import { CheckBox, IconBase, Loading } from 'web-components'

interface IProps {
    dataMenuStore: any;
    itemMenu: AddressApplyFeePolicy;
}
export const ItemListRegion = observer(({ itemMenu, dataMenuStore, }: IProps) => {
    const [dataProvider, setDatProvider] = useState<AddressApplyFeePolicy[]>([])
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
                const newObject = Object.assign(new AddressApplyFeePolicy(), nation)
                dataTemp.push(newObject)
            })
            setDatProvider(dataTemp)
        }
        if (itemMenu.type == "province") {
            onFetchData(true)
            const addresUseCase = new GsoAddressUseCase()
            const res = await addresUseCase.fetchProvince()
            let dataTemp: AddressApplyFeePolicy[] = []
            res.data.forEach((province) => {
                const newObject = Object.assign(new AddressApplyFeePolicy(), itemMenu)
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
                const newObject = Object.assign(new AddressApplyFeePolicy(), itemMenu)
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
                const newObject = Object.assign(new AddressApplyFeePolicy(), itemMenu)
                newObject.ward_gso_id = ward.gso_id
                newObject.ward_name = ward.name
                dataTemp.push(newObject)
            })
            setDatProvider(dataTemp)
            onFetchData(false)
        }
    }, [itemMenu, itemMenu.parentId, data.provinces])

    return (
        <div className={classNames('w-full overflow-y-auto overflow-x-hidden bg-white border-r-[1px] border-gray-50 flex flex-col h-[200px]')}>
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
                <div className="h-[300px] flex flex-col justify-center items-center" >
                    <Loading />
                </div>
            }
        </div>
    )
}
)

interface IPropItems {
    item: AddressApplyFeePolicy;
    itemMenu: AddressApplyFeePolicy;
    dataMenuStore: any;
    dataProvider: AddressApplyFeePolicy[];
}

export const ItemCategory = observer(({ item, itemMenu, dataMenuStore, dataProvider }: IPropItems) => {
    const [t, i18n, ready] = useTranslation('category');
    const { data } = useCreateSetupShippingFeeContext()

    const onSelect = (item: AddressApplyFeePolicy) => {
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

    const onCheckDistrict = (district: AddressApplyFeePolicy) => {
        let isCheck: boolean = false
        if (data.list_address.find(el => el.district_gso_id == district.district_gso_id)) {
            isCheck = true
        }
        return isCheck
    }

    const onCheckWard = (ward: AddressApplyFeePolicy) => {
        let isCheck: boolean = false
        let checkIfParentHasInList = data.list_address.find(el => el.district_gso_id == ward.district_gso_id && Boolean(el.ward_gso_id) == false)
        let checkIfWardHasInList = data.list_address.find(el => el.ward_gso_id == ward.ward_gso_id)
        if (checkIfParentHasInList) {
            isCheck = true
        }
        if (!checkIfParentHasInList && checkIfWardHasInList) {
            isCheck = true
        }
        if (!checkIfParentHasInList && !checkIfWardHasInList) {
            isCheck = false
        }
        return isCheck
    }

    const checkAllWardHasInArray = (ward: AddressApplyFeePolicy) => {
        let allWardInArray = data.list_address.filter(el => el.district_gso_id == ward.district_gso_id)
        if (allWardInArray.length == dataProvider.length) {
            return true
        }
        return false
    }

    const addWardToListAddress = (ward: AddressApplyFeePolicy) => {
        let checkIfParentHasInList = data.list_address.find(el => el.district_gso_id == ward.district_gso_id && Boolean(el.ward_gso_id) == false)
        let checkIfWardHasInList = data.list_address.find(el => el.ward_gso_id == ward.ward_gso_id)
        if (checkIfParentHasInList && !checkIfWardHasInList) {
            let findIndexOfParent = data.list_address.findIndex(el => el.district_gso_id == ward.district_gso_id && Boolean(el.ward_gso_id) == false)
            data.list_address.splice(findIndexOfParent, 1)
            let wardArray = dataProvider.filter(el => el.ward_gso_id != ward.ward_gso_id)
            data.list_address = [...data.list_address, ...wardArray]
        }
        if (!checkIfParentHasInList && checkIfWardHasInList) {
            data.list_address = data.list_address.filter(el => el.ward_gso_id != ward.ward_gso_id)
        }
        if (!checkIfParentHasInList && !checkIfWardHasInList) {
            data.list_address = [...data.list_address, ward]
            if (checkAllWardHasInArray(ward)) {
                data.list_address = data.list_address.filter(el => el.district_gso_id != ward.district_gso_id)
                let newDistrict = { ...new AddressApplyFeePolicy(), ...ward }
                newDistrict.ward_name = undefined
                newDistrict.ward_gso_id = undefined
                data.list_address = [...data.list_address, newDistrict]
            }
        }
    }

    const addDistrictToListAddress = (district: AddressApplyFeePolicy) => {
        let districtAlreadyInList = data.list_address.find(el => el.district_gso_id == district.district_gso_id)
        if (!districtAlreadyInList) {
            data.list_address = [...data.list_address, district]
        } else {
            data.list_address = data.list_address.filter(el => el.district_gso_id != district.district_gso_id)
        }

    }

    return (
        <div className={classNames(`relative group2 px-2 w-full flex flex-row items-center h-[40px] flex-none hover:bg-blue-50 `,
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
                    {itemMenu.type == "district" && <CheckBox size='xs'
                        checked={onCheckDistrict(item)}
                        onChange={(v, e) => {
                            e.stopPropagation()
                            addDistrictToListAddress(item)
                        }}
                    />
                    }
                    {itemMenu.type == "ward" && <CheckBox size='xs'
                        checked={onCheckWard(item)}
                        onChange={(v, e) => {
                            e.stopPropagation()
                            addWardToListAddress(item)
                        }}
                    />}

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
