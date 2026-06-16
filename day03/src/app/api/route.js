export async function GET(request) {
    return new Response('Hello NextJS API!',{
        status: 200,
        headers: {
            'Access-Control-Allow-Origin':'*',
            'Access-Control-Allow-Methods':'GET,POST,PUT,DELETE,OPTIONS',
            'Access-Control-Allow-Headers':'Content-Type, Authorization'
        },
    })
    
}