// lib/sanity.queries.js
import { groq } from "next-sanity";

export const allProjectsQuery = groq`*[_type == "project"] | order(date desc) {
  _id,
  title,
  "slug": slug.current,
  category,
  date,
  short,
  tags,
  // cover image with lqip + dimensions
  "cover": coverImage{
    asset->{
      url,
      metadata {
        lqip,
        dimensions
      }
    }
  },
  "downloadUrl": coalesce(downloadFile.asset->url, externalDownloadUrl),
  "hasVideo": defined(videoFile.asset) || defined(videoUrl)
}`;

export const projectsByCategoryQuery = groq`*[
  _type == "project" && category == $category
] | order(date desc) {
  _id,
  title,
  "slug": slug.current,
  category,
  date,
  short,
  tags,
  "cover": coverImage{
    asset->{
      url,
      metadata {
        lqip,
        dimensions
      }
    }
  },
  "downloadUrl": coalesce(downloadFile.asset->url, externalDownloadUrl),
  "hasVideo": defined(videoFile.asset) || defined(videoUrl)
}`;

// NOTE: still a function that returns a GROQ query string
export const projectBySlugQuery = (slug) => groq`*[
  _type == "project" && slug.current == ${JSON.stringify(slug)}
][0]{
  _id,
  title,
  category,
  date,
  short,
  tags,
  "cover": coverImage{
    asset->{
      url,
      metadata {
        lqip,
        dimensions
      }
    }
  },
  // gallery with lqip for blur
  gallery[]{
    asset->{
      url,
      metadata { lqip, dimensions }
    }
  },
  content,
  links,
  "downloadUrl": coalesce(downloadFile.asset->url, externalDownloadUrl),
  "videoFileUrl": videoFile.asset->url,
  videoUrl
}`;
