interface ItemProps {
    name: string;
    isPacked: boolean;
}
function Item({ name, isPacked }: ItemProps) {
    return <li>
        {
            isPacked ? (
                <del> {name + ' ✅'}</del>
            ) :
                (
                    name
                )
        }
    </li>
    return <li> {name}  {isPacked ? "is Packed" : "is not Packed"} </li>;
    if (isPacked) {

        return null;
        // return <li>{name} is <span style={{ color: 'green' }}>Packed</span> </li>
    }
    return <li>{name} is <span style={{ color: "red" }}>not Packed</span></li>
}

export default function PackageList() {
    return (
        <>
            <h1>Hello This Is Testing Conditiondal Rendering</h1>
            <ul>
                <Item name="Banana" isPacked={true} />
                <Item name="Apple" isPacked={false} />
                <Item name="Orange" isPacked={true} />
            </ul>
        </>
    )
}