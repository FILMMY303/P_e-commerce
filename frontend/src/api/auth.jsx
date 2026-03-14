import axios from 'axios'


export const currentUser = async (token) => await axios.post('http://localhost:5001/api/current-user', {}, {
    headers: {
        Authorization: `Bearer ${token}`
    }
})

export const currentAdmin = async (token) => {
    return await axios.post('http://localhost:5001/api/current-admin', {}, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const forgotPassword = async (email) => {
    return await axios.post('http://localhost:5001/api/forgot-password', { email })
}

export const resetPassword = async (token, newPassword) => {
    return await axios.post('http://localhost:5001/api/reset-password', {
        token,
        newPassword,
    })
}

export const getProfile = async (token) => {
    return await axios.get('http://localhost:5001/api/profile', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}

export const updateProfile = async (token, payload) => {
    return await axios.put('http://localhost:5001/api/profile', payload, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
}