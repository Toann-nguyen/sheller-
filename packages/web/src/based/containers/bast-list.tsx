import classNames from "classnames";
import { IBaseContextType } from "core-context";
import { observer } from "mobx-react";
import { useContext } from "react";
import { CollapseExtend } from "../components/custom";
import { ListScroll } from "../components/list/list-scroll";
export interface IItemSort {
    key: string;
    label: string;
}
interface IProps<T, F> {
    create?: React.ReactNode;
    import?: React.ReactNode;
    header: React.ReactNode;
    filter: React.ReactNode;
    filterDefault?: React.ReactNode;
    renderItem: (item, index) => React.ReactNode;
    context: any;
    dataSort?: IItemSort[];
    label?: string;
    rightContent?: React.ReactNode;
    popupSetting?: React.ReactNode;
    advanceHeader?: React.ReactNode;
    filterToobarCustom?: React.ReactNode;
}

export const BaseList = observer(<T, F>(props: IProps<T, F>) => {
    const { isShowFilter, isCreate, dataView, isImport } = useContext(props.context) as IBaseContextType<T, F>;

    let isShowRight = false;
    if (props.rightContent && dataView.length > 0) {
        isShowRight = true;
    }

    return <div className={classNames("relative w-full h-full flex flex-col ",
        { "overflow-hidden overflow-y-auto": isCreate || isImport }
    )}
        style={{ minHeight: 0 }}>
        {props.header}
        {props.create &&
            <CollapseExtend isOpen={!!isCreate}>
                {props.create}
            </CollapseExtend>
        }

        {props.import &&
            <CollapseExtend isOpen={!!isImport}>
                {props.import}
            </CollapseExtend>
        }
        <div className="flex flex-row w-full h-full flex-grow-limit">
            <div className={classNames("filter_menu z-0 flex flex-none flex-col h-full w-[200px] lg:w-[280px] xl:w-[300px] overflow-y-auto",
                { "open ": isShowFilter },
                { "overflow-y-visible": isCreate || isImport }
            )}
                style={{ minHeight: 0 }}>
                {props.filter}
            </div>
            <ListScroll<T, F>
                renderItem={props.renderItem}
                context={props.context}
                dataSort={props.dataSort}
                advanceHeader={props.advanceHeader}
                filterDefault={props.filterDefault}
                filterToobarCustom={props.filterToobarCustom}
                label={props.label}
            />
            {props.rightContent && dataView.length > 0 &&
                <div className={classNames("h-full flex flex-col w-full",
                    // { "right_content open": isShowRight }
                )}>
                    {props.rightContent}
                </div>
            }
            {/* {props.rightContent && dataView.length > 0 && */}
            {/* <div className="w-full h-full flex flex-col">
                    {props.rightContent}
                </div> */}
            {/* } */}
        </div>
        {props.popupSetting}
    </div>
})