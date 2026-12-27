const API_BASE_URL = '/api/v1'

function getCookie(name) {
    const cookie = document.cookie
        .split('; ')
        .find((row) => row.startsWith(`${name}=`))

    return cookie ? decodeURIComponent(cookie.split('=').slice(1).join('=')) : null
}

export async function getCsrfToken() {
    const response = await fetch(`${API_BASE_URL}/auth/csrf`, {
        method: 'GET',
        credentials: 'include'
    })

    if(!response.ok) {
        throw new Error('Unable to obtain CSRF token')
    }
    
    const csrfToken = getCookie('XSRF-TOKEN')

    if(!csrfToken) {
        throw new Error('CSRF token cookie not found')
    }

    return csrfToken
}

async function login(email, password) {
    const csrfToken = await getCsrfToken()

    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        credentials: "include",
        headers: {
            'Content-Type': 'application/json',
            'X-XSRF-TOKEN': csrfToken
        },
        body: JSON.stringify({email, password}),
    })

    const data = await response.json().catch(() => null)

    if(!response.ok) {
        throw new Error(
            data?.detail || data?.message || 'Invalid email or password'
        )
    }

    return data
}

async function getCurrentUser() {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'GET',
        credentials: 'include'
    })

    if(response.status == 401) {
        return null;
    }

    if(!response.ok) {
        throw new Error("Unable to verify authetication")
    }

    return response.json()
}

async function logout() {
    const csrfToken = await getCsrfToken()

    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        credentials: "include",
        headers: {
            'X-XSRF-TOKEN': csrfToken
        },
    })

    if(response.status == 401) {
        return
    }

    if(!response.ok) {
        throw new Error("Unable to log out")
    }
}


const authService = {
    login,
    getCurrentUser,
    logout,
    getCsrfToken
}

export default authService