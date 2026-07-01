
import { Dropdown, Tabs } from "antd";
import { observer } from 'mobx-react';
import { useMemo, useReducer, useState } from "react";
import { useTranslation } from 'react-i18next';
import { ListDistrictsProvider } from "src/context/systerm/systems/list-districts-provider";
import { ListProvincesProvider } from "src/context/systerm/systems/list-provinces-provider";
import { ListWardsProvider } from "src/context/systerm/systems/list-wards-provider";
interface IPropsType {
    onSelect?: (province, district, ward) => void;
    placeholder?: string;
    provinceProps?: any;
    districtProps?: any;
    wardProps?: any;
    displayValue?: string;
    className?: string;
}
export const SelectCityDistrictWard = observer(({ className, displayValue, onSelect, placeholder, provinceProps, districtProps, wardProps }: IPropsType) => {
    const [t,] = useTranslation("camera")
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    const [province, setProvince] = useState<any>();
    const [district, setDistrict] = useState<any>();
    const [ward, setWard] = useState<any>();
    const [active, setActive] = useState<"province" | "district" | "ward">("province");

    let providerProvince = useMemo(() => {
        let p = new ListProvincesProvider();
        p.refreshData();
        setTimeout(() => {
            forceUpdate();
        }, 1500)
        return p;
    }, [])
    let providerDistrict = useMemo(() => {
        let p = new ListDistrictsProvider(province?.gso_id);
        p.refreshData();
        setTimeout(() => {
            forceUpdate();
        }, 1500)
        return p;
    }, [province])
    let providerWard = useMemo(() => {
        let p = new ListWardsProvider(district?.gso_id);
        p.refreshData();
        setTimeout(() => {
            forceUpdate();
        }, 1500)
        return p;
    }, [district])


    const renderDropdown = () => {
        return <div className="bg-white shadow border overflow-hidden" style={{ minHeight: 0 }}>
            <Tabs defaultActiveKey="1"
                tabBarStyle={{ paddingInline: 12 }}
                activeKey={active}
                onTabClick={(activeKey: any) => setActive(activeKey)}
            >
                <Tabs.TabPane tab={t("province")} key="province"
                >
                    <div className="overflow-y-auto flex flex-col h-[200px]">
                        {providerProvince.data.map((item, index) =>
                            <div key={index}
                                onClick={() => {
                                    setActive("district")
                                    setProvince(item);
                                }}
                                className="hover:bg-gray-50 cursor-pointer px-3 py-1">
                                {item.name}
                            </div>
                        )}
                    </div>
                </Tabs.TabPane>
                <Tabs.TabPane
                    disabled={!province}
                    tab={t("district")} key="district">
                    <div className="overflow-y-auto flex flex-col h-[200px]">
                        {providerDistrict.data.map((item, index) =>
                            <div key={index}
                                onClick={() => {
                                    setActive("ward")
                                    setDistrict(item);
                                }}
                                className="hover:bg-gray-50 cursor-pointer px-3 py-1">
                                {item.name}
                            </div>
                        )}
                    </div>
                </Tabs.TabPane>
                <Tabs.TabPane
                    disabled={!district}
                    tab={t("ward")} key="ward">
                    <div className="overflow-y-auto flex flex-col h-[200px]">
                        {providerWard.data.map((item, index) =>
                            <div key={index}
                                onClick={() => {
                                    setWard(item);
                                    setActiveDropdonw(false);
                                    onSelect && onSelect(province, district, item);
                                }}
                                className="hover:bg-gray-50 cursor-pointer px-3 py-1">
                                {item.name}
                            </div>
                        )}
                    </div>
                </Tabs.TabPane>
            </Tabs>
        </div>
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                overlay={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                <div className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    border-b-[1px] border-gray-100
                    h-6 w-full hover:none`+ className}>
                    {displayValue ?
                        <span className="text-gray-700">{displayValue}</span>
                        :
                        <span className="text-gray-400">{placeholder || t('choice')}</span>
                    }
                </div>
            </Dropdown>
        </div >
    );
})




