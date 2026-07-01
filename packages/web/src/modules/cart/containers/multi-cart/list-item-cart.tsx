import { Modal } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { CartDeleteUseCase, useCartMultiContext } from "core-modules";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, IconBase } from "web-components";
const { confirm } = Modal;
interface IProps {
}

export const ListItemCart = observer((props: IProps) => {
    const { t, } = useTranslation("cart");
    const { data, onViewLayout, itemView, onRefresh, indexPage, pageSize, total, onNext, onPrev, } = useCartMultiContext()
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    // useEffect(() => {
    //     window.eventEmiter.on("refreshCart", () => {
    //         onRefresh();
    //     });
    //     return () => {
    //         window.eventEmiter.off("refreshCart", () => {
    //             onRefresh();
    //         });
    //     };
    // }, [])

    const onDeleteItem = async (item) => {
        confirm({
            title: t("warning"),
            content: t("you_sure_delete_cart"),
            async onOk() {
                showLoading()
                const uc = new CartDeleteUseCase();
                let res = await uc.process(item.id);
                if (itemView?.id === item.id) {
                    onViewLayout(undefined);
                }
                hideLoading();
                if (res) {
                    data.splice(data.findIndex((x) => x.id === item.id), 1);
                    forceUpdate();
                }
                window.eventEmiter.emit("refreshCart")
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    return (
        <div className={classNames("flex flex-col ", { "w-full": !itemView }, { "w-1/3": itemView })}>
            <div className="flex flex-row justify-end bg-gray-50 py-1 px-2">
                {total > 0 && (
                    <div className='flex flex-row items-center'>
                        <span className='text-xs mr-2 text-gray-800'>
                            {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t("cart")}
                        </span>
                        <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                            disabled={indexPage === 1}
                        />
                        <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                            disabled={pageSize * indexPage >= total}
                        />
                    </div>
                )}
            </div>
            <div
                style={{ minHeight: 0 }}
                className={classNames("flex flex-col h-full overflow-y-auto w-full")}>
                {data?.map((item, index) =>
                    <div key={index}
                        onClick={() => onViewLayout(item)}
                        className={classNames("cursor-pointer group hover:bg-gray-50 flex flex-row h-[70px] flex-none border-b items-center px-3 justify-between",
                            { "bg-blue-50": item.customer_id && item.customer_id === itemView?.customer_id },
                            { "bg-blue-50": item.lead_id && item.lead_id === itemView?.lead_id },
                        )}
                    >
                        <div className="flex flex-row w-1/2 items-center space-x-2">
                            <div className="relative w-[56px] h-[56px] flex-none">
                                <div
                                    style={{ backgroundColor: getColorFromId(item.id!) }}
                                    className="w-[56px] h-[56px] rounded-full border text-white flex-none justify-center items-center flex">
                                    <span className="font-medium text-[36px]">{item.name?.charAt(0).toLocaleUpperCase()}</span>
                                </div>
                            </div>
                            <span className="text-llg text-left truncate text-ellipsis overflow-hidden font-medium">{item.name}</span>
                        </div>
                        <span>{item.items_count} {t("product")}</span>
                        <button className="group-hover:visible invisible hover:text-red-400 text-gray-500"
                            onClick={(e) => {
                                onDeleteItem(item)
                                e.stopPropagation();
                            }}>
                            <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    )


})