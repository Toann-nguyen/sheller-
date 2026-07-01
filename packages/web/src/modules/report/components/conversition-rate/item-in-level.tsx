import { Dropdown } from 'antd';
import classNames from 'classnames';
import { useConversitionRateContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { ItemRate } from './item-rate';
import { ItemTotalRate } from './item-total-rate';
import { ItemTotalView } from './item-total-view';
import { ItemView } from './item-view';
interface IProps {
    period: string;
}
export const ItemInLevel = observer(({ period }: IProps) => {
    const { t, } = useTranslation("ratio-change-report");
    const { data } = useConversitionRateContext();
    const [levelView, setLevelView] = useState<any[]>([]);
    const [levelDefault, setLevelDefault] = useState<any[]>([]);
    useEffect(() => {
        if (data.filter.tracker_id) {
            let group = data.dataGroupTrackers.find(x => x.id === data.filter.tracker_id);
            if (group) {
                setLevelView(group.levels.slice(0, 2))
                setLevelDefault(group.levels);
            }
        }
    }, [data.filter.tracker_id])

    return (
        <div className='flex flex-col'>
            <div className=' sticky top-0 z-10 bg-white'>
                <div className='relative flex justify-center items-center h-10 min-w-[150px] border-b flex-none font-medium text-llg border-r'>
                    <span>{period} {t('date')}</span>
                    <Dropdown trigger={["click"]}
                        menu={{
                            style: { width: '150px', maxHeight: "300px" },
                            items: levelDefault.map((item, index) => {
                                return {
                                    key: item.id,
                                    label: item.short_name,
                                    disabled: levelView.find(x => x.id === item.id) ? true : false,
                                    onClick: () => {
                                        setLevelView([...levelView, item]);
                                    }
                                }
                            })
                        }}
                    >
                        <div className='absolute right-3'>
                            <IconBase icon='add-outline' size={16} color={Colors.blue[600]} />
                        </div>
                    </Dropdown>
                </div>
            </div>
            <div className='flex flex-row '>
                {levelView?.map((item, index) =>
                    <div key={index} className='flex flex-row'>
                        <div className='flex flex-col'>
                            <div className={classNames("w-[150px] sticky top-[40px] border-b h-[40px] flex-none border-r flex flex-row justify-center items-center",
                                { 'bg-blue-50': index !== 0 },
                                { 'bg-green-50': index === 0 }
                            )}>
                                <span className="text-lmd">{item.short_name} </span>
                                <Dropdown trigger={["click"]}
                                    menu={{
                                        style: { width: '150px', maxHeight: "300px" },
                                        items: levelDefault.filter(x => x.id !== item.id).map((obj, i) => {
                                            return {
                                                key: obj.id,
                                                label: obj.short_name,
                                                onClick: (key) => {
                                                    let check = levelView.find(x => x.id === key);
                                                    if (check) return;

                                                    let lstTemp = levelView.map((objNew, idx) => {
                                                        if (item.id == objNew.id && index == idx) {
                                                            return obj;
                                                        }
                                                        return objNew;
                                                    });
                                                    setLevelView([...lstTemp]);
                                                }
                                            }
                                        })
                                    }}
                                >
                                    <div className='cursor-pointer'>
                                        <IconBase icon='arrowdown' size={16} color={Colors.gray[700]} />
                                    </div>
                                </Dropdown>
                            </div>
                            <div className={classNames('h-7 sticky top-[80px]  flex-none border-b border-r flex justify-center items-center',
                                { 'bg-green-50': index === 0 },
                                { 'bg-white': index !== 0 }
                            )}>
                                <ItemTotalView levelId={item.id} period={period} />
                            </div>
                            <ItemView levelId={item.id} period={period} idx={index} />
                        </div>
                        {index > 0 &&
                            <div className='flex flex-col' key={index}>
                                <div className="w-[150px] sticky top-[40px] border-b h-[40px] flex-none bg-blue-50 border-r flex justify-center items-center">
                                    <span className="text-border-x">{item.short_name}/{levelView[0].short_name}</span>
                                </div>
                                <div className='h-7 flex-none sticky top-[80px] bg-white border-b border-r flex justify-center items-center'>
                                    <ItemTotalRate levelId={item.id} period={period} levelIdFirst={levelView[0].id} />
                                </div>
                                <ItemRate levelId={item.id} period={period} levelIdFirst={levelView[0].id} />
                            </div>
                        }
                    </div>
                )}
            </div>
        </div >
    );
});
