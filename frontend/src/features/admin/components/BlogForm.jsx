import { useState } from 'react'

function BlogForm({
    initialData = {},
    onSubmit,
    isSubmitting = false
}) {
    const [title, setTitle] = useState(initialData.title || '')
    const [summary, setSummary] = useState(initialData.summary || '')
    const [content, setContent] = useState(initialData.content || '')
    const [categoryId, setCategoryId] = useState(initialData.categoryId || '')
    const [image, setImage] = useState(null)
    const [removeFeaturedImage, setRemoveFeaturedImage] = useState(false)

    function handleSubmit(event) {
        event.preventDefault()
       
        const blogData = {
            title,
            summary,
            content,
            categoryId: categoryId ? Number(categoryId): null,
            removeFeaturedImage
        }

        onSubmit(blogData, image)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y p-10">
        
             <div>
                <label>Title</label>
                <input 
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    className="w-full border p-2"
                    required
                />
            </div>

            <div>
                <label>Summary</label>
                <input 
                    type="text"
                    value={summary}
                    onChange={(event) => setSummary(event.target.value)}
                    className="w-full border p-2"
                />
            </div>

            <div>
                <label>Content</label>
                <input 
                    type="text"
                    value={content}
                    onChange={(event) => setContent(event.target.value)}
                    className="w-full border p-2"
                />
            </div>

            <div>
                <label>Category ID</label>
                <input 
                    type="text"
                    value={categoryId}
                    onChange={(event) => setCategoryId(event.target.value)}
                    className="w-full border p-2"
                />
            </div>

            <div>
                <label>Feature Image</label>
                <input 
                    type="file"
                    onChange={(event) => {
                        const selectedImage = event.target.files[0] || null

                        setImage(selectedImage)
                        if(selectedImage) {
                            setRemoveFeaturedImage(false)
                        }
                    }}
                />
            </div>
            {initialData.featuredImagePath && (
                <div>
                    <img 
                        src={initialData.featuredImagePath} 
                        alt="Current featured image"
                        className="w-40 rounded"
                    />

                    <label>
                        <input 
                            type="checkbox"
                            checked={removeFeaturedImage}
                            disabled={Boolean(image)}
                            onChange={(event) => setRemoveFeaturedImage(event.target.checked)} 
                        />
                        Remove current image
                    </label>
                </div>
            )}

            <button
                type="submit"
                disabled={isSubmitting}
                className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
            >
                {isSubmitting ? 'Saving...' : 'Save Blog'}
            </button> 
        </form>
    )
}

export default BlogForm