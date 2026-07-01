import { PosAPI } from '../../../based/servers';

export class ContractUseCase {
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

  async createContract(param): Promise<any> {
    return await PosAPI.createAddressPOS(param)
  }
  async updateContract(id: number, param): Promise<any> {
    return await PosAPI.updateAddressPOS(id, param)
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
