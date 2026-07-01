import { PosAPI } from '../../../based/servers';
import { IPOSCreate } from '../../../based/servers/params/pos.param';

export class AddressPOSUseCase {
  constructor() { }
  async fetchInternal(
    filter: any,
    page: number,
    page_size: number = 25
  ): Promise<{ count: number; offset: number; list: any }> {
    const res = await PosAPI.listAddress({ page: page, page_size: page_size, ...filter })
    return {
      list: res.Data.data,
      count: res.Data.total || res.Data.total_by_filter,
      offset: 0
    }
  }

  async createAddressPOS(props: IPOSCreate): Promise<any> {
    return await PosAPI.createAddressPOS(props)
  }
  async updateAddressPOS(id: number,props: IPOSCreate): Promise<any> {
    return await PosAPI.updateAddressPOS(id,props)
  }
  // async deleteInternal(id: (number | string | undefined)[]): Promise<{ count: number; offset: number; list: any; }> {
  //     const res = await SystemAPI.deleteShipping(id)
  //     return {
  //         list: res.Data.data,
  //         count: res.Data.total,
  //         offset: 0
  //     }
  // }
}
