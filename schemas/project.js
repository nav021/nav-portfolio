// schemas/project.js
export default {
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Graphic Design", value: "GRAPHIC" },
          { title: "Web Development", value: "WEB" },
          { title: "Game Development", value: "GAME" },
          { title: "3D Projects", value: "THREED" },        // 👈 NEW
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "date",
      title: "Year / Date",
      type: "date",
      options: { dateFormat: "YYYY-MM-DD" },
    },
    {
      name: "short",
      title: "Short Description",
      type: "text",
      rows: 3,
    },
    {
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "gallery",
      title: "Gallery",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    },

    // Video
    {
      name: "videoFile",
      title: "Video File (optional)",
      type: "file",
      options: {
        storeOriginalFilename: true,
        accept: "video/*",
      },
      description:
        "Upload an .mp4 or other video of the project/game (optional).",
    },
    {
      name: "videoUrl",
      title: "Video URL (optional)",
      type: "url",
      description:
        "Optional: link to a hosted video (YouTube embed URL, Vimeo, or direct .mp4 link).",
    },

    // Long body
    {
      name: "content",
      title: "Long Description / Body",
      type: "array",
      of: [{ type: "block" }],
    },

    // General links
    {
      name: "links",
      title: "Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Label", type: "string" },
            { name: "url", title: "URL", type: "url" },
          ],
        },
      ],
    },

    // Downloadable build
    {
      name: "downloadFile",
      title: "Downloadable Build (ZIP, EXE, etc.)",
      type: "file",
      options: {
        storeOriginalFilename: true,
      },
      description:
        "Upload a build of your game (usually a .zip). This will be available as a download button.",
    },
    {
      name: "externalDownloadUrl",
      title: "External Download URL (optional)",
      type: "url",
      description:
        "If your game is hosted elsewhere (itch.io, Steam, Google Drive, etc.), paste the URL here.",
    },
  ],
};
