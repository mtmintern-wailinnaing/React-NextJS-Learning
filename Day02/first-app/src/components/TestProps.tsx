const Welcome = ({text}: {text: {greeting: string}}) => {
  return <h1 style={{color:"red",fontSize:"48px"}}>{text.greeting}</h1>
}

const TestProps=()=>{
    return (
        <Welcome text={{greeting:"Hello I am From TestProps"}} />
    );
}
export default TestProps;