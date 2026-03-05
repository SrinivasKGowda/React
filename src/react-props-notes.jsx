import { useState } from "react";

const sections = [
  {
    id: "notes",
    label: "📘 Full Notes",
    content: null,
  },
  {
    id: "interview",
    label: "🎯 Interview Q&A",
    content: null,
  },
];

const notes = [
  {
    title: "What are Props?",
    body: `Props (short for "properties") are read-only inputs passed from a parent component to a child component. They allow data to flow down the component tree (unidirectional data flow). Props make components reusable and dynamic.`,
    code: `// Parent
function App() {
  return <Greeting name="Alice" age={25} />;
}

// Child
function Greeting({ name, age }) {
  return <h1>Hello, {name}! You are {age} years old.</h1>;
}`,
  },
  {
    title: "How Props Work",
    body: `Props are passed like HTML attributes. Inside the child, they are received as an object (usually destructured). Props are immutable — a child cannot modify its own props.`,
    code: `// Non-destructured
function Card(props) {
  return <div>{props.title}</div>;
}

// Destructured (preferred)
function Card({ title, subtitle }) {
  return <div><h2>{title}</h2><p>{subtitle}</p></div>;
}`,
  },
  {
    title: "Default Props",
    body: `You can define default values for props using defaultProps or default parameter values in destructuring. If a prop is not provided, the default value is used.`,
    code: `// Using destructuring defaults
function Button({ label = "Click Me", color = "blue" }) {
  return <button style={{ background: color }}>{label}</button>;
}

// Using defaultProps (class or functional)
Button.defaultProps = {
  label: "Click Me",
  color: "blue",
};`,
  },
  {
    title: "Prop Types (Type Checking)",
    body: `PropTypes is a library to validate props at runtime (development only). It helps catch bugs early by ensuring props are the correct type and are present when required.`,
    code: `import PropTypes from 'prop-types';

function UserCard({ name, age, isAdmin }) {
  return <div>{name} - {age} - {isAdmin ? 'Admin' : 'User'}</div>;
}

UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number,
  isAdmin: PropTypes.bool,
};`,
  },
  {
    title: "Children Prop",
    body: `The special 'children' prop lets you pass JSX content between component opening and closing tags. It enables wrapper/layout components.`,
    code: `function Card({ children, title }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="content">{children}</div>
    </div>
  );
}

// Usage
<Card title="My Card">
  <p>This is content passed as children</p>
  <button>Click</button>
</Card>`,
  },
  {
    title: "Spreading Props",
    body: `You can spread all props onto a component using the spread operator. This is useful for passing all props down without listing each one, but use carefully to avoid passing unintended props.`,
    code: `function Input({ label, ...inputProps }) {
  return (
    <label>
      {label}
      <input {...inputProps} />
    </label>
  );
}

// Usage
<Input label="Email" type="email" placeholder="Enter email" required />`,
  },
  {
    title: "Callback Props (Functions as Props)",
    body: `Functions can be passed as props to allow child components to communicate back to the parent (lifting state up). This is the React pattern for child-to-parent communication.`,
    code: `function Parent() {
  const [count, setCount] = useState(0);
  return <Counter onIncrement={() => setCount(c => c + 1)} count={count} />;
}

function Counter({ onIncrement, count }) {
  return <button onClick={onIncrement}>Count: {count}</button>;
}`,
  },
  {
    title: "Props vs State",
    body: `Props are external and read-only (controlled by parent). State is internal and mutable (controlled by the component itself). A component should never modify its own props — instead, lift state up.`,
    code: `function Parent() {
  const [value, setValue] = useState(""); // STATE: owned by Parent
  return <Child text={value} onChange={setValue} />;
}

function Child({ text, onChange }) {
  // 'text' is PROP — read only
  return <input value={text} onChange={e => onChange(e.target.value)} />;
}`,
  },
  {
    title: "Render Props Pattern",
    body: `Render props is an advanced pattern where a prop is a function that returns JSX. This allows sharing logic between components without HOCs.`,
    code: `function MouseTracker({ render }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div onMouseMove={e => setPos({ x: e.clientX, y: e.clientY })}>
      {render(pos)}
    </div>
  );
}

// Usage
<MouseTracker render={({ x, y }) => <p>Mouse at {x}, {y}</p>} />`,
  },
  {
    title: "Key Prop",
    body: `The 'key' prop is a special prop used in lists to help React identify which items have changed, been added, or removed. Keys must be unique among siblings. Never use array index as key if the list can reorder.`,
    code: `const users = [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }];

function UserList() {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li> // ✅ stable unique key
      ))}
    </ul>
  );
}`,
  },
];

