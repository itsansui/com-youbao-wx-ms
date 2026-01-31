import request from '@/utils/request.js'

// 核验票码流程

// 查询订单
export function getTicketListApi(params) {
    return request.get('/manage/trade/chainCode/list', params)
}

// 核验票码
export function checkTicketCodeApi(data) {
    return request.post('/manage/trade/orderBase/verification', data)
}