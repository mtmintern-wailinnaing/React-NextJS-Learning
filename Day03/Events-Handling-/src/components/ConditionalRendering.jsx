function Item({ name, isPacked }) {
    return (
        <li className="item">
            {/* {name} {isPacked && '✅'} */} {/*  logical AND operatiors */}
            {name} {isPacked ? '✅' : '❌ '}
        </li>
    );
}
const ImportanceItem = ({ name, importance }) => {
    return (
        <li style={{ color: importance > 0 ? "red" : "green" }}>
            {name} {importance > 0 && "(Importance :" + importance + ")"}
        </li>
    )
}
const getTitle = (gender, age) => {
    if (gender == "male") {
        return age > 30 ? "U " : "Mg ";
    } else if (gender == "female") {
        return age > 30 ? "Daw " : "Ma ";
    } else {
        return;
    }
}
const Person = ({ name, gender, age }) => {
    return (
        <li>
            {getTitle(gender, age)}{name} - (Age : {age})
        </li>
    )
}
function Drink({ name }) {
    return (
        <section>
            <h1 className="text-2xl text-green-300">{name}</h1>

            {name === "tea" ? (
                <dl>
                    <dt >Part of plant</dt>
                    <dd className="mx-10">leaf </dd>
                    <dt >Caffeine content</dt>
                    <dd className="mx-10">15–70 mg/cup </dd>
                    <dt >Age</dt>
                    <dd className="mx-10">4,000+ years </dd>
                </dl>
            ) : (
                <dl>
                    <dt>Part of plant</dt>
                    <dd className="mx-10"> bean </dd>
                    <dt>Caffeine content</dt>
                    <dd className="mx-10"> 80–185 mg/cup </dd>
                    <dt>Age</dt>
                    <dd className="mx-10"> 1,000+ years </dd>
                </dl>
            )}

        </section>
    );
}

export default function DrinkList() {
    return (
        <div>
            <Drink name="tea" />
            <Drink name="coffee" />
        </div>
    );
}
export const PackingList = () => {
    return (
        <section className="  mx-auto">
            <h2 className="text-lg text-mute-200">Sally Ride's Packing List (Challenge I)</h2>
            <ul className="list-disc mx-10">
                <Item
                    isPacked={true}
                    name="Space suit"
                />
                <Item
                    isPacked={true}
                    name="Helmet with a golden leaf"
                />
                <Item
                    isPacked={false}
                    name="Photo of Tam"
                />
            </ul>
            <hr />
            <h2 className="text-lg text-mute-200">Challenge II</h2>
            <ol className="list-disc mx-10">
                <ImportanceItem name="Apple" importance={6} />
                <ImportanceItem name="Banana" importance={0} />
                <ImportanceItem name="Orange" importance={8} />
            </ol>
            <hr />
            <h2 className="text-lg text-mute-200">Challenge-III</h2>
            <DrinkList />
            <hr />
        </section>
    );
}

export const People = () => {
    return (
        <section>
            <h2>Employees' Name</h2>
            <ol>
                <Person name="Wai Linn Naing" age={31} gender="male" />
                <Person name="Wai Linn Naing" age={28} gender="male" />
                <Person name="Mya" age={31} gender="female" />
                <Person name="Mya" age={28} gender="female" />
            </ol>
        </section>
    )
}
