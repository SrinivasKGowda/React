import { useState } from "react";

const roadmapData = [
  {
    phase: "01",
    title: "Foundations",
    color: "#FF6B35",
    topics: [
      "HTML, CSS, JavaScript (ES6+)",
      "DOM Manipulation",
      "Async JS: Promises, async/await",
      "npm / package managers",
      "Git & GitHub basics",
    ],
  },
  {
    phase: "02",
    title: "React Core",
    color: "#F7C59F",
    topics: [
      "JSX syntax",
      "Functional Components",
      "Props & State",
      "useState & useEffect hooks",
      "Event handling",
      "Conditional rendering",
      "Lists & Keys",
    ],
  },
  {
    phase: "03",
    title: "Intermediate React",
    color: "#61DAFB",
    topics: [
      "useRef, useCallback, useMemo",
      "useContext & Context API",
      "useReducer",
      "Custom Hooks",
      "Component lifecycle",
      "Error Boundaries",
      "Portals & Fragments",
    ],
  },
  {
    phase: "04",
    title: "State Management",
    color: "#A78BFA",
    topics: [
      "Redux Toolkit",
      "Zustand",
      "Jotai / Recoil",
      "React Query / TanStack Query",
      "SWR for data fetching",
    ],
  },
  {
    phase: "05",
    title: "Routing & Navigation",
    color: "#34D399",
    topics: [
      "React Router v6",
      "Dynamic routes",
      "Nested routes",
      "Protected routes",
      "Navigation hooks",
    ],
  },
  {
    phase: "06",
    title: "Styling",
    color: "#FB923C",
    topics: [
      "CSS Modules",
      "Styled Components",
      "Tailwind CSS",
      "Emotion",
      "CSS-in-JS patterns",
    ],
  },
  {
    phase: "07",
    title: "Forms & Validation",
    color: "#F472B6",
    topics: [
      "Controlled vs Uncontrolled inputs",
      "React Hook Form",
      "Formik",
      "Zod / Yup validation",
    ],
  },
  {
    phase: "08",
    title: "Performance",
    color: "#FDE68A",
    topics: [
      "React.memo",
      "Code splitting & lazy loading",
      "Virtualization (react-window)",
      "Profiler & DevTools",
      "Bundle optimization",
    ],
  },
  {
    phase: "09",
    title: "Testing",
    color: "#6EE7B7",
    topics: [
      "Jest",
      "React Testing Library",
      "Vitest",
      "Cypress (E2E)",
      "Mocking & test patterns",
    ],
  },
  {
    phase: "10",
    title: "Advanced & Ecosystem",
    color: "#C4B5FD",
    topics: [
      "Next.js (SSR, SSG, App Router)",
      "TypeScript with React",
      "Accessibility (a11y)",
      "Internationalization (i18n)",
      "Micro-frontends",
      "Storybook",
    ],
  },
];

