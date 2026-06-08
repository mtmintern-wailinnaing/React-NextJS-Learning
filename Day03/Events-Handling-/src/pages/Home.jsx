import { PackingList, People } from "../components/ConditionalRendering";
import ZodForm from "../components/FormZodWithAction";
import { LifeCycleTest } from "../components/LifeCycleTest";
import Navbar from "../components/Navbar";
import { ProductList } from "../components/ProductList";
import { SimpleForm } from "../components/SimpleForm";
import { ToDoList } from "../components/ToDoList";

export default function Home() {
    return (
        <>
            <Navbar />
            <h1 className="text-3xl font-bold p-6">🏠 This is Home Page</h1>
            <h1 className="text-4xl">Hello I am continuous testing conditional rendering.....</h1>
            <PackingList />
            <People /> {/* Condional Rendering Tesing */}
            <ToDoList />
            <ProductList />
            <LifeCycleTest />
            <SimpleForm />
            <ZodForm />
        </>
    );
}
