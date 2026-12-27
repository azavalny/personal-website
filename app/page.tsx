import Image from "next/image";
import { BlogPosts } from "app/components/posts";
import { Projects } from "app/components/projects";
import { Publications } from "app/components/publications";
import { ZoomableImage } from "app/components/zoomable-image";
import {
  Linkedin,
  Instagram,
  Youtube,
  Github,
  GraduationCap,
} from "lucide-react"; // Import icons

export default function Page() {
  return (
    <section className="max-w-2xl mx-auto p-4 text-center">
      <h1 className="mb-8 text-5xl font-semibold tracking-tighter">
        Alex Zavalny
      </h1>
      <div className="relative w-72 h-72 rounded-full overflow-hidden border-4 border-blue-300 shadow-lg mx-auto">
        <Image
          src="/Alex_V3.jpg"
          alt="Alex Zavalny"
          layout="fill"
          objectFit="cover"
          objectPosition="top"
        />
      </div>
      <p className="mt-4 text-gray-700">
        <span className="text-xl font-bold">{`I'm an AI/ML Engineer and YouTuber.`}</span>
        <br />
        <br />
        <span className="text-lg">
          {`I've worked at the biggest financial institutions in the world like Apollo Global Management, JP Morgan, and Bloomberg as well as published AI research and presented at top institutions and conferences like ACL, Harvard, Yale, and Brown.`}
        </span>
      </p>

      {/* Social Media Links */}
      <div className="mt-6 flex justify-center space-x-6">
        <a
          href="https://www.linkedin.com/in/alex-zavalny-a98241185/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin className="w-12 h-12 text-blue-600 hover:text-blue-800 transition" />
        </a>
        <a
          href="https://www.youtube.com/@ai-with-alex"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Youtube className="w-12 h-12 text-red-600 hover:text-red-800 transition" />
        </a>
        <a
          href="https://github.com/azavalny"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github className="w-12 h-12 text-gray-900 hover:text-gray-700 transition" />
        </a>
        <a
          href="https://scholar.google.com/citations?user=jgnt_1UAAAAJ"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GraduationCap className="w-12 h-12 text-blue-500 hover:text-blue-700 transition" />
        </a>
        <a
          href="https://www.instagram.com/alex_zavalny/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Instagram className="w-12 h-12 text-pink-500 hover:text-pink-700 transition" />
        </a>
      </div>

      <div className="mt-20 text-left">
        <p>Beyond the above, I also enjoy:</p>
        <ul className="mt-4 pl-5 space-y-6">
          <li>
            Outdoor activities like surfing and more recently learning to
            snowboard
            <div className="mt-3 flex gap-3">
              <ZoomableImage
                src="/surfing.jpg"
                alt="Alex surfing"
                className="flex-[4]"
              />
              <ZoomableImage
                src="/snowboarding.jpg"
                alt="Alex snowboarding"
                className="flex-[3]"
              />
            </div>
          </li>
          <li>
            Training Jiu Jitsu at the Renzo Gracie Academy in New York
            <div className="mt-3">
              <ZoomableImage
                src="/jiu-jitsu.jpg"
                alt="Alex training at the Renzo Gracie Academy"
                className="w-48"
              />
            </div>
          </li>
          <li>
            <a
              href="https://www.youtube.com/watch?v=3vM757WBOjk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-800 dark:hover:text-blue-300"
            >
              Public Speaking
            </a>{" "}
            and{" "}
            <a
              href="https://www.youtube.com/watch?v=iHkNFaHR580&list=PLQl6Kzr7qo6Qakt7QIdc6ccOiDOvFjk7K"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-800 dark:hover:text-blue-300"
            >
              studying philosophy and reading classical literature
            </a>
          </li>
        </ul>
      </div>

      <Publications />

      <Projects />

      <div>
        <br />
        {/* <BlogPosts /> */}
      </div>
    </section>
  );
}
