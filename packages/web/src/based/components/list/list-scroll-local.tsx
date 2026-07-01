import { Spin } from 'antd';
import classNames from 'classnames';
import { IBaseContextLocalType } from 'core-context';
import { ReactNode, useContext } from "react";
import { ListToolbarLocal } from './list-toolbar-local';
interface IProps<C, T> {
    header?: ReactNode;
    headerTable?: ReactNode;
    renderItem: (item, index) => ReactNode;
    context: any;
    label?: string;
    renderToolbar?: ReactNode;
}
export const ListScrollLocal = <T, F>({ header, headerTable, label, context, renderItem, renderToolbar }: IProps<T, F>) => {
    const { loading, dataView, } = useContext(context) as IBaseContextLocalType<T>;
    return (
        <div className={classNames("w-full filter_content flex flex-col z-50 ")} >
            {header}
            <ListToolbarLocal<T, F>
                label={label}
                context={context}
            />
            {renderToolbar}
            {headerTable}

            <div className="w-full h-full flex relative flex-col overflow-y-auto">
                {!loading && dataView.map((item: any, index) =>
                    <div className='flex flex-row' key={index}>
                        {renderItem(item, index)}
                    </div>
                )}
                {loading &&
                    <div className="min-w-[440px] w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-50
                                    flex justify-center items-center flex-col"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                        <Spin />
                        <span>Loading...</span>
                    </div>
                }
            </div>
        </div>
    );
}
