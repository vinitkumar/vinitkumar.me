import React, { useState, useEffect } from "react"
import { Link, graphql } from "gatsby"

import HomeLayout from "../components/homelayout"
import Seo from "../components/seo"
import ArticleRadio from "../components/ArticleRadio"
import Search from "../components/Search"
import Pagination from "../components/Pagination"
import { getPostTitle, getTopicSlug, normalizeTags } from "../utils/content"
import {
  getLanguageAlternates,
  getLocale,
  getLocalizedPath,
} from "../utils/i18n"

const POSTS_PER_PAGE = 5

const homeCopy = {
  en: {
    allPosts: "All posts",
    allTil: "All TIL",
    eyebrow: "Principal Engineer · Django CMS Fellow",
    featured: "Featured",
    featuredWriting: "Featured writing",
    headline: "I like code that lasts.",
    intro: (
      <>
        I released <Link to="/13-years-of-json2xml/">json2xml</Link> in 2013 and
        I still maintain it. I write about making{" "}
        <Link to="/quadratic-loops-django-cms/">django CMS faster</Link>,
        building my own tools, and{" "}
        <Link to="/ai-workflow/">working with AI</Link>.
      </>
    ),
    about: "More about me",
    noFeatured: "No featured posts found.",
    originalLanguage: null,
    summary: (start, end, total) => `Showing ${start}–${end} of ${total} posts`,
    til: "Today I learned",
    topics: "Topics",
    translationNote: null,
    viewAll: "View all",
  },
  ja: {
    allPosts: "すべての記事",
    allTil: "TILをすべて見る",
    eyebrow: "プリンシパルエンジニア · Django CMS フェロー",
    featured: "注目",
    featuredWriting: "注目の記事",
    headline: "長く使えるコードが好きです。",
    intro: (
      <>
        2013年に公開した<Link to="/13-years-of-json2xml/">json2xml</Link>
        を、今もメンテナンスしています。
        <Link to="/quadratic-loops-django-cms/">django CMSの高速化</Link>
        や、自分で使うツールの開発、
        <Link to="/ai-workflow/">AIとの仕事の進め方</Link>について書いています。
      </>
    ),
    about: "プロフィール",
    noFeatured: "注目の記事はまだありません。",
    originalLanguage: "英語",
    summary: (start, end, total) => `${total}件中${start}–${end}件を表示`,
    til: "今日学んだこと",
    topics: "トピック",
    translationNote:
      "サイトの案内は日本語に翻訳されています。記事本文は原文の英語で掲載しています。",
    viewAll: "すべて見る",
  },
}

