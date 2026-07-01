import classNames from 'classnames';
import { IBaseContextType } from 'core-context';
import { observer } from 'mobx-react';
import { useContext, useRef } from 'react';
import { CollapseExtend } from '../components/custom';
import { ListScrollGridList } from '../components/list/list-scroll-grid-list';
export interface IItemSort {
    key: string;
    label: string;
}
interface IProps<T, F> {
    create?: React.ReactNode;
    header?: React.ReactNode;
    filter?: React.ReactNode;
    filterDefault?: React.ReactNode;
    filterToobarCustom?: React.ReactNode;
    renderItemList: (item, index) => React.ReactNode;
    renderItemGrid: (item, index) => React.ReactNode;
    context: any;
    dataSort?: IItemSort[];
    label?: string;
    rightContent?: React.ReactNode;
    popupSetting?: React.ReactNode;
    deleteMulti?: boolean;
    import?: React.ReactNode;
    printBarcode?: boolean;
    advanceHeader?: React.ReactNode;
    renderTitle?: React.ReactNode;
    renderEmpty?: React.ReactNode;
    additionLayout?: React.ReactNode;
    filterGrid?: React.ReactNode;
}

export const BaseListGridList = observer(<T, F>(props: IProps<T, F>) => {
    const { isCreate, dataView, itemUpdate, isImport } = useContext(props.context) as IBaseContextType<T, F>;
    const divRef = useRef<HTMLDivElement>(null)
    // useEffect(() => {
    //     if (isCreate || itemUpdate) {
    //         setTimeout(() => {
    //             divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    //         }, 200)
    //     }
    // }, [isCreate, itemUpdate])

    return (
        <div className={classNames('relative w-full h-full flex flex-col',
            { 'overflow-y-auto': isCreate || isImport })}
            style={{ minHeight: 0 }}>
            {!isCreate && props.header && props.header}
            {props.create &&
                <CollapseExtend isOpen={!!isCreate}>
                    <div ref={divRef}>
                        {props.create}
                    </div>
                </CollapseExtend>
            }
            {props.import &&
                <CollapseExtend isOpen={!!isImport}>
                    {props.import}
                </CollapseExtend>
            }
            {/* {isCreate && props.create && props.create} */}
            <ListScrollGridList<T, F>
                renderItemList={props.renderItemList}
                renderItemGrid={props.renderItemGrid}
                context={props.context}
                dataSort={props.dataSort}
                label={props.label}
                filter={props.filter}
                filterDefault={props.filterDefault}
                filterToobarCustom={props.filterToobarCustom}
                deleteMulti={props.deleteMulti}
                printBarcode={props.printBarcode}
                advanceHeader={props.advanceHeader}
                renderTitle={props.renderTitle}
                renderEmpty={props.renderEmpty}
                additionLayout={props.additionLayout}
                filterGrid={props.filterGrid}
            />
            {props.rightContent && dataView.length > 0 && (
                <div className='w-full h-full flex flex-col'>{props.rightContent}</div>
            )}
            {props.popupSetting && props.popupSetting}
        </div>
    );
});
