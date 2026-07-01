import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React from "react";
import { StatusFilterProducQuotationSheet, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { ProductQuoteRecipentModel } from "../../../based/servers";
import { IUser, PRODUCT_QUOTE_SHEET_TYPE, ProductPriceQuoteModel } from "../../../models";
import { ProductPriceQuoteUseCase } from "../usecase";
import { useManageProductQuoteBillTypesContext } from "./management-product-quote-bill-type-context";

class StatusFilterType {
    @observable type!: StatusFilterProducQuotationSheet;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}
export class ProductQuotaionSheetContextType extends IBaseContextType<ProductPriceQuoteModel, FilterProductQuotaionSheetType> {
}
export class FilterProductQuotaionSheetType {
    @observable sort?: string = '-' + StatusFilterProducQuotationSheet.created_at
    @observable status: number = PRODUCT_QUOTE_SHEET_TYPE.ALL
    @observable created_by_id?: string = undefined
    @observable customer_id?: string = undefined
    @observable customers?: ProductQuoteRecipentModel[] = [];
    @observable users_created?: IUser[] = [];
    @observable types: StatusFilterType[] = [
        {
            type: StatusFilterProducQuotationSheet.created_at,
            start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
            end: moment().endOf('month').format('DD-MM-YYYY'),
        },
        {
            type: StatusFilterProducQuotationSheet.total_amount,
            start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
            end: moment().endOf('month').format('DD-MM-YYYY'),
        },
    ]
    constructor() {
        makeObservable(this)
    }
}

export const ProductQuotaionSheetContext = React.createContext<ProductQuotaionSheetContextType | null>(null);
interface IProviderProps {
    children: React.ReactChild
    type: PRODUCT_QUOTE_SHEET_TYPE
}

const ProductQuotaionSheetProvider = observer(({ children, type }: IProviderProps) => {
    const { isRefreshing, filter: filterDate, } = useManageProductQuoteBillTypesContext();
    const context = useBaseContextProvider<FilterProductQuotaionSheetType, ProductPriceQuoteModel>(
        new FilterProductQuotaionSheetType(),
        request
    )

    React.useEffect(() => {
        if (isRefreshing) {
            context.onRefresh()
        }
    }, [isRefreshing])

    React.useEffect(() => {
        context.onRefresh()
    }, [filterDate?.start, filterDate?.end])

    async function request(
        filter: FilterProductQuotaionSheetType,
        index,
        pageSize
    ): Promise<{ count: number; list: ProductPriceQuoteModel[]; offset: number }> {
        const uc = new ProductPriceQuoteUseCase()
        const newFilter = JSON.parse(JSON.stringify(filter));

        if (type == PRODUCT_QUOTE_SHEET_TYPE.ALL) {
            newFilter.status = undefined;
        } else {
            newFilter.status = type;
        }

        return await uc.fetchInternal(
            {
                ...newFilter,
                [StatusFilterProducQuotationSheet.created_at]: `${filterDate?.start}${String(",")}${filterDate?.end}`,
            },
            index,
            pageSize);
    }

    return <ProductQuotaionSheetContext.Provider value={{
        ...context,
    }}>
        {children}
    </ProductQuotaionSheetContext.Provider>
})
export { ProductQuotaionSheetProvider };


