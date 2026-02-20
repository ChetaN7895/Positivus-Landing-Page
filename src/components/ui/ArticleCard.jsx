import React from "react";
import { formatDate } from "../../utils";
import ArticleIcon from "../../components/Icons/ArticleIcon";
import VideoIcon from "../../components/Icons/VideoIcon";
import Card from "../ui/Card";

interface ArticleData {
  slug: string;
  data: {
    type: string;
    pubDate: string | Date;
    title: string;
    summary: string;
    author: string;
    authImage: string;
  };
}

interface Props {
  article: ArticleData;
}

const BlogCard: React.FC<Props> = ({ article }) => {
  return (
    <Card isUnderline={true}>
      <article className="p-6">
        {/* Top section */}
        <div className="flex justify-between items-center mb-5 text-gray-500">
          <span className="bg-green text-black text-xs font-medium inline-flex items-center px-2.5 py-0.5 rounded">
            {article.data.type === "Article" ? (
              <ArticleIcon />
            ) : (
              <VideoIcon />
            )}
            <span className="ml-1">{article.data.type}</span>
          </span>

          <span className="text-sm">
            {formatDate(article.data.pubDate)}
          </span>
        </div>

        {/* Title */}
        <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
          {article.data.title}
        </h2>

        {/* Summary */}
        <p
          className="mb-5 font-light text-gray-500"
          style={{ whiteSpace: "pre-line" }}
        >
          {article.data.summary}
        </p>

        {/* Bottom section */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <img
              className="w-7 h-7 rounded-full"
              src={article.data.authImage}
              alt={`${article.data.author} cover`}
            />
            <span className="font-medium">
              {article.data.author}
            </span>
          </div>

          <a
            href={`/articles/${article.slug}`}
            className="inline-flex items-center font-medium text-black hover:text-green"
          >
            Read more
            <svg
              className="ml-2 w-4 h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
              />
            </svg>
          </a>
        </div>
      </article>
    </Card>
  );
};

export default BlogCard;
