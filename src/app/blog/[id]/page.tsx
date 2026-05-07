import BlogDetailsPage from "@/components/pages/BlogDetailsPage";
import { prisma } from "@/lib/prisma";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPost } from "@/types/blogs";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const blog = await prisma.blog.findUnique({
    where: { id },
    include: { service: true, skills: true },
  });

  if (!blog) return { title: "Not Found" };

  return {
    title: blog.title,
    description: blog.shortDescription,
    openGraph: {
      images: blog.images?.[0] ? [blog.images[0]] : [],
    },
  };
}

export default async function BlogDetails({ params }: Props) {
  const { id } = await params;
  const blog = await prisma.blog.findUnique({
    where: { id },
    include: { service: true, skills: true },
  });

  if (!blog) notFound();

  return <BlogDetailsPage blog={blog as unknown as BlogPost} />;
}
