import { groq } from "next-sanity";

export const allProjectsQuery = groq`*[_type == "project"] | order(date desc) {
  _id,
  title,
  "slug": slug.current,
  category,
  date,
  short,
  tags,
  "cover": coverImage{asset->{url}},
  // use file if present, otherwise external URL
  "downloadUrl": coalesce(downloadFile.asset->url, externalDownloadUrl)
}`;

export const projectsByCategoryQuery = groq`*[_type == "project" && category == $category] | order(date desc) {
  _id,
  title,
  "slug": slug.current,
  category,
  date,
  short,
  tags,
  "cover": coverImage{asset->{url}},
  "downloadUrl": coalesce(downloadFile.asset->url, externalDownloadUrl)
}`;

export const projectBySlugQuery = (slug) => groq`*[_type == "project" && slug.current == ${JSON.stringify(
  slug
)}][0]{
  _id,
  title,
  category,
  date,
  short,
  tags,
  "cover": coverImage{asset->{url}},
  gallery[]{asset->{url}},
  content,
  links,
  "downloadUrl": coalesce(downloadFile.asset->url, externalDownloadUrl)
}`;
