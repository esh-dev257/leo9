import React from "react";
export default function SectionCards({ title, items }) {
  return (
    <div>
      {" "}
      <div className="mb-6 flex items-center gap-3">
        {" "}
        <h2 className="text-xl font-semibold">{title}</h2>{" "}
        <span className="h-[1px] flex-1 bg-neutral-200 dark:bg-neutral-800" />{" "}
      </div>{" "}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {" "}
        {items.map((item) => (
          <a
            key={item.title}
            href={item.href}
            className={`${item.bg} group rounded-2xl p-6 transition hover:shadow-[0_2px_10px_rgba(0,0,0,0.06)]`}
          >
            {" "}
            <div className="mb-10 text-4xl font-extrabold sm:text-5xl">
              {item.title}
            </div>{" "}
            <div className="flex items-end justify-between">
              {" "}
              <p className="max-w-[70%] text-sm text-neutral-700 dark:text-neutral-300">
                {item.body}
              </p>{" "}
              <div className="ml-2 rounded-full border border-black/20 p-3 transition group-hover:translate-x-1 dark:border-white/20">
                {" "}
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>{" "}
              </div>{" "}
            </div>{" "}
          </a>
        ))}{" "}
      </div>{" "}
    </div>
  );
}
