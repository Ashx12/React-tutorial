export const lessons = [
  {
    id: 1,
    title: "Hello, JSX!",
    category: "Basics",
    description:
      "JSX lets you write HTML-like syntax inside JavaScript. Every React component must return JSX. Let's start by returning a simple heading.",
    instructions:
      "Return an `<h1>` element that says **Hello, React!** from the `App` component.",
    starterCode: `function App() {
  // Return an <h1> that says "Hello, React!"
  return (

  );
}`,
    solution: `function App() {
  return (
    <h1>Hello, React!</h1>
  );
}`,
    validate(code) {
      const tips = [];
      if (!/<h1[\s>]/.test(code)) tips.push("You need an <h1> element.");
      if (!/>Hello, React!<\/h1>/.test(code))
        tips.push('The text inside <h1> must be exactly: Hello, React!');
      if (!/return\s*\(/.test(code) && !/return\s*</.test(code))
        tips.push("Don't forget the return statement.");
      return tips;
    },
  },
  {
    id: 2,
    title: "Your First Component",
    category: "Components",
    description:
      "React apps are built from components — reusable pieces of UI. A component is just a JavaScript function that returns JSX. Component names must start with a capital letter.",
    instructions:
      "Create a `Greeting` component that renders `<p>Welcome to React!</p>`, then use it inside `App`.",
    starterCode: `// Define a Greeting component below
function Greeting() {

}

function App() {
  return (
    <div>
      {/* Use <Greeting /> here */}
    </div>
  );
}`,
    solution: `function Greeting() {
  return <p>Welcome to React!</p>;
}

function App() {
  return (
    <div>
      <Greeting />
    </div>
  );
}`,
    validate(code) {
      const tips = [];
      if (!/function\s+Greeting/.test(code))
        tips.push("Define a function called `Greeting` (capital G).");
      if (!/<p>Welcome to React!<\/p>/.test(code))
        tips.push("Greeting should return <p>Welcome to React!</p>.");
      if (!/<Greeting\s*\/>/.test(code) && !/<Greeting><\/Greeting>/.test(code))
        tips.push("Use <Greeting /> inside the App return.");
      return tips;
    },
  },
  {
    id: 3,
    title: "Props",
    category: "Components",
    description:
      "Props (short for *properties*) let you pass data into a component, making it reusable with different values.",
    instructions:
      "Create a `Welcome` component that accepts a `name` prop and renders `<h2>Hello, {name}!</h2>`. Call it with `name=\"World\"` inside `App`.",
    starterCode: `function Welcome(props) {
  // Return <h2>Hello, {props.name}!</h2>
}

function App() {
  return (
    <div>
      {/* Use <Welcome name="World" /> here */}
    </div>
  );
}`,
    solution: `function Welcome(props) {
  return <h2>Hello, {props.name}!</h2>;
}

function App() {
  return (
    <div>
      <Welcome name="World" />
    </div>
  );
}`,
    validate(code) {
      const tips = [];
      if (!/function\s+Welcome/.test(code))
        tips.push("Define a `Welcome` function component.");
      if (!/<h2>/.test(code)) tips.push("Return an <h2> element.");
      if (!/props\.name|{name}/.test(code))
        tips.push("Use props.name (or destructured name) inside <h2>.");
      if (!/<Welcome\s+name=/.test(code))
        tips.push('Pass name="World" to <Welcome />.');
      return tips;
    },
  },
  {
    id: 4,
    title: "useState",
    category: "Hooks",
    description:
      "`useState` is a React Hook that lets a component remember values between renders. When state changes, React re-renders the component with the new value.",
    instructions:
      "Create a counter. Use `useState(0)` to track `count`. Add a button that increments it. Display the count in a `<p>` tag.",
    starterCode: `import { useState } from 'react';

function Counter() {
  // Create state: const [count, setCount] = useState(0);

  return (
    <div>
      {/* Show count in a <p> and add an increment button */}
    </div>
  );
}

function App() {
  return <Counter />;
}`,
    solution: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

function App() {
  return <Counter />;
}`,
    validate(code) {
      const tips = [];
      if (!/useState/.test(code)) tips.push("Import and use useState.");
      if (!/useState\(0\)/.test(code))
        tips.push("Initialise state with useState(0).");
      if (!/setCount/.test(code) && !/setState/.test(code))
        tips.push("Use a setter function to update the count.");
      if (!/<button/.test(code)) tips.push("Add a <button> element.");
      if (!/onClick/.test(code))
        tips.push("Add an onClick handler to the button.");
      if (!/<p>/.test(code)) tips.push("Display the count inside a <p>.");
      return tips;
    },
  },
  {
    id: 5,
    title: "useEffect",
    category: "Hooks",
    description:
      "`useEffect` runs side-effects after rendering. The optional dependency array controls *when* the effect re-runs — an empty array `[]` means run once on mount.",
    instructions:
      "Use `useEffect` with an empty dependency array to `console.log('Component mounted!')` once when the component first renders. Show a `<p>Check the console!</p>`.",
    starterCode: `import { useEffect } from 'react';

function Logger() {
  // useEffect(() => { ... }, []);

  return (
    <div>
      {/* Show a message */}
    </div>
  );
}

function App() {
  return <Logger />;
}`,
    solution: `import { useEffect } from 'react';

function Logger() {
  useEffect(() => {
    console.log('Component mounted!');
  }, []);

  return (
    <div>
      <p>Check the console!</p>
    </div>
  );
}

function App() {
  return <Logger />;
}`,
    validate(code) {
      const tips = [];
      if (!/useEffect/.test(code)) tips.push("Import and call useEffect.");
      if (!/\[\s*\]/.test(code))
        tips.push(
          "Pass an empty dependency array [] as the second argument to run once on mount."
        );
      if (!/console\.log/.test(code))
        tips.push("Call console.log inside the effect.");
      if (!/'Component mounted!'|"Component mounted!"/.test(code))
        tips.push("Log exactly: 'Component mounted!'");
      return tips;
    },
  },
  {
    id: 6,
    title: "Lists & Keys",
    category: "Basics",
    description:
      "Render lists with `.map()`. Each item needs a unique `key` prop so React can efficiently update the DOM.",
    instructions:
      "Render a `<ul>` with `<li>` elements for each fruit in the `fruits` array. Each `<li>` must have a `key` prop.",
    starterCode: `function FruitList() {
  const fruits = ['Apple', 'Banana', 'Cherry'];

  return (
    <ul>
      {/* Map over fruits and return <li key={fruit}>{fruit}</li> */}
    </ul>
  );
}

function App() {
  return <FruitList />;
}`,
    solution: `function FruitList() {
  const fruits = ['Apple', 'Banana', 'Cherry'];

  return (
    <ul>
      {fruits.map(fruit => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}

function App() {
  return <FruitList />;
}`,
    validate(code) {
      const tips = [];
      if (!/<ul/.test(code)) tips.push("Wrap the list in a <ul> element.");
      if (!/.map\(/.test(code)) tips.push("Use .map() to iterate over fruits.");
      if (!/<li/.test(code)) tips.push("Each item should be an <li> element.");
      if (!/key=/.test(code))
        tips.push("Add a key prop to each <li>. e.g. key={fruit}");
      return tips;
    },
  },
  {
    id: 7,
    title: "Conditional Rendering",
    category: "Basics",
    description:
      "React can conditionally show or hide UI. Use the ternary operator `condition ? a : b` or `&&` short-circuit for simple cases.",
    instructions:
      "Show `<p>Logged in!</p>` when `isLoggedIn` is `true`, and `<p>Please log in.</p>` when it's `false`. Add a button that toggles `isLoggedIn`.",
    starterCode: `import { useState } from 'react';

function AuthStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {/* Conditionally show login status */}
      {/* Add a toggle button */}
    </div>
  );
}

function App() {
  return <AuthStatus />;
}`,
    solution: `import { useState } from 'react';

function AuthStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {isLoggedIn ? <p>Logged in!</p> : <p>Please log in.</p>}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>Toggle</button>
    </div>
  );
}

function App() {
  return <AuthStatus />;
}`,
    validate(code) {
      const tips = [];
      if (!/isLoggedIn/.test(code)) tips.push("Use the isLoggedIn state.");
      if (!/\?/.test(code) && !/&&/.test(code))
        tips.push(
          "Use a ternary (? :) or && operator for conditional rendering."
        );
      if (!/Logged in!/.test(code))
        tips.push("Show <p>Logged in!</p> when isLoggedIn is true.");
      if (!/Please log in/.test(code))
        tips.push("Show <p>Please log in.</p> when isLoggedIn is false.");
      if (!/<button/.test(code)) tips.push("Add a button to toggle the state.");
      return tips;
    },
  },
  {
    id: 8,
    title: "Handling Forms",
    category: "Intermediate",
    description:
      "Controlled inputs keep form values in React state. The `value` prop is bound to state and `onChange` updates it — React is the single source of truth.",
    instructions:
      "Create a controlled text input. Store its value in state. Display `<p>You typed: {value}</p>` below it, updating in real-time.",
    starterCode: `import { useState } from 'react';

function TextInput() {
  const [value, setValue] = useState('');

  return (
    <div>
      {/* Controlled input with value and onChange */}
      {/* Show the typed value in a <p> */}
    </div>
  );
}

function App() {
  return <TextInput />;
}`,
    solution: `import { useState } from 'react';

function TextInput() {
  const [value, setValue] = useState('');

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <p>You typed: {value}</p>
    </div>
  );
}

function App() {
  return <TextInput />;
}`,
    validate(code) {
      const tips = [];
      if (!/<input/.test(code)) tips.push("Add an <input> element.");
      if (!/value=\{/.test(code))
        tips.push("Bind the input's value to state: value={value}");
      if (!/onChange/.test(code))
        tips.push("Add an onChange handler to update state.");
      if (!/e\.target\.value/.test(code))
        tips.push("Use e.target.value to get the new input value.");
      if (!/You typed:/.test(code))
        tips.push("Show 'You typed: {value}' in a <p>.");
      return tips;
    },
  },
];
