import { useState } from "react"
import Parent from "./components/ChildToParent"
import Employee from "./components/Employee"
import TestProps from "./components/TestProps"
import TestRest from "./components/TestRest"
import TestSpread from "./components/TestSpread"
import TestState from "./components/TestState"
import EventsTest from "./components/EventsTest"
import LoginForm from "./components/LoginForm"
import KeyPressHandler from "./components/KeyEventTest"
import PackageList from "./components/Items"



const App = () => {

  return (
    <div>
      {/* <TestProps />
      <TestState />
      <TestSpread />
      <Employee name="Wai Linn Naing" position="internship" salary={3000} />
      <Parent />
      <TestRest /> */}
      <EventsTest />
      <LoginForm />
      <br />
      <KeyPressHandler />
      <PackageList />
    </div>
  )
}



export default App
