"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Plus, Globe, FileText, Calendar, User, Trash2, Edit, Eye } from "lucide-react";
import Link from "next/link";

type BlogPost = {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  published_at: string;
  is_published: boolean;
};

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([
    {
      id: "1",
      title: "Getting Started with Next.js 14",
      content: "Next.js 14 introduces many exciting new features...",
      excerpt: "Learn about the latest features in Next.js 14 and how to get started with the App Router.",
      author: "John Doe",
      published_at: "2024-03-15",
      is_published: true,
    },
    {
      id: "2",
      title: "Building Modern UIs with Shadcn/ui",
      content: "Shadcn/ui provides a collection of reusable components...",
      excerpt: "A guide to building beautiful and accessible user interfaces with Shadcn/ui components.",
      author: "Jane Smith",
      published_at: "2024-03-10",
      is_published: true,
    },
    {
      id: "3",
      title: "The Future of Web Development",
      content: "Web development is evolving rapidly with new technologies...",
      excerpt: "Exploring emerging trends and technologies shaping the future of web development.",
      author: "Alex Johnson",
      published_at: "2024-03-05",
      is_published: false,
    },
  ]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    author: "",
    is_published: false,
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/login");
        return;
      }
      setLoading(false);
    };
    checkAuth();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      // Update existing post
      setPosts(prev => prev.map(post =>
        post.id === editingId ? {
          ...post,
          title: formData.title,
          excerpt: formData.excerpt,
          content: formData.content,
          author: formData.author,
          is_published: formData.is_published,
          published_at: formData.is_published && !posts.find(p => p.id === editingId)?.is_published
            ? new Date().toISOString()
            : post.published_at,
        } : post
      ));
    } else {
      // Add new post
      const newPost: BlogPost = {
        id: Date.now().toString(),
        title: formData.title,
        excerpt: formData.excerpt,
        content: formData.content,
        author: formData.author,
        published_at: formData.is_published ? new Date().toISOString() : "",
        is_published: formData.is_published,
      };
      setPosts(prev => [...prev, newPost]);
    }

    // Reset form
    setFormData({
      title: "",
      excerpt: "",
      content: "",
      author: "",
      is_published: false,
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (post: BlogPost) => {
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      author: post.author,
      is_published: post.is_published,
    });
    setEditingId(post.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setPosts(prev => prev.filter(post => post.id !== id));
  };

  const handlePublishToggle = (id: string) => {
    setPosts(prev => prev.map(post =>
      post.id === id ? {
        ...post,
        is_published: !post.is_published,
        published_at: !post.is_published ? new Date().toISOString() : post.published_at,
      } : post
    ));
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading blog...</p>
        </div>
      </div>
    );
  }

  const publishedPosts = posts.filter(post => post.is_published);
  const draftPosts = posts.filter(post => !post.is_published);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link href="/" className="text-xl font-semibold flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Portfolio
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Blog Management</h1>
            <p className="text-muted-foreground">Write and manage your blog posts</p>
          </div>
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            New Post
          </Button>
        </div>

        {showForm && (
          <Card className="mb-8 border-border/40 bg-background/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{editingId ? "Edit Blog Post" : "Create New Post"}</CardTitle>
              <CardDescription>
                {editingId ? "Update your blog post" : "Share your thoughts and insights"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Post Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="My Blog Post Title"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <Input
                    id="excerpt"
                    value={formData.excerpt}
                    onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                    placeholder="Brief summary of your post"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="author">Author</Label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <textarea
                    id="content"
                    value={formData.content}
                    onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="Write your blog post content here..."
                    className="min-h-[200px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    required
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="is_published"
                    checked={formData.is_published}
                    onChange={(e) => setFormData(prev => ({ ...prev, is_published: e.target.checked }))}
                    className="h-4 w-4 rounded border-input"
                  />
                  <Label htmlFor="is_published" className="cursor-pointer">
                    Publish immediately
                  </Label>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button type="submit" className="gap-2">
                    {editingId ? "Update Post" : "Create Post"}
                  </Button>
                  <Button variant="outline" type="button" onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setFormData({
                      title: "",
                      excerpt: "",
                      content: "",
                      author: "",
                      is_published: false,
                    });
                  }}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="space-y-8">
          {/* Published Posts */}
          {publishedPosts.length > 0 && (
            <div>
              <h2 className="mb-4 text-2xl font-bold flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Published Posts ({publishedPosts.length})
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {publishedPosts.map((post) => (
                  <Card key={post.id} className="border-border/40 bg-background/80 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle>{post.title}</CardTitle>
                          <CardDescription className="mt-2 flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            {new Date(post.published_at).toLocaleDateString()}
                            <span className="mx-2">•</span>
                            <User className="h-3 w-3" />
                            {post.author}
                          </CardDescription>
                        </div>
                        <span className="inline-flex items-center rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-600">
                          Published
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{post.excerpt}</p>
                      <div className="flex items-center gap-3 pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2"
                          onClick={() => handleEdit(post)}
                        >
                          <Edit className="h-3 w-3" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2"
                          onClick={() => handlePublishToggle(post.id)}
                        >
                          <Eye className="h-3 w-3" />
                          Unpublish
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 text-destructive hover:text-destructive"
                          onClick={() => handleDelete(post.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Draft Posts */}
          {draftPosts.length > 0 && (
            <div>
              <h2 className="mb-4 text-2xl font-bold flex items-center gap-2">
                <FileText className="h-5 w-5 text-muted-foreground" />
                Drafts ({draftPosts.length})
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {draftPosts.map((post) => (
                  <Card key={post.id} className="border-border/40 bg-background/80 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-muted-foreground">{post.title}</CardTitle>
                          <CardDescription className="mt-2 flex items-center gap-2">
                            <User className="h-3 w-3" />
                            {post.author}
                          </CardDescription>
                        </div>
                        <span className="inline-flex items-center rounded-full bg-yellow-500/10 px-2.5 py-0.5 text-xs font-medium text-yellow-600">
                          Draft
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{post.excerpt}</p>
                      <div className="flex items-center gap-3 pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2"
                          onClick={() => handleEdit(post)}
                        >
                          <Edit className="h-3 w-3" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2"
                          onClick={() => handlePublishToggle(post.id)}
                        >
                          <Eye className="h-3 w-3" />
                          Publish
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 text-destructive hover:text-destructive"
                          onClick={() => handleDelete(post.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {posts.length === 0 && (
            <Card className="border-border/40 bg-background/80 backdrop-blur-sm">
              <CardContent className="py-12 text-center">
                <div className="mx-auto max-w-md">
                  <div className="mx-auto h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
                    <FileText className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold">No blog posts yet</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Start writing your first blog post to share your knowledge and experiences.
                  </p>
                  <Button onClick={() => setShowForm(true)} className="mt-4">
                    <Plus className="h-4 w-4 mr-2" />
                    Write Your First Post
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}