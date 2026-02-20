// src/layout/MainHead.jsx
import { Helmet } from "react-helmet-async";

const MainHead = ({ title, description, image, frontmatter, robots }) => {
  // Ensure window is only accessed in browser
  const url = typeof window !== "undefined" ? window.location.href : "";

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="generator" content="React App" />

        {title && <title>{title}</title>}
        {description && <meta name="description" content={description} />}
        {robots && <meta name="robots" content={robots} />}
      </Helmet>

    </>
  );
};

export default MainHead;
