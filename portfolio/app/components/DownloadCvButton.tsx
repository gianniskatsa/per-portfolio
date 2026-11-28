import { CV_FILENAME, CV_PATH } from "../data/site";

// Outline button that downloads the public CV. Sized to sit next to the solid "Contact Me" button.
export default function DownloadCvButton() {
  return (
    <a
      href={CV_PATH}
      download={CV_FILENAME}
      className="inline-flex items-center gap-2 border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:border-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:border-blue-600 dark:hover:text-white px-6 py-[10px] rounded-full font-medium transition-colors"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
      Download CV
    </a>
  );
}
