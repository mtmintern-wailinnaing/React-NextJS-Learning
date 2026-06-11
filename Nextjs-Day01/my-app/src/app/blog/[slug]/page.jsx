export default async function BlogDetail({params}){
    const {slug} = await params;
    return (
        <>
        <h3>{slug}</h3>
        <h5>I am Blog Detail Page....</h5>
        </>
    );
}