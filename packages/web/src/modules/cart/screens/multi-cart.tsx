import { CartMultiProvider, useCartMultiContext } from "core-modules"
import { debounce } from "debounce"
import { observer } from "mobx-react"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { useLocation } from "react-router-dom"
import { IconBase } from "web-components"
import { ListItemCart } from "../containers/multi-cart/list-item-cart"
import { OrderViewCart } from "../containers/multi-cart/order-view-cart"

export const MultiCartScreen = observer(() => {
    return <CartMultiProvider>
        <ListData />
    </CartMultiProvider>
})
interface IProps {
}

const ListData = observer((props: IProps) => {
    const { t, } = useTranslation("cart");
    const { data, onViewLayout, itemView, onRefresh, filter } = useCartMultiContext()
    const location = useLocation();
    useEffect(() => {
        if (location.state?.cart) {
            onViewLayout(location.state?.cart);
        }
    }, [location.state])

    return <div className="w-full h-full flex flex-col" >
        <div className="flex flex-col px-3 py-3.5 border-b border-gray-100">
            <span className="font-medium text-lg">{t("all_cart")}</span>
        </div>
        <div
            className={
                'border border-gray-100 px-3 w-1/2 my-[6px] ml-3 h-9 py-2 flex group-focus-within:border-blue-600 items-center rounded '
            }
        >
            <IconBase icon='search-outline' size={'16px'} />
            <input
                className='w-full text-md ml-2 bg-transparent outline-none border-0'
                placeholder={t("search")!}
                onChange={debounce((value) => {
                    filter.query = value.target.value;
                    onRefresh()
                }, 500)}
            />
        </div>
        {data.length > 0 &&
            <div className="flex flex-row w-full h-full overflow-hidden">
                <ListItemCart />
                {itemView &&
                    <OrderViewCart />
                }
            </div>
        }
        {data.length === 0 &&
            <div className="w-full h-full flex justify-center items-center">
                <span className="text-llg text-gray-500">{t("data_not_found")}</span>
            </div>
        }
    </div>

})