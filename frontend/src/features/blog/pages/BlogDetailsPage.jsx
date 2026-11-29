import { useParams } from "react-router";

function BlogDetailsPage() {
    const { slug } = useParams();

    console.log(useParams)

    return (
        <h1>Blog slug: {slug}</h1>
    )
}

export default BlogDetailsPage