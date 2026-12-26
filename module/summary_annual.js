// 年度听歌报告
const createOption = require('../util/option.js')
module.exports = (query, request) => {
  const year = String(query.year)
  const base = '/api/activity/summary/annual'
  if (Number(year) >= 2025) {
    return request(`${base}/data/get`, { year }, createOption(query))
  }

  const key = ['2017', '2018', '2019'].includes(year) ? 'userdata' : 'data'
  return request(`${base}/${year}/${key}`, {}, createOption(query))
}
