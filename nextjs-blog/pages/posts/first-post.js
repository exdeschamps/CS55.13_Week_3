import Script from 'next/script';// This lets you add extra scripts to the page if you need them
import Head from 'next/head';// This lets you change things like the page title and meta tags
import Link from 'next/link'; // This lets you make links that work fast without reloading the whole page
import Layout from '../../components/layout';// This brings in the layout wrapper to keep things looking neat
 
export default function FirstPost() { // This is the main function for the "First Post" page
  return (// This tells React what to show on the screen
    // Everything inside here is JSX, which looks like HTML but is actually JavaScript.
    <>
      <Head> {/* This lets you set the browser tab title and other head stuff */}
        <title>First Post</title>{/* This sets the tab title to "First Post" */}
      </Head>
    
      <h1>First Post</h1>{/* This shows a big heading with "First Post" */}
      <h2>
        <Link href="/">← Back to home</Link>
      </h2>{/* This makes a link that takes you back to the homepage */}
    </>
  );
  // When this function runs, it shows everything inside the return on your "First Post" page.
}