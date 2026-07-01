import { makeObservable } from "mobx"

export class ConversitionRateModel {
    period!: number
    data?: {
        level_id: number
        count: number
    }[] = []

    constructor() {
        makeObservable(this)
    }

}

const dataLevelConvertRate = {
    "data": [
        {
            "period": 3,
            "data": [
                {
                    "level_id": 1,
                    "count": 142
                },
                {
                    "level_id": 2,
                    "count": 100
                },
                {
                    "level_id": 3,
                    "count": 6
                },
                {
                    "level_id": 4,
                    "count": 9
                },
                {
                    "level_id": 5,
                    "count": 23
                },
                {
                    "level_id": 6,
                    "count": 2
                },
                {
                    "level_id": 7,
                    "count": 9
                },
                {
                    "level_id": 8,
                    "count": 14
                },
                {
                    "level_id": 10,
                    "count": 1
                },
                {
                    "level_id": 11,
                    "count": 6
                },
                {
                    "level_id": 12,
                    "count": 8
                },
                {
                    "level_id": 27,
                    "count": 5
                },
                {
                    "level_id": 28,
                    "count": 18
                },
                {
                    "level_id": 31,
                    "count": 4
                },
                {
                    "level_id": 32,
                    "count": 4
                },
                {
                    "level_id": 73,
                    "count": 14
                },
                {
                    "level_id": 74,
                    "count": 18
                },
                {
                    "level_id": 76,
                    "count": 1
                }
            ]
        },
        {
            "period": 7,
            "data": [
                {
                    "level_id": 1,
                    "count": 142
                },
                {
                    "level_id": 2,
                    "count": 100
                },
                {
                    "level_id": 3,
                    "count": 8
                },
                {
                    "level_id": 4,
                    "count": 10
                },
                {
                    "level_id": 5,
                    "count": 25
                },
                {
                    "level_id": 6,
                    "count": 2
                },
                {
                    "level_id": 7,
                    "count": 11
                },
                {
                    "level_id": 8,
                    "count": 14
                },
                {
                    "level_id": 10,
                    "count": 1
                },
                {
                    "level_id": 11,
                    "count": 6
                },
                {
                    "level_id": 12,
                    "count": 13
                },
                {
                    "level_id": 16,
                    "count": 1
                },
                {
                    "level_id": 21,
                    "count": 1
                },
                {
                    "level_id": 25,
                    "count": 1
                },
                {
                    "level_id": 27,
                    "count": 6
                },
                {
                    "level_id": 28,
                    "count": 20
                },
                {
                    "level_id": 29,
                    "count": 2
                },
                {
                    "level_id": 31,
                    "count": 5
                },
                {
                    "level_id": 32,
                    "count": 6
                },
                {
                    "level_id": 33,
                    "count": 1
                },
                {
                    "level_id": 73,
                    "count": 18
                },
                {
                    "level_id": 74,
                    "count": 21
                },
                {
                    "level_id": 75,
                    "count": 1
                },
                {
                    "level_id": 76,
                    "count": 2
                }
            ]
        },
        {
            "period": 14,
            "data": [
                {
                    "level_id": 1,
                    "count": 142
                },
                {
                    "level_id": 2,
                    "count": 100
                },
                {
                    "level_id": 3,
                    "count": 8
                },
                {
                    "level_id": 4,
                    "count": 10
                },
                {
                    "level_id": 5,
                    "count": 27
                },
                {
                    "level_id": 6,
                    "count": 2
                },
                {
                    "level_id": 7,
                    "count": 12
                },
                {
                    "level_id": 8,
                    "count": 14
                },
                {
                    "level_id": 10,
                    "count": 2
                },
                {
                    "level_id": 11,
                    "count": 8
                },
                {
                    "level_id": 12,
                    "count": 14
                },
                {
                    "level_id": 16,
                    "count": 1
                },
                {
                    "level_id": 21,
                    "count": 1
                },
                {
                    "level_id": 22,
                    "count": 1
                },
                {
                    "level_id": 25,
                    "count": 4
                },
                {
                    "level_id": 27,
                    "count": 10
                },
                {
                    "level_id": 28,
                    "count": 20
                },
                {
                    "level_id": 29,
                    "count": 3
                },
                {
                    "level_id": 31,
                    "count": 6
                },
                {
                    "level_id": 32,
                    "count": 7
                },
                {
                    "level_id": 33,
                    "count": 3
                },
                {
                    "level_id": 73,
                    "count": 18
                },
                {
                    "level_id": 74,
                    "count": 21
                },
                {
                    "level_id": 75,
                    "count": 2
                },
                {
                    "level_id": 76,
                    "count": 2
                }
            ]
        },
    ],
    "level_data": []
}