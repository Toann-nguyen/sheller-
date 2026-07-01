import { CustomerContext, CustomerContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectEmployeeContainer } from "src/based/containers/select-employee";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const FilterSelectEmployee = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'filter' })
    const { filter, onRefresh, setFilter } = useContext(CustomerContext) as CustomerContextType;
    const [showAll, setAll] = useState(true);

    const onRemoveItemProduct = (item) => {
        filter.users = filter.users.filter(x => x !== item);
        filter.employee_ids = filter.users.map(x => x.id).join(',');
        if (filter.employee_ids.length === 0) {
            setAll(true)
        }
        onRefresh();
    }

    const onSelectUser = (item) => {
        let check = filter.users.find(x => x.id === item.id);
        if (!check)
            filter.users = [...filter.users, item];
        filter.employee_ids = filter.users.map(x => x.id).join(',')
        onRefresh();
    }

    return <div className="flex flex-col space-y-[10px] w-full">
        <div className="flex flex-row items-center space-x-2">
            <span className="text-lmd font-medium">{t('employee')}</span>
        </div>
        {showAll && filter.products.length === 0 &&
            <div className="flex flex-col items-start">
                <button className="px-2 py-1 relative rounded bg-blue-50"
                    onClick={() => { setAll(false) }}
                >
                    <span className="text-lmd text-blue-600">Bất kỳ</span>
                    <div className="border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1">
                        <IconBase icon="close-outline" size={"12px"} color={Colors.blue[600]} />
                    </div>
                </button>
            </div>
        }
        {filter.users.length > 0 &&
            < div className="gap-2 flex flex-col">
                {filter.users.map((item, index) =>
                    <div
                        key={index} className="relative items-center text-ellipsis overflow-hidden
             w-full flex flex-row py-1 px-1.5 rounded bg-blue-100 space-x-1.5">
                        <img src={item.avatar || "/images/app/avatar-default.png"} className="w-9 h-9" />
                        <span className="line-clamp-1">{item.fullname}</span>
                        <button
                            onClick={() => {
                                onRemoveItemProduct(item)
                            }}
                            className="border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-2 top-0 right-0">
                            <IconBase icon="close-outline" size={"12px"} color={Colors.blue[600]} />
                        </button>
                    </div>
                )}
            </div>
        }
        {!showAll &&
            <SelectEmployeeContainer
                isFirstSearch={filter.users.length === 0}
                onSelect={(item) => {
                    onSelectUser(item)
                }}
                onBlur={() => {
                    if (filter.users.length === 0) {
                        setAll(true)
                    }
                }}
            />
        }
    </div >
})