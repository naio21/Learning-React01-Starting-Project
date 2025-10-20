import Header from "./components/Header/Header.jsx";
import AppCoreConcepts from "./components/App.CoreConcepts.jsx";
import AppExamples from "./components/App.Examples.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <AppCoreConcepts />
        <AppExamples />
      </main>
    </>
  );
}