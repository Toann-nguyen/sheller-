import { makeObservable } from "mobx";

export interface IDataProvider<Item> {
    data: Item[];
    total: number;
    loading: boolean;

    loadMore(limit: number): Promise<void>;
    load(limit: number, offset: number): Promise<void>;
}