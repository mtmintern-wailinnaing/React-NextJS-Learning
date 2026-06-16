 
import ShowPost from "./ShowPost";

export default async function PostPage({params}) {
    const {id} = await params;

    return <ShowPost id={id} />
}