const BlogIndex = ({
  data,
  location,
  locale = getLocale(location.pathname),
}) => {
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  const siteTitle = data.site.siteMetadata.title
  const allPosts = data.allMarkdownRemark.edges
  const tilPosts = data.allTil.edges
  const copy = homeCopy[locale]

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search)
      const featuredFilter = urlParams.get("featured")
      const pageParam = urlParams.get("page")

      if (featuredFilter === "true") {
        setShowFeaturedOnly(true)
      }
      if (pageParam) {
        const page = parseInt(pageParam, 10)
        if (!isNaN(page) && page > 0) {
          setCurrentPage(page)
        }
      }
    }
  }, [])

  const updateURL = (featured, page) => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location)
      if (featured) {
        url.searchParams.set("featured", "true")
      } else {
        url.searchParams.delete("featured")
      }
      if (page > 1) {
        url.searchParams.set("page", page.toString())
      } else {
        url.searchParams.delete("page")
      }
      window.history.pushState({}, "", url)
    }
  }

  const toggleFeaturedFilter = () => {
    const newShowFeaturedOnly = !showFeaturedOnly
    setShowFeaturedOnly(newShowFeaturedOnly)
    setCurrentPage(1)
    updateURL(newShowFeaturedOnly, 1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
    updateURL(showFeaturedOnly, page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const featured = allPosts.filter(({ node }) => node.frontmatter.featured)
  const filteredPosts = showFeaturedOnly ? featured : allPosts

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE
  const paginatedPosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  )

  const featuredCount = featured.length
  const featuredPosts = featured.slice(0, 4)
  const recordings = featured.filter(({ node }) => node.fields.audio?.publicURL)
  const topicCounts = allPosts.reduce((counts, { node }) => {
    normalizeTags(node.frontmatter.tags).forEach((tag) => {
      counts[tag] = (counts[tag] || 0) + 1
    })
    return counts
  }, {})
  const topTopics = Object.entries(topicCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)

  return (
    <HomeLayout location={location} title={siteTitle}>
      <section className="home-intro">
        <div className="home-intro-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2>{copy.headline}</h2>
          <p className="home-intro-text">{copy.intro}</p>
          {copy.translationNote && (
            <p className="home-intro-note">{copy.translationNote}</p>
          )}
          <div className="home-intro-actions">
            <Link to={getLocalizedPath("/about/", locale)}>{copy.about}</Link>
            <a href="/rss.xml">RSS</a>
          </div>
        </div>
        {recordings.length > 0 && (
          <ArticleRadio recordings={recordings} locale={locale} />
        )}
      </section>

      <section className="writing-index">
        <div className="filter-controls">
          <button
            className="filter-btn"
            aria-pressed={!showFeaturedOnly}
            onClick={showFeaturedOnly ? toggleFeaturedFilter : undefined}
          >
            {copy.allPosts} <span>{allPosts.length}</span>
          </button>
          <button
            className="filter-btn"
            aria-pressed={showFeaturedOnly}
            onClick={showFeaturedOnly ? undefined : toggleFeaturedFilter}
          >
            {copy.featured} <span>{featuredCount}</span>
          </button>
          <Search locale={locale} posts={allPosts} />
        </div>

        <div className="blog-posts-list">
          {paginatedPosts.map(({ node }) => {
            const title = node.frontmatter.title || node.fields.slug
            const excerpt = node.frontmatter.description || node.excerpt
            return (
              <Link
                key={node.fields.slug}
                to={node.fields.slug}
                className="blog-post-row"
              >
                <div className="blog-post-row-header">
                  <div className="blog-post-row-meta">
                    {node.frontmatter.featured && (
                      <span
                        className="blog-post-row-featured"
                        title={copy.featured}
                      >
                        {copy.featured}
                      </span>
                    )}
                    {copy.originalLanguage && (
                      <span className="blog-post-row-featured">
                        {copy.originalLanguage}
                      </span>
                    )}
                    <h2
                      className="blog-post-row-title"
                      lang={locale === "ja" ? "en" : undefined}
                    >
                      {title}
                    </h2>
                  </div>
                </div>
                <span className="blog-post-row-date">
                  {node.frontmatter.date}
                </span>
                <p
                  className="blog-post-row-excerpt"
                  lang={locale === "ja" ? "en" : undefined}
                >
                  {excerpt}
                </p>
              </Link>
            )
          })}
        </div>

        {paginatedPosts.length > 0 && (
          <p className="post-range" role="status">
            {copy.summary(
              startIndex + 1,
              startIndex + paginatedPosts.length,
              filteredPosts.length
            )}
          </p>
        )}
        <Pagination
          currentPage={currentPage}
          locale={locale}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />

        {/* No posts message for featured filter */}
        {showFeaturedOnly && paginatedPosts.length === 0 && (
          <p className="post-range">{copy.noFeatured}</p>
        )}
      </section>

      <section className="home-section discovery-strip">
        {featuredPosts.length > 0 && (
          <div className="discovery-panel start-here-panel">
            <div className="section-heading">
              <h2>{copy.featuredWriting}</h2>
              <button
                onClick={() => {
                  setShowFeaturedOnly(true)
                  setCurrentPage(1)
                  updateURL(true, 1)
                }}
                className="text-button"
              >
                {copy.viewAll}
              </button>
            </div>
            <div className="compact-post-list">
              {featuredPosts.map(({ node }) => (
                <Link
                  key={node.fields.slug}
                  to={node.fields.slug}
                  className="compact-post-link"
                >
                  <span>{node.frontmatter.date}</span>
                  <strong lang={locale === "ja" ? "en" : undefined}>
                    {getPostTitle(node)}
                  </strong>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="discovery-panel topics-panel">
          <div className="section-heading">
            <h2>{copy.topics}</h2>
          </div>
          <div className="topic-cloud">
            {topTopics.map(([tag, count]) => (
              <Link key={tag} to={getTopicSlug(tag)} className="topic-pill">
                {tag}
                <span>{count}</span>
              </Link>
            ))}
          </div>
        </div>

        {tilPosts.length > 0 && (
          <div className="discovery-panel til-panel">
            <div className="section-heading">
              <h2>{copy.til}</h2>
              <Link to="/til" className="text-action">
                {copy.allTil}
              </Link>
            </div>
            <div className="compact-post-list">
              {tilPosts.map(({ node }) => (
                <Link
                  key={node.fields.slug}
                  to={node.fields.slug}
                  className="compact-post-link"
                >
                  <span>{node.frontmatter.date}</span>
                  <strong lang={locale === "ja" ? "en" : undefined}>
                    {getPostTitle(node)}
                  </strong>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </HomeLayout>
  )
}

export default BlogIndex

export const Head = ({ location }) => {
  const locale = getLocale(location.pathname)

  return (
    <Seo
      alternates={getLanguageAlternates(location.pathname)}
      title={locale === "ja" ? "ホーム" : "Home"}
      description={
        locale === "ja"
          ? "Vinit Kumarの日本語サイト。堅牢なシステム、オープンソース、開発ツール、AIワークフローについて紹介します。"
          : undefined
      }
      lang={locale}
      pathname={location.pathname}
      meta={[
        {
          name: "google-site-verification",
          content: "aAxhI-I1HmxoEa86D9zHsMBtY7sfAVgyX_HfqMSSCCI",
        },
        {
          name: "msvalidate.01",
          content: "9BD6B4DCA2B9F88A132B7DDCA1578919",
        },
        {
          name: "fediverse:creator",
          content: "@vinitkme@fosstodon.org",
        },
      ]}
    />
  )
}

export const pageQuery = graphql`
  {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(
      sort: [{ frontmatter: { date: DESC } }]
      filter: { fields: { collection: { ne: "til" } } }
    ) {
      edges {
        node {
          excerpt(pruneLength: 200)
          fields {
            slug
            audio {
              publicURL
            }
            audioDuration
          }
          frontmatter {
            date(formatString: "MMMM DD, YYYY")
            title
            description
            featured
            tags
          }
        }
      }
    }
    allTil: allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      filter: { fields: { collection: { eq: "til" } } }
      limit: 3
    ) {
      edges {
        node {
          fields {
            slug
          }
          frontmatter {
            date(formatString: "MMMM DD, YYYY")
            title
            description
          }
        }
      }
    }
  }
`
