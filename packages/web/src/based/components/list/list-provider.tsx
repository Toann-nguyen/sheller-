import { LoadingOutlined } from '@ant-design/icons';
import { ListDataProvider2 } from 'core-base';
import { observer } from 'mobx-react';
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
const antIcon = <LoadingOutlined style={{ fontSize: 24 }} spin />;

interface IProps<T extends { id?: string | number | undefined; updated_at?: string | undefined; }> {
  data_provider: ListDataProvider2<T, any, any>;
  delegate: (data: T, index: number) => any;
}
@observer
export class BaseListProvider<T extends { id?: string | number | undefined; updated_at?: string | undefined; }> extends React.Component<IProps<T>> {
  render() {
    const { data_provider } = this.props;
    return (
      <InfiniteScroll
        dataLength={data_provider.data.length} //This is important field to render the next data
        next={() => data_provider.fetchMore()}
        hasMore={data_provider.hasMore}
        refreshFunction={data_provider.refreshData}
        scrollThreshold={-50}
        loader={
          <>
            {/* <Spin indicator={antIcon} />
            <span>Loading ...</span> */}
          </>
        }
        // endMessage={
        //   <p style={{ textAlign: 'center' }}>
        //     <b>Yay! You have seen it all</b>
        //   </p>
        // }
        scrollableTarget="table-select-availabel-data"
      >
        {data_provider.data.map(this.props.delegate)}
      </InfiniteScroll>
    )
  }
}