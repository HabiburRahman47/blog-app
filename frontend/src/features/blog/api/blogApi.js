const API_BASE_URL = '/api/v1'

export async function getBlogs({page = 0, size = 10, search = "", category = ""}
= {}) {
    const params = new URLSearchParams({
        page,
        size,
        search,
    });
    if (category) {
        params.set("category", category);
    }

    const response = await fetch(`${API_BASE_URL}/blogs?${params}`);

    if (!response.ok) {
        throw new Error("Failed to fetch blogs");
    }

    return response.json();
}

export async function getBlogBySlug(slug) {
    const response = await fetch(
        `${API_BASE_URL}/blogs/${slug}`
    )

    if (!response.ok) {
        throw new Error("Failed to load blog")
    }

    return response.json()
}