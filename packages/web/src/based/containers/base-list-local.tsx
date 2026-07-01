import { observer } from "mobx-react";
import { ListScrollLocal } from "../components/list/list-scroll-local";
interface IProps<T, F> {
    header?: React.ReactNode;
    headerTable?: React.ReactNode;
    renderItem: (item, index) => React.ReactNode;
    createItem?: React.ReactNode;
    context: any;
    label?: string;
    popupSetting?: React.ReactNode;
    renderToolbar?: React.ReactNode;
}

export const BaseListLocal = observer(<T, F>(props: IProps<T, F>) => {

    return <div className="relative w-full h-full flex flex-col overflow-y-auto" style={{ minHeight: 300 }}>
        <div className="flex flex-row w-full">
            <ListScrollLocal<T, F>
                header={props.header}
                headerTable={props.headerTable}
                renderItem={props.renderItem}
                context={props.context}
                label={props.label}
                renderToolbar={props.renderToolbar}
            />
        </div>
        {props.createItem && props.createItem}
        {props.popupSetting}
    </div>
})