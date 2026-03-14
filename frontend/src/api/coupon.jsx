import axios from 'axios'

export const getAvailableCoupons = async (token) => {
  return axios.get('http://localhost:5001/api/user/coupons', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export const getMyCoupons = async (token) => {
  return axios.get('http://localhost:5001/api/user/coupons/my', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export const claimCoupon = async (token, payload) => {
  return axios.post('http://localhost:5001/api/user/coupons/claim', payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export const applyCoupon = async (token, code) => {
  return axios.post(
    'http://localhost:5001/api/user/coupons/apply',
    { code },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )
}

export const getCouponsForStaff = async (token) => {
  return axios.get('http://localhost:5001/api/coupon', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export const createCoupon = async (token, payload) => {
  return axios.post('http://localhost:5001/api/coupon', payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export const updateCoupon = async (token, id, payload) => {
  return axios.put(`http://localhost:5001/api/coupon/${id}`, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}
