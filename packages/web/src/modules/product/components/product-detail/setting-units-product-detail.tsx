import { Dropdown, MenuProps } from "antd";
import classNames from "classnames";
import { useProductDetailContext } from "core-modules";
import { UnitsCreateProduct } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectUnitsCreateProductContainer } from "../../containers/select-units-container";
import { CountingUnitsTableProductDetail } from "./counting-units-table-product-detail";

export const SettingUnitsProductDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'detail' });
    const { dataDetail, setOpenButtonUpdate, stateEditProductDetail, setStateEditProductDetail } = useProductDetailContext();

    const menus: MenuProps['items'] = [
        {
            key: 'default',
            label: t('set_default')
        },
        {
            key: 'delete',
            label: t('delete')
        },
    ];



    const addUnit = (item) => {
        let newUnit = new UnitsCreateProduct();
        newUnit.counting_unit = item;
        dataDetail!.units = [...dataDetail?.units!, newUnit]
        dataDetail!.units[0]!.qty = 1;
        setOpenButtonUpdate({
            id: 1,
            isOpen: true
        })
        let itDefault = dataDetail.units.find(x => x.is_default == true);
        if (!itDefault) {
            dataDetail!.units[0]!.is_default = true;
        }
    }

    const onSelectType = (key, item) => {
        if (key == 'delete') {
            dataDetail.units = dataDetail.units?.filter(x => x !== item)
        } else {
            let itOldDefault = dataDetail.units?.findIndex(x => x.is_default == true);
            if (itOldDefault! > -1 && dataDetail?.units) {
                dataDetail.units[itOldDefault!].is_default = false;
            }
            let itNewDefault = dataDetail.units?.findIndex(x => x == item);
            if (itNewDefault! > -1 && dataDetail?.units) {
                dataDetail.units[itNewDefault!].is_default = true;
            }
        }
    }
    return (
        <div className="w-full px-3 pb-3 pt-1 flex flex-col space-y-2">
            {stateEditProductDetail.key === 'unit' && stateEditProductDetail.value === 'edit' &&
                <>
                    <span className="text-lxs text-red-300">{t('unit_note')}</span>
                    <div className="w-full flex flex-row items-center space-x-3">
                        <div className="flex flex-none">
                            <span className="font-medium text-lmd text-gray-900">{t('list_product_unit')}:</span>
                        </div>
                        {dataDetail?.units?.map((itUnit, ind) =>
                            <Dropdown
                                trigger={["click"]}
                                menu={{
                                    items: menus.filter(x => itUnit.is_default ? x?.key !== 'default' : x),
                                    selectable: true,
                                    onClick: ({ key }) => {
                                        onSelectType(key, itUnit)
                                    },
                                    style: {
                                        padding: 0,
                                        borderRadius: 0,
                                    }
                                }}
                            >
                                <button key={ind} className={classNames("flex items-center justify-center px-2 py-[2px] border border-green-500",
                                    { 'bg-green-500': itUnit?.is_default }
                                )}>
                                    <span className={classNames("text-lxs text-green-500", { 'text-white': itUnit?.is_default })}>{itUnit?.counting_unit?.name}</span>
                                </button>
                            </Dropdown>
                        )}
                        <div className="flex flex-row space-x-2 items-center">
                            <SelectUnitsCreateProductContainer
                                placeholder={t('add_unit') || ''}
                                onSelect={(value) => addUnit(value)}
                                excludeIds={dataDetail?.units?.map(x => x.counting_unit?.id!)}
                            // is_setting_price={true}
                            />
                        </div>
                    </div>
                </>}

            {dataDetail?.units?.length! >= 1 &&
                <CountingUnitsTableProductDetail units={dataDetail?.units} boxTemplate={true} is_service={dataDetail?.is_service} />

            }
            {
                dataDetail?.units?.length === 0 && <div className="h-20 flex items-center justify-center">
                    <span className="text-lmd text-gray-500">{t('no_information')}</span>
                </div>
            }
        </div>
    );
})