const interviewData = [
  {
    category: "Core Concepts",
    color: "#FF6B35",
    questions: [
      {
        q: "What is the Virtual DOM and how does it work?",
        a: "The Virtual DOM is a lightweight JavaScript representation of the actual DOM. React creates a virtual tree, compares it with the previous version (diffing), and only updates the real DOM with the minimal changes needed — a process called reconciliation.",
      },
      {
        q: "What is JSX?",
        a: "JSX is a syntax extension for JavaScript that looks like HTML. It's transpiled to React.createElement() calls by Babel. It allows writing UI structure alongside logic in a readable way.",
      },
      {
        q: "Difference between class and functional components?",
        a: "Class components use lifecycle methods and this.state. Functional components are simpler functions that use hooks (useState, useEffect) to manage state and side effects. Functional components are now preferred.",
      },
      {
        q: "What are props and state?",
        a: "Props are read-only data passed from parent to child. State is mutable data managed within a component. When state or props change, React re-renders the component.",
      },
      {
        q: "What is reconciliation?",
        a: "Reconciliation is React's process of comparing the new virtual DOM tree with the previous one and determining the minimum set of changes to apply to the real DOM using a diffing algorithm.",
      },
    ],
  },
  {
    category: "Hooks",
    color: "#61DAFB",
    questions: [
      {
        q: "What are React Hooks and why were they introduced?",
        a: "Hooks (introduced in React 16.8) let you use state and other React features in functional components, eliminating the need for class components and enabling better code reuse through custom hooks.",
      },
      {
        q: "Explain useEffect and its dependency array.",
        a: "useEffect runs side effects after render. The dependency array controls when it re-runs: empty [] = only on mount, [dep] = when dep changes, no array = after every render. Return a cleanup function to avoid memory leaks.",
      },
      {
        q: "Difference between useCallback and useMemo?",
        a: "useMemo memoizes a computed value. useCallback memoizes a function reference. Both prevent unnecessary recalculations/re-renders when dependencies haven't changed.",
      },
      {
        q: "What is useRef used for?",
        a: "useRef returns a mutable ref object that persists across renders without causing re-renders. Used for: DOM access, storing previous values, holding mutable instance variables.",
      },
      {
        q: "What are custom hooks?",
        a: "Custom hooks are JavaScript functions starting with 'use' that can call other hooks. They let you extract and reuse stateful logic across multiple components (e.g., useFetch, useLocalStorage).",
      },
      {
        q: "Rules of Hooks?",
        a: "1) Only call hooks at the top level — not inside loops, conditions, or nested functions. 2) Only call hooks from React functions or custom hooks. These rules ensure hook call order is consistent.",
      },
    ],
  },
  {
    category: "Performance",
    color: "#34D399",
    questions: [
      {
        q: "How does React.memo work?",
        a: "React.memo is a HOC that memoizes a component and skips re-rendering if its props haven't changed (shallow comparison). Use it for pure functional components that render often with the same props.",
      },
      {
        q: "What is code splitting?",
        a: "Code splitting breaks your bundle into smaller chunks loaded on demand using React.lazy() and Suspense. This reduces initial load time by only loading code when it's needed.",
      },
      {
        q: "How would you optimize a slow React app?",
        a: "Use React DevTools Profiler, apply React.memo/useCallback/useMemo judiciously, implement lazy loading, virtualize long lists, avoid anonymous functions in JSX, and move expensive computations out of render.",
      },
      {
        q: "What is prop drilling and how do you avoid it?",
        a: "Prop drilling is passing props through many intermediate components that don't need them. Solutions: Context API, state management libraries (Redux, Zustand), or component composition patterns.",
      },
    ],
  },
  {
    category: "State Management",
    color: "#A78BFA",
    questions: [
      {
        q: "When would you use useReducer over useState?",
        a: "useReducer is preferable when state logic is complex (multiple sub-values, next state depends on previous), when state transitions follow specific patterns, or when you need more predictable state updates.",
      },
      {
        q: "What is the Context API and its limitations?",
        a: "Context provides a way to share values globally without prop drilling. Limitation: every consumer re-renders when context value changes, even if they only use part of it — making it unsuitable for high-frequency updates.",
      },
      {
        q: "Redux vs Zustand — when to choose which?",
        a: "Redux (with Toolkit) suits large apps needing strict patterns, DevTools, and middleware. Zustand is simpler, requires less boilerplate, and is great for small-to-medium apps. Choose based on team size and complexity.",
      },
    ],
  },
  {
    category: "Advanced Topics",
    color: "#F472B6",
    questions: [
      {
        q: "What are Higher-Order Components (HOCs)?",
        a: "A HOC is a function that takes a component and returns an enhanced component. They're used for cross-cutting concerns like authentication, logging, or data fetching. Hooks have largely replaced HOCs.",
      },
      {
        q: "What is the difference between controlled and uncontrolled components?",
        a: "Controlled: form data is handled by React state (onChange updates state). Uncontrolled: form data is handled by the DOM directly, accessed via useRef. Controlled components are more predictable.",
      },
      {
        q: "What are Error Boundaries?",
        a: "Error Boundaries are class components that catch JavaScript errors in their child tree, log them, and display fallback UI. They're defined using componentDidCatch and getDerivedStateFromError.",
      },
      {
        q: "What is React Fiber?",
        a: "Fiber is React's reimplemented reconciliation engine (React 16+). It enables incremental rendering — breaking work into chunks and prioritizing updates — enabling features like Concurrent Mode and Suspense.",
      },
      {
        q: "Explain React Concurrent Mode.",
        a: "Concurrent Mode lets React work on multiple state updates simultaneously and interrupt rendering to handle higher-priority updates. Enables features like Suspense for data fetching and transitions (useTransition).",
      },
      {
        q: "What is Server-Side Rendering (SSR) vs Static Site Generation (SSG)?",
        a: "SSR renders HTML on the server per request (better for dynamic data). SSG pre-renders HTML at build time (better for performance and SEO on static content). Next.js supports both.",
      },
    ],
  },
  {
    category: "Practical / Coding",
    color: "#FDE68A",
    questions: [
      {
        q: "How do you handle API calls in React?",
        a: "Use useEffect with fetch/axios for simple cases. For complex data fetching, use TanStack Query or SWR which handle caching, loading states, and refetching automatically.",
      },
      {
        q: "How would you implement debouncing in React?",
        a: "Store a timeout in useRef or create a custom useDebounce hook that delays calling a function until after a specified wait period. This prevents excessive API calls on input changes.",
      },
      {
        q: "Explain the component lifecycle using hooks.",
        a: "Mount: useEffect(fn, []) — runs once. Update: useEffect(fn, [dep]) — runs when dep changes. Unmount: return cleanup function from useEffect. componentDidUpdate equivalent: useEffect with deps.",
      },
    ],
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("roadmap");
  const [openPhase, setOpenPhase] = useState(null);
  const [openQuestion, setOpenQuestion] = useState(null);
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e8e8f0",
      fontFamily: "'Courier New', 'Lucida Console', monospace",
      paddingBottom: "60px",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f0f1a 0%, #1a0f2e 50%, #0f1a1a 100%)",
        borderBottom: "1px solid #333",
        padding: "40px 24px 0",
        textAlign: "center",
      }}>
        <div style={{
          display: "inline-block",
          background: "#61DAFB22",
          border: "1px solid #61DAFB44",
          borderRadius: "4px",
          padding: "4px 12px",
          fontSize: "11px",
          letterSpacing: "3px",
          color: "#61DAFB",
          marginBottom: "16px",
          textTransform: "uppercase",
        }}>⚛ React Developer</div>
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 52px)",
          fontWeight: "900",
          margin: "0 0 8px",
          letterSpacing: "-1px",
          background: "linear-gradient(135deg, #61DAFB 0%, #a78bfa 50%, #f472b6 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>ROADMAP & INTERVIEWS</h1>
        <p style={{ color: "#666", fontSize: "13px", margin: "0 0 32px", letterSpacing: "2px" }}>
          COMPLETE GUIDE · 2024–2025
        </p>

        {/* Tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: "0" }}>
          {["roadmap", "interview"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "12px 32px",
                background: activeTab === tab ? "#61DAFB" : "transparent",
                color: activeTab === tab ? "#0a0a0f" : "#666",
                border: "1px solid " + (activeTab === tab ? "#61DAFB" : "#333"),
                cursor: "pointer",
                fontSize: "12px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                fontFamily: "inherit",
                fontWeight: activeTab === tab ? "900" : "400",
                transition: "all 0.2s",
                marginLeft: tab === "interview" ? "-1px" : "0",
              }}
            >
              {tab === "roadmap" ? "📍 Roadmap" : "💬 Interview Q&A"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 20px" }}>

        {/* ROADMAP TAB */}
        {activeTab === "roadmap" && (
          <div>
            <p style={{ color: "#555", fontSize: "12px", textAlign: "center", marginBottom: "32px", letterSpacing: "1px" }}>
              Click any phase to expand topics
            </p>
            {roadmapData.map((phase, i) => (
              <div
                key={i}
                style={{ marginBottom: "8px" }}
              >
                <button
                  onClick={() => setOpenPhase(openPhase === i ? null : i)}
                  style={{
                    width: "100%",
                    background: openPhase === i ? "#111" : "#0d0d17",
                    border: `1px solid ${openPhase === i ? phase.color : "#222"}`,
                    borderRadius: "4px",
                    padding: "18px 24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.2s",
                    fontFamily: "inherit",
                  }}
                >
                  <span style={{
                    fontSize: "11px",
                    color: phase.color,
                    letterSpacing: "2px",
                    fontWeight: "900",
                    minWidth: "28px",
                  }}>{phase.phase}</span>
                  <div style={{
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    background: phase.color,
                    flexShrink: 0,
                  }} />
                  <span style={{
                    fontSize: "16px",
                    fontWeight: "700",
                    color: openPhase === i ? phase.color : "#ccc",
                    flex: 1,
                  }}>{phase.title}</span>
                  <span style={{
                    color: "#444",
                    fontSize: "14px",
                    transform: openPhase === i ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s",
                  }}>▼</span>
                </button>

                {openPhase === i && (
                  <div style={{
                    background: "#0d0d17",
                    border: `1px solid ${phase.color}33`,
                    borderTop: "none",
                    borderRadius: "0 0 4px 4px",
                    padding: "20px 24px",
                  }}>
                    {phase.topics.map((topic, j) => (
                      <div key={j} style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "8px 0",
                        borderBottom: j < phase.topics.length - 1 ? "1px solid #1a1a2e" : "none",
                      }}>
                        <span style={{ color: phase.color, fontSize: "10px" }}>▶</span>
                        <span style={{ color: "#bbb", fontSize: "14px" }}>{topic}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Visual summary bar */}
            <div style={{
              marginTop: "40px",
              padding: "24px",
              background: "#0d0d17",
              border: "1px solid #222",
              borderRadius: "4px",
            }}>
              <p style={{ color: "#444", fontSize: "11px", letterSpacing: "2px", marginBottom: "16px" }}>LEARNING PATH OVERVIEW</p>
              <div style={{ display: "flex", height: "8px", borderRadius: "4px", overflow: "hidden" }}>
                {roadmapData.map((p, i) => (
                  <div key={i} style={{ flex: 1, background: p.color }} title={p.title} />
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
                <span style={{ fontSize: "10px", color: "#555" }}>Foundations</span>
                <span style={{ fontSize: "10px", color: "#555" }}>Advanced</span>
              </div>
            </div>
          </div>
        )}

        {/* INTERVIEW TAB */}
        {activeTab === "interview" && (
          <div>
            {/* Category Pills */}
            <div style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginBottom: "32px",
              justifyContent: "center",
            }}>
              {interviewData.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => { setActiveCategory(i); setOpenQuestion(null); }}
                  style={{
                    padding: "8px 16px",
                    background: activeCategory === i ? cat.color : "transparent",
                    color: activeCategory === i ? "#0a0a0f" : "#666",
                    border: `1px solid ${activeCategory === i ? cat.color : "#333"}`,
                    borderRadius: "2px",
                    cursor: "pointer",
                    fontSize: "11px",
                    letterSpacing: "1px",
                    fontFamily: "inherit",
                    fontWeight: "700",
                    transition: "all 0.2s",
                  }}
                >
                  {cat.category.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Questions */}
            <div>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "20px",
              }}>
                <div style={{
                  width: "6px",
                  height: "24px",
                  background: interviewData[activeCategory].color,
                  borderRadius: "2px",
                }} />
                <h2 style={{
                  margin: 0,
                  fontSize: "18px",
                  color: interviewData[activeCategory].color,
                  letterSpacing: "1px",
                }}>{interviewData[activeCategory].category}</h2>
                <span style={{
                  fontSize: "11px",
                  color: "#444",
                  marginLeft: "auto",
                }}>{interviewData[activeCategory].questions.length} QUESTIONS</span>
              </div>

              {interviewData[activeCategory].questions.map((item, j) => (
                <div key={j} style={{ marginBottom: "8px" }}>
                  <button
                    onClick={() => setOpenQuestion(openQuestion === j ? null : j)}
                    style={{
                      width: "100%",
                      background: openQuestion === j ? "#111" : "#0d0d17",
                      border: `1px solid ${openQuestion === j ? interviewData[activeCategory].color + "88" : "#1e1e30"}`,
                      borderRadius: "4px",
                      padding: "16px 20px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "16px",
                      cursor: "pointer",
                      textAlign: "left",
                      fontFamily: "inherit",
                      transition: "all 0.15s",
                    }}
                  >
                    <span style={{
                      color: interviewData[activeCategory].color,
                      fontSize: "11px",
                      fontWeight: "900",
                      minWidth: "24px",
                      marginTop: "2px",
                    }}>Q{j + 1}</span>
                    <span style={{
                      flex: 1,
                      fontSize: "14px",
                      color: openQuestion === j ? "#fff" : "#aaa",
                      lineHeight: "1.5",
                    }}>{item.q}</span>
                    <span style={{
                      color: "#333",
                      fontSize: "12px",
                      transform: openQuestion === j ? "rotate(180deg)" : "none",
                      transition: "transform 0.2s",
                      marginTop: "2px",
                    }}>▼</span>
                  </button>

                  {openQuestion === j && (
                    <div style={{
                      background: "#080810",
                      border: `1px solid ${interviewData[activeCategory].color}33`,
                      borderTop: "none",
                      borderRadius: "0 0 4px 4px",
                      padding: "20px 20px 20px 60px",
                    }}>
                      <div style={{
                        fontSize: "10px",
                        color: interviewData[activeCategory].color,
                        letterSpacing: "2px",
                        marginBottom: "10px",
                      }}>ANSWER</div>
                      <p style={{
                        margin: 0,
                        fontSize: "14px",
                        color: "#9999bb",
                        lineHeight: "1.8",
                      }}>{item.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div style={{
              marginTop: "40px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: "12px",
            }}>
              {interviewData.map((cat, i) => (
                <div key={i} style={{
                  background: "#0d0d17",
                  border: `1px solid ${cat.color}33`,
                  borderRadius: "4px",
                  padding: "16px",
                  textAlign: "center",
                }}>
                  <div style={{ fontSize: "22px", fontWeight: "900", color: cat.color }}>
                    {cat.questions.length}
                  </div>
                  <div style={{ fontSize: "10px", color: "#555", marginTop: "4px", letterSpacing: "1px" }}>
                    {cat.category.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
