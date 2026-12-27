import { getCsrfToken } from "../../auth/services/AuthService";

const BASE_URL = "/api/v1/admin/categories";

async function handleResponse(response) {
    if (!response.ok) {
        const error = await response.json().catch(() => ({}));

        throw new Error(
            error.message || `Request failed with status ${response.status}`
        );
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

// Get all categories
export async function getAdminCategories() {
    const response = await fetch("/api/v1/categories", {
        credentials: "include",
    });

    return handleResponse(response);
}

// Create category
export async function createCategory(data) {
    const csrfToken = await getCsrfToken()
    const response = await fetch(BASE_URL, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": csrfToken
        },
        body: JSON.stringify(data),
    });

    return handleResponse(response);
}

// Update category
export async function updateCategory(id, data) {
    const csrfToken = await getCsrfToken()
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            "X-XSRF-TOKEN": csrfToken,
        },
        body: JSON.stringify(data),
    });

    return handleResponse(response);
}

// Delete category
export async function deleteCategory(id) {
    const csrfToken = await getCsrfToken()
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
            "X-XSRF-TOKEN": csrfToken,
        },
    });

    return handleResponse(response);
}