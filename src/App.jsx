import TodoProject from './components/miniProjectComponents/TodoProject';
import DigiClock from './components/miniProjectComponents/DigitalClock';
import ColorPick from './components/miniProjectComponents/ColorPicker';

function App() {
  return (
    <main className="min-h-screen p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <aside className="md:col-span-1">
          <ColorPick />
        </aside>

        <section className="md:col-span-3 flex flex-col gap-6">
          <DigiClock />
          <TodoProject />
        </section>

      </div>
    </main>
  );
}

export default App;