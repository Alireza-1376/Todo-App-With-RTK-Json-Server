import Form from "./components/Form";
import Title from "./components/Title";
import TodoList from "./components/TodoList";
import "./index.css" ;

const App = () => {
  return (
    <div className="flex flex-col items-center p-4">
      <Title/>
      <Form/>
      <TodoList/>
    </div>
  );
}

export default App;
