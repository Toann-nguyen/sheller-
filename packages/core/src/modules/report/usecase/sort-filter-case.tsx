
export type SortType = 'asc' | 'desc'

export class SortFilterCase<T> {
    data: T[] = []
    sortType: SortType = 'asc'
    sortField: string = ''

    constructor(
        data: T[],
        sortField: string,
    ) {
        this.data = data || []
        this.sortField = sortField || ''
    }

    doFilter = (sortType) => {
        this.sortType = sortType
        if (this.sortType === 'asc') {
            this.ascendingFilter()
        } else {
            this.descendingFilter()
        }
    }

    ascendingFilter = () => {
        this.data = this.data.sort((a, b) => {
            if (a[this.sortField] > b[this.sortField]) return 1
            if (a[this.sortField] < b[this.sortField]) return -1
            return 0
        })
    }

    descendingFilter = () => {
        this.data = this.data.sort((a, b) => {
            if (a[this.sortField] < b[this.sortField]) return 1
            if (a[this.sortField] > b[this.sortField]) return -1
            return 0
        })
    }

    getSortData = () => {
        return this.data
    }

}
