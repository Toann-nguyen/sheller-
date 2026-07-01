import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import { useCreateInventorysContext } from 'core-modules';
import { INVENTORY_OPTION_TYPE, INVENTORY_STATUS, INVENTORY_TYPE } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ItemChip } from 'web-components';

export const InventoryPurpose = observer(() => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    const handleClick = (value) => {
        data.referece_type = value
    }
    const DropBox = observer(() => {
        const handlleChangeByPosition = () => {
            window.alert("Tính năng này đang phát triển")
            // data.option_type = INVENTORY_OPTION_TYPE.BY_POSITION
        }

        const handleChangeByProduct = () => {
            data.option_type = INVENTORY_OPTION_TYPE.BY_PRODUCT
        }
        return (
            <div className='flex flex-row gap-2 mt-1'>
                <span className='w-[14px]'></span>
                <ItemChip label={t("by_product") || ""}
                    disabled={data.step != INVENTORY_STATUS.STATUS_NEW && data.option_type !== INVENTORY_OPTION_TYPE.BY_PRODUCT}
                    onChange={() => handleChangeByProduct()} checked={data.option_type === INVENTORY_OPTION_TYPE.BY_PRODUCT} />
                <ItemChip label={t("by_position") || ""}
                    disabled={data.step != INVENTORY_STATUS.STATUS_NEW && data.option_type !== INVENTORY_OPTION_TYPE.BY_POSITION}
                    onChange={() => handlleChangeByPosition()}
                    checked={data.option_type === INVENTORY_OPTION_TYPE.BY_POSITION} />
            </div>
        )
    })

    const choseInventoryPurpose = [
        { value: INVENTORY_TYPE.CHECK_PRODUCT, label: t('product_inventory') },
        { value: INVENTORY_TYPE.CHECK_ORDER, label: t('order_inventory') },
        { value: INVENTORY_TYPE.CHECK_TRANSITION, label: t('rotational_inventory') },
    ]

    return (
        <div className="flex flex-col space-y-2">
            {choseInventoryPurpose.map((item, index) =>
                <div key={index} className='w-full'>
                    <button
                        disabled={data.step != INVENTORY_STATUS.STATUS_NEW}
                        onClick={() => {
                            handleClick(item.value)
                        }}
                        className="flex flex-row space-x-2 items-center" >
                        <div className='flex hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full'>
                            {data.referece_type !== item.value ?
                                <Icon path={mdiRadioboxBlank}
                                    size={"16px"} color={Colors.gray[800]}
                                />
                                :
                                <Icon path={mdiRadioboxMarked}
                                    size={"16px"} color={Colors.blue[600]}
                                />
                            }
                        </div>
                        <span className="text-gray-900 text-md">{item.label}</span>

                    </button>
                    <div className='flex space-x-1  items-start flex-col'>
                        {data.referece_type == item.value && data.referece_type == INVENTORY_TYPE.CHECK_PRODUCT &&
                            <DropBox />
                        }
                    </div>
                </div>
            )}

        </div>
    )
})