const qa = [
  {
    q: "What are props in React?",
    a: "Props (properties) are read-only data passed from a parent component to a child component. They allow components to be dynamic and reusable. Props flow in one direction — from parent to child — and cannot be modified by the child.",
    level: "Basic",
  },
  {
    q: "What is the difference between props and state?",
    a: "Props are external inputs passed by the parent and are read-only in the child. State is internal data managed by the component itself and can be changed using setState or useState. Props make a component controlled from outside; state makes it self-managing.",
    level: "Basic",
  },
  {
    q: "Can a child component modify its props?",
    a: "No. Props are immutable in React. A child component cannot and should not modify props. If data needs to change, the parent must update its own state (which it passes as props). This enforces unidirectional data flow.",
    level: "Basic",
  },
  {
    q: "What is the children prop?",
    a: "The 'children' prop is a special built-in prop that contains whatever JSX is passed between the opening and closing tags of a component. It enables wrapper and layout patterns like <Card><p>content</p></Card>.",
    level: "Basic",
  },
  {
    q: "What are default props and how do you define them?",
    a: "Default props provide fallback values when a prop is not passed. You can define them using ES6 destructuring defaults: function Btn({ label = 'OK' }) {}, or via the static defaultProps property on the component.",
    level: "Intermediate",
  },
  {
    q: "What is PropTypes and why do we use it?",
    a: "PropTypes is a runtime type-checking library for React props. It warns in the browser console (dev mode only) when incorrect prop types are passed. It improves code reliability and acts as documentation. For production-grade apps, TypeScript is preferred.",
    level: "Intermediate",
  },
  {
    q: "What is prop drilling and how do you solve it?",
    a: "Prop drilling is when props are passed through many intermediate components that don't need them, just to reach a deeply nested child. Solutions include: React Context API, state management libraries (Redux, Zustand), or component composition patterns.",
    level: "Intermediate",
  },
  {
    q: "What is the spread operator used for with props?",
    a: "The spread operator (...props) lets you pass all properties of an object as individual props. Example: <Input {...inputProps} />. It's useful for forwarding props but should be used carefully to avoid passing unintended HTML attributes.",
    level: "Intermediate",
  },
  {
    q: "What is the render props pattern?",
    a: "Render props is a pattern where a component receives a function as a prop and calls it to render JSX. It allows sharing stateful logic between components. Example: <Mouse render={({ x, y }) => <p>{x},{y}</p>} />. Hooks have largely replaced this pattern.",
    level: "Advanced",
  },
  {
    q: "Why must the key prop be unique and stable?",
    a: "React uses keys to identify which items in a list have changed. Unique, stable keys (like database IDs) allow React to efficiently reconcile the DOM. Using array indexes as keys causes bugs when items are reordered/deleted because the index-to-item mapping changes.",
    level: "Intermediate",
  },
  {
    q: "How do you pass a function as a prop (callback props)?",
    a: "Pass a function from parent to child as a prop. The child calls it to send data back up. This is called 'lifting state up'. Example: <Child onSubmit={handleSubmit} />. Inside Child: <button onClick={() => onSubmit(data)}>Submit</button>.",
    level: "Basic",
  },
  {
    q: "What happens if a required prop is missing (with PropTypes)?",
    a: "If a required prop (marked with .isRequired) is not provided and PropTypes is set up, React logs a warning in the browser console in development mode. Nothing breaks at runtime unless the component tries to use the undefined value.",
    level: "Intermediate",
  },
  {
    q: "What is the difference between controlled and uncontrolled components with respect to props?",
    a: "Controlled components have their value driven by props/state from the parent (e.g., <input value={val} onChange={...} />). Uncontrolled components manage their own internal state via the DOM (use ref to access). Controlled is preferred in React for predictability.",
    level: "Advanced",
  },
  {
    q: "Can you pass any data type as a prop?",
    a: "Yes! You can pass strings, numbers, booleans, arrays, objects, functions, JSX, and even other components as props. Strings can be passed with quotes; all other types need curly braces. Example: <Component items={[1,2,3]} onClick={fn} isActive={true} />.",
    level: "Basic",
  },
  {
    q: "How does React handle boolean props?",
    a: "Writing a prop name without a value sets it to true. <Button disabled /> is the same as <Button disabled={true} />. Omitting the prop entirely means it's undefined (falsy). This is useful for HTML-style attribute syntax.",
    level: "Basic",
  },
];

