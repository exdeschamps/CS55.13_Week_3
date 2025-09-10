import Head from 'next/head';// This brings in a special Next.js tool that lets you change things like the page title
import Layout, { siteTitle } from '../components/layout';// This grabs a layout wrapper and a title for the site from another file
import utilStyles from '../styles/utils.module.css';// This pulls in some CSS styles to make things look nice
 
export default function Home() { // This is the main function for the homepage. Next.js looks for this!
  return ( // This tells React what to show on the screen
    // Everything inside here is JSX, which looks like HTML but is actually JavaScript!
    <Layout home> {/* This wraps the page in a layout so it looks consistent */}
      <Head> {/* This lets you set the browser tab title and other head stuff */}
        <title>{siteTitle}</title> {/* This sets the tab title using your siteTitle variable */}
      </Head>
      <section className={utilStyles.headingMd}> {/* This makes a section and gives it some nice styles */}
        <p>I’m a full-stack web development student currently learning the ins and outs of coding. <br/>
        The journey isn’t always easy—sometimes it’s rewarding, sometimes it’s discouraging, and sometimes
        <br/> it just gives you a headache—but each challenge is part of the process. I’m taking it all in stride,
        <br/> building skills step by step, and growing along the way.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
   // When this function runs, it shows everything inside the Layout on the homepage
}