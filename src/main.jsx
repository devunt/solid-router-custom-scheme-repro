import { createRouter, defineRoutes } from "@solidjs/router";
import { render } from "@solidjs/web";

// Counts full page loads in this tab. Client-side navigation keeps it as is.
const loads = Number(sessionStorage.getItem("loads") ?? 0) + 1;
sessionStorage.setItem("loads", String(loads));

const routes = defineRoutes([
  { path: "/", component: () => <h1>Home</h1> },
  { path: "/about", component: () => <h1>About</h1> },
]);

const Router = createRouter({ routes });

render(
  () => (
    <Router>
      {(props) => (
        <>
          <nav>
            <a href="/">Home</a> | <a href="/about">About</a>
          </nav>
          <p>
            {location.protocol}// · full page loads: <strong id="loads">{loads}</strong>
          </p>
          {props.children}
        </>
      )}
    </Router>
  ),
  document.getElementById("root"),
);