const levelColors = {
  Basic: { bg: "#d1fae5", text: "#065f46", border: "#6ee7b7" },
  Intermediate: { bg: "#dbeafe", text: "#1e3a8a", border: "#93c5fd" },
  Advanced: { bg: "#fce7f3", text: "#831843", border: "#f9a8d4" },
};

export default function ReactPropsApp() {
  const [activeTab, setActiveTab] = useState("notes");
  const [openNote, setOpenNote] = useState(null);
  const [openQ, setOpenQ] = useState(null);
  const [filter, setFilter] = useState("All");

  const levels = ["All", "Basic", "Intermediate", "Advanced"];
  const filteredQA = filter === "All" ? qa : qa.filter((q) => q.level === filter);

  return (
    <div style={{ fontFamily: "'Georgia', serif", minHeight: "100vh", background: "#0f0f1a", color: "#e8e0d5" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        padding: "48px 24px 32px",
        textAlign: "center",
        borderBottom: "1px solid #2a2a4a",
      }}>
        <div style={{ fontSize: 13, letterSpacing: 6, color: "#e2b96f", textTransform: "uppercase", marginBottom: 12 }}>
          Complete Study Guide
        </div>
        <h1 style={{
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontWeight: 900,
          margin: 0,
          background: "linear-gradient(90deg, #e2b96f, #f5deb3, #e2b96f)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "-1px",
        }}>
          React Props
        </h1>
        <p style={{ color: "#8888aa", fontSize: 16, marginTop: 12, letterSpacing: 1 }}>
          Full Notes · Interview Questions · Code Examples
        </p>

        {/* Tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
          {[{ id: "notes", label: "📘 Full Notes" }, { id: "interview", label: "🎯 Interview Q&A" }].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: "10px 28px",
                borderRadius: 50,
                border: activeTab === tab.id ? "2px solid #e2b96f" : "2px solid #2a2a4a",
                background: activeTab === tab.id ? "#e2b96f" : "transparent",
                color: activeTab === tab.id ? "#0f0f1a" : "#8888aa",
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
                letterSpacing: 1,
                transition: "all 0.2s",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 16px" }}>

        {/* NOTES TAB */}
        {activeTab === "notes" && (
          <div>
            <p style={{ color: "#8888aa", marginBottom: 24, fontSize: 14, textAlign: "center" }}>
              {notes.length} topics · Click any card to expand
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {notes.map((note, i) => (
                <div
                  key={i}
                  onClick={() => setOpenNote(openNote === i ? null : i)}
                  style={{
                    background: openNote === i ? "#1a1a2e" : "#12121f",
                    border: `1px solid ${openNote === i ? "#e2b96f" : "#2a2a4a"}`,
                    borderRadius: 12,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    overflow: "hidden",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <span style={{
                        width: 32, height: 32, borderRadius: "50%",
                        background: "#e2b96f22",
                        border: "1px solid #e2b96f55",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 13, color: "#e2b96f", fontWeight: 700, flexShrink: 0,
                      }}>{i + 1}</span>
                      <span style={{ fontWeight: 700, fontSize: 17, color: openNote === i ? "#e2b96f" : "#e8e0d5" }}>
                        {note.title}
                      </span>
                    </div>
                    <span style={{ color: "#e2b96f", fontSize: 20, transform: openNote === i ? "rotate(90deg)" : "none", transition: "0.2s" }}>›</span>
                  </div>
                  {openNote === i && (
                    <div style={{ padding: "0 24px 24px" }}>
                      <p style={{ color: "#b8b0a8", lineHeight: 1.8, fontSize: 15, marginBottom: 20 }}>{note.body}</p>
                      <pre style={{
                        background: "#080812",
                        border: "1px solid #2a2a4a",
                        borderRadius: 8,
                        padding: "16px 20px",
                        overflowX: "auto",
                        fontSize: 13,
                        lineHeight: 1.7,
                        color: "#7dd3fc",
                        margin: 0,
                        whiteSpace: "pre-wrap",
                      }}>
                        <code>{note.code}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INTERVIEW TAB */}
        {activeTab === "interview" && (
          <div>
            {/* Filter */}
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 28, flexWrap: "wrap" }}>
              {levels.map((l) => (
                <button
                  key={l}
                  onClick={() => setFilter(l)}
                  style={{
                    padding: "6px 18px",
                    borderRadius: 50,
                    border: filter === l
                      ? `2px solid ${l === "All" ? "#e2b96f" : levelColors[l]?.border || "#e2b96f"}`
                      : "2px solid #2a2a4a",
                    background: filter === l
                      ? (l === "All" ? "#e2b96f22" : levelColors[l]?.bg + "22" || "#e2b96f22")
                      : "transparent",
                    color: filter === l
                      ? (l === "All" ? "#e2b96f" : levelColors[l]?.border || "#e2b96f")
                      : "#8888aa",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  {l}
                </button>
              ))}
            </div>

            <p style={{ color: "#8888aa", marginBottom: 20, fontSize: 14, textAlign: "center" }}>
              {filteredQA.length} questions · Click to reveal answer
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {filteredQA.map((item, i) => {
                const lc = levelColors[item.level];
                return (
                  <div
                    key={i}
                    onClick={() => setOpenQ(openQ === i ? null : i)}
                    style={{
                      background: openQ === i ? "#1a1a2e" : "#12121f",
                      border: `1px solid ${openQ === i ? lc.border : "#2a2a4a"}`,
                      borderRadius: 12,
                      cursor: "pointer",
                      overflow: "hidden",
                      transition: "all 0.2s",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "18px 24px", gap: 12 }}>
                      <div style={{ display: "flex", alignItems: "flex-start", gap: 14, flex: 1 }}>
                        <span style={{
                          padding: "3px 10px",
                          borderRadius: 20,
                          fontSize: 11,
                          fontWeight: 700,
                          letterSpacing: 0.5,
                          background: lc.bg + "33",
                          color: lc.border,
                          border: `1px solid ${lc.border}55`,
                          flexShrink: 0,
                          marginTop: 2,
                        }}>{item.level}</span>
                        <span style={{ fontWeight: 600, fontSize: 16, color: openQ === i ? "#f5deb3" : "#c8c0b8", lineHeight: 1.5 }}>
                          Q{i + 1}. {item.q}
                        </span>
                      </div>
                      <span style={{ color: lc.border, fontSize: 20, transform: openQ === i ? "rotate(90deg)" : "none", transition: "0.2s", flexShrink: 0 }}>›</span>
                    </div>
                    {openQ === i && (
                      <div style={{ padding: "0 24px 24px 24px" }}>
                        <div style={{
                          background: "#080812",
                          borderLeft: `3px solid ${lc.border}`,
                          borderRadius: "0 8px 8px 0",
                          padding: "16px 20px",
                        }}>
                          <div style={{ fontSize: 12, color: lc.border, fontWeight: 700, letterSpacing: 1, marginBottom: 8, textTransform: "uppercase" }}>
                            ✦ Answer
                          </div>
                          <p style={{ color: "#c8c0b8", lineHeight: 1.8, fontSize: 15, margin: 0 }}>{item.a}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: 48, color: "#2a2a4a", fontSize: 13, borderTop: "1px solid #1a1a2e", paddingTop: 24 }}>
          React Props · Complete Study Reference
        </div>
      </div>
    </div>
  );
}
