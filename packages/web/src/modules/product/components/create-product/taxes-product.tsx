import { Dropdown, MenuProps } from "antd";
import classNames from "classnames";
import { useCreateProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectTaxesProductContainer } from "../../containers/create-product/select-taxes-container";

interface IProps {
}

export const TaxesProduct = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const { data } = useCreateProductContext();
    const addTaxes = (value) => {
        data.taxes = [...data.taxes, value]
    }
    const menus: MenuProps['items'] = [
        {
            key: 'delete',
            label: t('delete')
        },
    ];

    const onActionDropdown = (key, item) => {
        if (key == 'delete') {
            data.taxes = data.taxes?.filter(x => x !== item)
        }
    }

    return (
        <div className="w-full flex flex-row items-center space-x-3 p-3">
            <div className="flex flex-none">
                <span className="font-medium text-lmd text-gray-900">{t('list_product_taxes')}:</span>
            </div>
            {data?.taxes?.map((item, ind) =>
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: menus,
                        selectable: true,
                        onClick: ({ key }) => {
                            onActionDropdown(key, item)
                        },
                        style: {
                            borderRadius: 0,
                            padding: 0
                        }
                    }}
                >
                    <button key={ind} className={classNames("flex items-center justify-center px-2 py-[2px] border border-green-500",
                    )}>
                        <span className={classNames("text-lxs text-green-500")}>{item?.name} ({item.rate}%)</span>
                    </button>
                </Dropdown>
            )}
            <div className="flex flex-row space-x-2 items-center">
                <SelectTaxesProductContainer
                    placeholder={t('add_tax') || ''}
                    onSelect={(value) => addTaxes(value)}
                    excludeIds={data?.taxes?.map(x => x.id!)}
                />
            </div>
        </div>
    )
})