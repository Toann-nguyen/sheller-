import classNames from "classnames";
import { currencyFormat } from "core-common";
import { DataProductReportChartModel } from "core-server";
import { observer } from "mobx-react";
interface Iprops {
    item: DataProductReportChartModel
}
export const ItemProductSaleReport = observer(({ item }: Iprops) => {
    const renderCoutingUnit = () => {
        return <div className="">
            {item.counting_units?.map((unit, index) =>
                <div key={index} className={classNames("h-10 px-2 flex flex-row items-center w-full",
                    { "border-b": item.counting_units && index !== item.counting_units.length - 1 }
                )}>
                    <span>{unit.name}</span>
                </div>
            )}
        </div>
    }

    return <div className="flex flex-row  border-b items-center">
        <span className="w-[170px] px-2 flex-none text-start">{item?.product_sku} </span>
        <span className="w-[250px] px-3 flex-none text-left">{item?.product_name} </span>
        <div className="w-[170px] flex-none text-left">
            {renderCoutingUnit()}
        </div>
        <div className="w-[170px] flex-none flex flex-row justify-end">
            <ItemQuantity item={item} />
        </div>
        <div className="w-[170px] flex-none flex flex-row justify-end">
            <ItemCosts item={item} />
        </div>
        <div className="w-[170px] flex-none flex flex-row justify-end">
            <ItemValueAmount item={item} />
        </div>
        <div className="w-[170px] flex-none flex flex-row justify-end">
            <ItemReturnAmount item={item} />
        </div>
        <div className="w-[170px] flex-none flex flex-row justify-end">
            <ItemTaxTotal item={item} />
        </div>
        <div className="w-[200px] flex-none flex flex-row justify-end">
            <ItemValueTotal item={item} />
        </div>
    </div>
})

const ItemQuantity = ({ item }) => {
    const renderQuantity = (unit, index) => {
        const value = item.quantities?.find(x => x.counting_unit_id === unit.id);
        return <div key={index} className={classNames("h-10 flex px-2 flex-row items-center justify-end w-full",
            { "border-b": item.counting_units && index !== item.counting_units.length - 1 }
        )}>
            <span>{value?.qty || 0}</span>
        </div>
    }
    return <div className="w-full flex-col flex items-end justify-end">
        {item.counting_units?.map((unit, index) => renderQuantity(unit, index))}
    </div>
}

const ItemCosts = ({ item }) => {
    const renderItem = (unit, index) => {
        const value = item.costs?.find(x => x.counting_unit_id === unit.id);
        return <div key={index} className={classNames("h-10 px-2 flex flex-row justify-end items-center w-full",
            { "border-b": item.counting_units && index !== item.counting_units.length - 1 }
        )}>
            <span>{currencyFormat(value?.price || 0)}</span>
        </div>
    }
    return <div className="w-full flex-col flex">
        {item.counting_units?.map((unit, index) => renderItem(unit, index))}
    </div>
}

const ItemReturnAmount = ({ item }) => {
    const renderItem = (unit, index) => {
        const value = item.return_amounts?.find(x => x.counting_unit_id === unit.id);
        return <div key={index} className={classNames("h-10 px-2 flex flex-row items-center justify-end w-full",
            { "border-b": item.counting_units && index !== item.counting_units.length - 1 }
        )}>
            <span>{currencyFormat(value?.price || 0)}</span>
        </div>
    }
    return <div className="w-full flex-col flex">
        {item.counting_units?.map((unit, index) => renderItem(unit, index))}
    </div>
}

const ItemValueAmount = ({ item }) => {
    const renderItem = (unit, index) => {
        const value = item.value_totals?.find(x => x.counting_unit_id === unit.id);
        return <div key={index} className={classNames("h-10 px-2 flex flex-row justify-end items-center w-full",
            { "border-b": item.counting_units && index !== item.counting_units.length - 1 }
        )}>
            <span>{currencyFormat(value?.price || 0)}</span>
        </div>
    }
    return <div className="w-full flex-col flex">
        {item.counting_units?.map((unit, index) => renderItem(unit, index))}
    </div>
}


const ItemTaxTotal = ({ item }) => {
    const renderItem = (unit, index) => {
        const value = item.tax_totals?.find(x => x.counting_unit_id === unit.id);
        return <div key={index} className={classNames("h-10 px-2 flex flex-row justify-end items-center w-full",
            { "border-b": item.counting_units && index !== item.counting_units.length - 1 }
        )}>
            <span>{currencyFormat(value?.price || 0)}</span>
        </div>
    }
    return <div className="w-full flex-col flex">
        {item.counting_units?.map((unit, index) => renderItem(unit, index))}
    </div>
}

const ItemValueTotal = ({ item }) => {
    const renderItem = (unit, index) => {
        const value = item.value_amounts?.find(x => x.counting_unit_id === unit.id);
        return <div key={index} className={classNames("h-10 px-2 flex flex-row justify-end items-center w-full",
            { "border-b": item.counting_units && index !== item.counting_units.length - 1 }
        )}>
            <span>{currencyFormat(value?.price || 0)}</span>
        </div>
    }
    return <div className="w-full flex-col flex">
        {item.counting_units?.map((unit, index) => renderItem(unit, index))}
    </div>
}
