import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React from "react";
import { StatusFilterProducQuotationSheet, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, IContextFilter, useBaseContextProvider } from "../../../based/context";
import { ProductQuoteRecipentModel } from "../../../based/servers";
import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE, ContactModel, IUser, ProductPriceQuoteModel } from "../../../models";
import { ProductPriceQuoteUseCase } from "../usecase";
import { useManageProductQuoteBillTypesContext } from "./management-product-quote-bill-type-context";

class StatusFilterTypeApproveProductQuote {
    @observable type!: StatusFilterProducQuotationSheet;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}
class FilterApproveProductQuoteType extends IContextFilter {
    @observable approval_status?: number = undefined
    @observable created_by_id?: string = undefined
    @observable customer_id?: string = undefined
    @observable customers?: ProductQuoteRecipentModel[] = [];
    @observable users_created?: IUser[] = [];
    @observable sort?: string = '-' + StatusFilterProducQuotationSheet.total_amount
    @observable subject_type?: string = "1,2" // 1: cá nhân, 2 công ty
    @observable is_screen_approved?: number = 1
    @observable contact_select?: ContactModel[] = [];
    @observable types: StatusFilterTypeApproveProductQuote[] = [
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
        super()
        makeObservable(this)
    }
}
export class ApproveProductQuoteContextType extends IBaseContextType<ProductPriceQuoteModel, FilterApproveProductQuoteType> {
}
export const ApproveProductQuoteContext = React.createContext<ApproveProductQuoteContextType | null>(null);

export function useApproveProductQuoteContext(): ApproveProductQuoteContextType {
    return React.useContext(ApproveProductQuoteContext) as ApproveProductQuoteContextType
}

interface IProviderProps {
    children?: React.ReactNode;
    type: APPROVE_PRODUCT_QUOTE_SHEET_TYPE
}

const ApproveProductQuotesProvider = observer(({ children, type }: IProviderProps) => {
    const { isRefreshing, filter: filterDate, } = useManageProductQuoteBillTypesContext();
    const context = useBaseContextProvider<FilterApproveProductQuoteType, ProductPriceQuoteModel>(
        new FilterApproveProductQuoteType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, []);

    React.useEffect(() => {
        if (isRefreshing) {
            context.onRefresh()
        }
    }, [isRefreshing])

    React.useEffect(() => {
        context.onRefresh()
    }, [filterDate?.start, filterDate?.end])

    async function request(
        filter: FilterApproveProductQuoteType,
        index,
        pageSize
    ): Promise<{ count: number; list: ProductPriceQuoteModel[]; offset: number }> {
        const uc = new ProductPriceQuoteUseCase()
        const newFilter = JSON.parse(JSON.stringify(filter));

        if (type == APPROVE_PRODUCT_QUOTE_SHEET_TYPE.ALL) {
            newFilter.approval_status = undefined;
        } else {
            newFilter.approval_status = type;
        }

        return await uc.fetchInternal(
            {
                ...newFilter,
                [StatusFilterProducQuotationSheet.created_at]: `${filterDate?.start}${String(",")}${filterDate?.end}`,
            },
            index,
            pageSize);
    }

    return <ApproveProductQuoteContext.Provider value={{ ...context }}>
        {children}
    </ApproveProductQuoteContext.Provider>
});
export { ApproveProductQuotesProvider };

