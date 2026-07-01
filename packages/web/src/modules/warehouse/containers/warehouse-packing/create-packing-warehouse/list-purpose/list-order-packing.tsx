import { Spin, Tabs } from "antd";
import classNames from "classnames";
import { PACKING_WAREHOUSE_STATUS, REFERENCE_EXCULDE } from "core-model";
import { ListOrderProvider, useCreatePackingWarehousesContext } from "core-modules";
import debounce from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { ItemOrderPacking } from "src/modules/warehouse/components/warehouse-packing/item-order-packing";

export const ListOrderPacking = observer(() => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { data } = useCreatePackingWarehousesContext()

  const onChangeKeyword = debounce((value) => {
    provider.setFilter({ ...provider.filter, query: value })
    provider.refreshData()
  }, 500)

  let provider = useMemo(() => {
    let p = new ListOrderProvider();
    p.setFilter({
      include: "sales_order_items",
      reference_exculde: REFERENCE_EXCULDE.REFERENCE_EXCULDE_PACKING,
    })
    return p;
  }, [])

  useEffect(() => {
    provider.refreshData()
  }, [])

  return <div className="w-full flex flex-col space-y-1">
    <span className="text-gray-900 text-md font-medium">{t("list_order_packing")}</span>
    <div className="w-full flex flex-col ">
      <Tabs
        hideAdd
        className="w-full !h-full"
        tabBarStyle={{ marginBottom: 0, paddingBottom: 0, height: 28 }}
        onChange={(index) => {
          setActiveIndex(Number(index))
        }}
      >
        <Tabs.TabPane
          tab={
            <div className='flex flex-row items-center'>
              <span className={classNames('font-normal', { 'text-blue-600': activeIndex === 0 }, { 'text-gray-600': activeIndex !== 0 })}
              >{t("list_order_packing")} {provider.total}</span>
            </div>
          }
          key={0}
        >
          <div className="w-full h-[250px] flex flex-col">
            <div className="w-full py-1.5 h-[50px]">
              <input
                onChange={(e) => {
                  onChangeKeyword(e.target.value)
                }}
                className="p-2 outline-none border w-[70%]"
                placeholder={t("search") || ""}
              />
            </div>
            <div id={"scrollableDiv2"} className="w-full h-full overflow-y-auto border border-gray-100">
              <InfiniteScroll
                dataLength={provider.data.length} //This is important field to render the next data
                next={() => {
                  provider.fetchMore()
                }}
                scrollThreshold={-50}
                hasMore={provider.hasMore}
                // refreshFunction={data_provider.refreshData}
                loader={provider.isFetchData && <div className="w-full h-[200px] items-center justify-center flex">
                  <Spin />
                </div>}
                scrollableTarget="scrollableDiv2"
              >
                {provider.data.map((item, index) => (
                  <ItemOrderPacking item={item} key={index}
                    disabled={data?.step !== PACKING_WAREHOUSE_STATUS.STATUS_NEW}
                  />
                ))}
              </InfiniteScroll>
            </div>
          </div>
        </Tabs.TabPane>
        <Tabs.TabPane
          tab={
            <div className='flex flex-row items-center'>
              <span
                className={classNames('font-normal', { 'text-blue-600': activeIndex === 1 }, { 'text-gray-600': activeIndex !== 1 })}
              >{t("selected")} {data.order_selected.length}</span>
            </div>
          }
          key={1}
        >
          <div className="flex flex-col h-[250px] overflow-y-auto">
            {data.order_selected.map((item, index) =>
              <ItemOrderPacking item={item} key={index}
                disabled={data?.step !== PACKING_WAREHOUSE_STATUS.STATUS_NEW}
              />
            )}
          </div>
        </Tabs.TabPane>
      </Tabs>
    </div>
  </div>
})