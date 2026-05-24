import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const sendOTP = (mobile) => api.post('/auth/send-otp', { mobile })
export const verifyOTP = (mobile, otp) => api.post('/auth/verify-otp', { mobile, otp })
export const getProfile = (userId) => api.get(`/profile/${userId}`)
export const getOffers = () => api.get('/offers')
export const getStores = () => api.get('/stores')
export const getSupportInfo = () => api.get('/support/info')
export const submitSupport = (data) => api.post('/support', data)

export default api
