import request from '@/utils/request.js'

// 获取活动列表
export function getActivityListApi(params) {
    return request.get('/front/activity/info/list', params)
}

// 获取活动详情
export function getActivityDetailApi(params) {
    return request.get('/front/activity/info/detail', params)
}

// 获取活动票种列表
export function getActivityTicketListApi(params) {
    return request.get('/front/activity/info/tickets', params)
}

// 活动时间线
export function getActivityTimelinesApi(params) {
    return request.get('/front/activity/info/timelines', params)
}

// 统计单个活动数据情况
export function getActivityStatisticsApi(params) {
    return request.get('/manage/activity/verification/stats', params)
}

