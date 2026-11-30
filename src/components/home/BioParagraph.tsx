import { typography } from '@/src/styles/theme'
export default function BioParagraph() {
    return (
        <>
        {/* <p className="block md:hidden py-4 italic !text-gray-500">
            Psst... it looks better on a bigger screen!  
        </p> */}
        <p className="mb-4">
            I&apos;m a penetration tester at Cybertronium, responsible for conducting security assessments and penetration testing on web, mobile, network, and LLM-based applications.
        </p>
        <p className="mb-4">    
            Back during COVID-19, I started using Linux Mint as my main OS just to see what the fuss is about. 
            For days, I juggled around in terminal, tweaking all sorts of stuff
            just to get my speakers working, which led to my very first <a href="https://techy-dudes.blogspot.com/2020/05/in-this-tutorial-im-going-to-show-you.html" target="_blank" rel="noopener noreferrer" className={typography.link}>blog post</a>. 
            And I&apos;ve been hooked ever since.
        </p>
        <p className="mb-4">
            I love hacking (ethically), coding, and reading. I share my notes, writeups, and thoughts on my blog.
        </p>
        </>
    );
} 