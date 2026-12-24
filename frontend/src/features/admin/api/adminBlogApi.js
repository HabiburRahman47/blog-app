import  { getCsrfToken }  from '../../auth/services/AuthService'

const API_BASE_URL = '/api/v1'

export async function getAdminBlogs({
    page = 0,
    size = 10,
    search = '',
    category = ''
} = {}) {
    const params = new URLSearchParams({
        page,
        size
    })

    if (search.trim()) {
        params.set('search', search.trim())
    }

    if (category) {
        params.set('category', category)
    }

    const response = await fetch(
        `${API_BASE_URL}/admin/blogs?${params}`,
        {
            method: 'GET',
            credentials: 'include'
        }
    )

    const data = await response.json()

    if (!response.ok) {
        throw new Error(`Failed to fetch admin blogs: HTTP ${response.status}`)
    }

    return data;
}

export async function deleteBlog(id) {
    const csrfToken = await getCsrfToken()

    const response = await fetch(
        `${API_BASE_URL}/admin/blogs/${id}`,
        {
            method: 'DELETE',
            credentials: "include",
            headers: {
                'X-XSRF-TOKEN': csrfToken
            }
        }
    )

    if (!response.ok) {
        throw new Error(`Failed to delete blog: HTTP ${response.status}`)
    }
}