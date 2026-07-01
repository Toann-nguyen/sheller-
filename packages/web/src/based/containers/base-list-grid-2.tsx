import classNames from 'classnames';
import { IBaseContextType } from 'core-context';
import { observer } from 'mobx-react';
import { useContext, useRef } from 'react';
import { ListScrollGrid2 } from 'src/based/components/list/list-scroll-grid2';
import { CollapseExtend } from '../components/custom';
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
  isShowFilterSidebar?: boolean;
}

export const BaseListGrid2 = observer(<T, F>(props: IProps<T, F>) => {
  const { isCreate, dataView, itemUpdate, isImport, isShowFilter } = useContext(props.context) as IBaseContextType<T, F>;
  const divRef = useRef<HTMLDivElement>(null)
  // useEffect(() => {
  //     if (isCreate || itemUpdate) {
  //         setTimeout(() => {
  //             divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  //         }, 200)
  //     }
  // }, [isCreate, itemUpdate])

  return (
    <div className="w-full h-full flex flex-col">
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
      <div className="flex flex-row w-full h-full flex-grow-limit">
        <div
          className={classNames(
            "filter_menu z-0 flex flex-none flex-col h-full overflow-y-auto",
            {
              "w-[200px] lg:w-[280px] xl:w-[300px] open": props?.isShowFilterSidebar,
              "w-0": !props?.isShowFilterSidebar,
            },
            { "overflow-y-visible": isCreate || isImport }
          )}
          style={{ minHeight: 0 }}
        >
          {props?.isShowFilterSidebar && props.filter}
        </div>
        <div className={classNames('w-full h-full flex flex-col',
          { 'overflow-y-auto': isCreate || isImport })}
          style={{ minHeight: 0 }}>

          {/* {isCreate && props.create && props.create} */}

          <ListScrollGrid2<T, F>
            renderItemList={props.renderItemList}
            renderItemGrid={props.renderItemGrid}
            context={props.context}
            dataSort={props.dataSort}
            label={props.label}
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
      </div>
    </div>
  );
});
