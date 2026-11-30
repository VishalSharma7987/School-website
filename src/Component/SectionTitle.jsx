import React from "react";

/* Consistent section header used by every section:
   small uppercase eyebrow → serif title → optional subtitle */
const SectionTitle = ({ eyebrow, title, sub, align = "center" }) => {
  const alignCls =
    align === "left" ? "text-left items-start" : "text-center items-center mx-auto";

  return (
    <div className={`max-w-2xl flex flex-col ${alignCls} mb-12 px-2`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-[font1] text-3xl md:text-[2.6rem] leading-tight font-semibold text-ink mt-3">
        {title}
      </h2>
      <div className="h-1 w-14 rounded-full bg-marigold mt-5" />
      {sub && (
        <p className="font-[font2] text-muted text-lg leading-relaxed mt-5">{sub}</p>
      )}
    </div>
  );
};

export default SectionTitle;
