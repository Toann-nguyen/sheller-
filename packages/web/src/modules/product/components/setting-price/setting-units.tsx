import { Dropdown, MenuProps } from "antd";
import classNames from "classnames";
import { useCreateProductSettingPriceContext } from "core-modules";
import { UnitsCreateProduct } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectUnitsCreateProductContainer } from "../../containers/select-units-container";
import { CountingUnitsTable } from "../counting-units-table";

export const SettingUnits = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_setting_price' });
    const { data } = useCreateProductSettingPriceContext();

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

    const onSelectType = (key, item) => {
        if (key == 'delete') {
            data.units = data.units?.filter(x => x !== item)
        } else {
            let itOldDefault = data.units?.findIndex(x => x.is_default == true);
            if (itOldDefault! > -1 && data?.units) {
                data.units[itOldDefault!].is_default = false;
            }
            let itNewDefault = data.units?.findIndex(x => x == item);
            if (itNewDefault! > -1 && data?.units) {
                data.units[itNewDefault!].is_default = true;
            }
        }
    }

    const addUnit = (item) => {
        let newUnit = new UnitsCreateProduct();
        newUnit.counting_unit = item;
        data!.units = [...data?.units!, newUnit]
        data!.units[0]!.qty = 1;

        let itDefault = data.units.find(x => x.is_default == true);
        if (!itDefault) {
            data!.units[0]!.is_default = true;
        }
    }

    return (
        <div className="w-full p-3 flex flex-col space-y-2 border-b border-gray-100">
            <span className="text-lxs text-red-300">{t('unit_note')}</span>

            <div className="w-full flex flex-row items-center space-x-3">
                <div className="flex flex-none">
                    <span className="font-medium text-lmd text-gray-900">{t('list_product_unit')}:</span>
                </div>
                {data?.units?.map((itUnit, ind) =>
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
                        excludeIds={data?.units?.map(x => x.counting_unit?.id!)}
                        is_setting_price={true}
                    />
                </div>
            </div>

            {data?.units?.length! > 1 &&
                <CountingUnitsTable units={data?.units} boxTemplate={true} is_service={data?.detailProduct?.is_service} />
            }
        </div>
    );
})