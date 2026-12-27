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

export async function getAdminBlogById(id) {
    const response = await fetch(
        `${API_BASE_URL}/admin/blogs/${id}`,
        {
            method: 'GET',
            credentials: 'include'
        }
    )

    if (!response.ok) {
        throw new Error(
            `Failed to fetch blog: HTTP ${response.status}`
        )
    }

    return response.json()
}

export async function updateBlog(id, blogData, image = null) {
    const csrfToken = await getCsrfToken()

    const formData = new FormData()

    formData.append(
        'blog',
        new Blob(
            [JSON.stringify(blogData)],
            {type: 'application/json'}
        )
    )

    if (image) {
        formData.append('image', image)
    }

    const response = await fetch(
        `${API_BASE_URL}/admin/blogs/${id}`,
        {
            method: 'PUT',
            credentials: 'include',
            headers: {
                'X-XSRF-TOKEN': csrfToken
            },
            body: formData
        }
    )

    const data = await response.json().catch(() => null)

    if (!response.ok) {
        throw new Error(
            data?.detail || `Failed to update blog: HTTP ${response.status}`
        )
    }

    return data

}

export async function createBlog(blogData, image = null) {
    const csrfToken = await getCsrfToken()

    const formData = new FormData()

    // Only send fields accepted by BlogCreateRequest.
    const requestData = {
        title: blogData.title,
        summary: blogData.summary,
        content: blogData.content,
        categoryId: blogData.categoryId
    }

    formData.append(
        'blog',
        new Blob(
            [JSON.stringify(requestData)],
            { type: 'application/json' }
        )
    )

    if (image) {
        formData.append('image', image)
    }

    const response = await fetch(
        `${API_BASE_URL}/admin/blogs`,
        {
            method: 'POST',
            credentials: 'include',
            headers: {
                'X-XSRF-TOKEN': csrfToken
            },
            body: formData
        }
    )

    const data = await response.json().catch(() => null)

    if (!response.ok) {
        throw new Error(
            data?.detail || `Failed to create blog: HTTP ${response.status}`
        )
    }

    return data
}