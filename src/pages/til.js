import React from "react"
import { Link, graphql } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"
import {
  getPostDescription,
  getPostTitle,
  normalizeTags,
} from "../utils/content"

const TilIndex = ({ data, location }) => {
  const siteTitle = data.site.siteMetadata.title
  const tilPosts = data.allMarkdownRemark.edges

  const avgReadTime =
    Math.round(
      tilPosts.reduce((acc, post) => acc + (post.node.timeToRead || 2), 0) /
        tilPosts.length
    ) || 2

  return (
    <Layout location={location} title={siteTitle}>
      <header className="topic-header">
        <h1>Today I Learned</h1>
        <p>
          {tilPosts.length} short notes · {avgReadTime} min average read
        </p>
      </header>

      <div className="blog-posts-list">
        {tilPosts.map(({ node }) => {
          const tags = normalizeTags(node.frontmatter.tags)
          return (
            <Link
              key={node.fields.slug}
              to={node.fields.slug}
              className="blog-post-row"
            >
              <div className="blog-post-row-header">
                <h2 className="blog-post-row-title">{getPostTitle(node)}</h2>
              </div>
              <span className="blog-post-row-date">
                {node.frontmatter.date}
                <br />
                {node.timeToRead || 2} min read
              </span>
              <p className="blog-post-row-excerpt">
                {getPostDescription(node)}
              </p>
              {tags.length > 0 && (
                <span className="til-tags">
                  {tags
                    .slice(0, 3)
                    .map((tag) => `#${tag}`)
                    .join(" ")}
                  {tags.length > 3 && ` +${tags.length - 3} more`}
                </span>
              )}
            </Link>
          )
        })}
      </div>
      {tilPosts.length === 0 && <p>No TIL posts yet.</p>}
    </Layout>
  )
}

export default TilIndex

export const Head = ({ location }) => (
  <Seo
    title="Today I Learned"
    description="Today I Learned - Short notes on programming, technology, and development insights"
    pathname={location.pathname}
  />
)

export const pageQuery = graphql`
  query {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      filter: { fields: { collection: { eq: "til" } } }
    ) {
      edges {
        node {
          excerpt(pruneLength: 200)
          fields {
            slug
          }
          frontmatter {
            date(formatString: "MMMM DD, YYYY")
            title
            description
            tags
          }
          timeToRead
        }
      }
    }
  }
`
