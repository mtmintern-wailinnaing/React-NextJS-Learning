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
            <h1>{name}</h1>

            {name === "tea" ? (
                <dl>
                    <dt>Part of plant</dt>
                    <dd>leaf </dd>
                    <dt>Caffeine content</dt>
                    <dd>15–70 mg/cup </dd>
                    <dt>Age</dt>
                    <dd>4,000+ years </dd>
                </dl>
            ) : (
                <dl>
                    <dt>Part of plant</dt>
                    <dd> bean </dd>
                    <dt>Caffeine content</dt>
                    <dd> 80–185 mg/cup </dd>
                    <dt>Age</dt>
                    <dd> 1,000+ years </dd>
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
        <section>
            <h2>Sally Ride's Packing List (Challenge II)</h2>
            <ul>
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
            <h2>Challenge II</h2>
            <ol>
                <ImportanceItem name="Apple" importance={6} />
                <ImportanceItem name="Banana" importance={0} />
                <ImportanceItem name="Orange" importance={8} />
            </ol>
            <h2>Challenge-III</h2>
            <ol>
                <DrinkList />
            </ol>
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
