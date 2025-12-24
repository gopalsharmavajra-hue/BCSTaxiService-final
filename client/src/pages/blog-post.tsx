import { useRoute } from "wouter";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { blogPosts } from "@/lib/blog-data";
import { Button } from "@/components/ui/button";
import { Calendar, User, Share2, ArrowLeft, Facebook, Twitter, Linkedin, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import NotFound from "./not-found";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";

export default function BlogPost() {
  const [match, params] = useRoute("/blog/:id");
  const { toast } = useToast();
  
  if (!match) return <NotFound />;

  const post = blogPosts.find(p => p.id === params.id);

  if (!post) return <NotFound />;

  const handleShare = (platform: string) => {
    // In a real app, this would open a share dialog
    // For mockup, we'll just copy the link or show a toast
    
    let url = window.location.href;
    let shareUrl = "";

    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(post.title)}`;
        break;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodeURIComponent(post.title + " " + url)}`;
        break;
      default:
        navigator.clipboard.writeText(url);
        toast({
          title: "Link Copied!",
          description: "Blog post link copied to clipboard.",
        });
        return;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />
      
      <main className="pt-24 pb-20">
        <article className="container mx-auto px-4 max-w-4xl">
          {/* Breadcrumb / Back Link */}
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" className="gap-2 pl-0 text-gray-500 hover:text-primary">
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </Button>
            </Link>
          </div>

          {/* Header Section */}
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-4 text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
                <Calendar className="w-4 h-4" /> {post.date}
              </span>
              <span className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
                <User className="w-4 h-4" /> {post.author}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-secondary mb-6 leading-tight">
              {post.title}
            </h1>
          </div>

          {/* Featured Image */}
          <div className="rounded-2xl overflow-hidden shadow-xl mb-10 aspect-video relative">
             <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Social Sidebar (Desktop) */}
            <div className="hidden lg:flex lg:col-span-1 flex-col gap-4 items-center sticky top-32 h-fit">
               <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]" onClick={() => handleShare('facebook')}>
                      <Facebook className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">Share on Facebook</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full hover:bg-[#1DA1F2] hover:text-white hover:border-[#1DA1F2]" onClick={() => handleShare('twitter')}>
                      <Twitter className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">Share on Twitter</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]" onClick={() => handleShare('linkedin')}>
                      <Linkedin className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">Share on LinkedIn</TooltipContent>
                </Tooltip>

                 <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full hover:bg-[#25D366] hover:text-white hover:border-[#25D366]" onClick={() => handleShare('whatsapp')}>
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">Share on WhatsApp</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full" onClick={() => handleShare('copy')}>
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">Copy Link</TooltipContent>
                </Tooltip>
               </TooltipProvider>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-11">
              <div className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-secondary prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-xl">
                 <p className="lead text-xl text-gray-600 mb-8 font-medium italic border-l-4 border-primary pl-4">
                  {post.excerpt}
                 </p>
                 <div className="whitespace-pre-line text-gray-700">
                    {post.content}
                 </div>
              </div>

               {/* Mobile Share Bar */}
               <div className="lg:hidden mt-8 pt-8 border-t">
                  <h3 className="text-lg font-bold mb-4 text-center">Share this article</h3>
                  <div className="flex justify-center gap-4">
                     <Button variant="outline" size="icon" className="rounded-full hover:bg-[#1877F2] hover:text-white" onClick={() => handleShare('facebook')}>
                        <Facebook className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full hover:bg-[#1DA1F2] hover:text-white" onClick={() => handleShare('twitter')}>
                        <Twitter className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full hover:bg-[#0A66C2] hover:text-white" onClick={() => handleShare('linkedin')}>
                        <Linkedin className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full hover:bg-[#25D366] hover:text-white" onClick={() => handleShare('whatsapp')}>
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                       <Button variant="outline" size="icon" className="rounded-full" onClick={() => handleShare('copy')}>
                        <Share2 className="w-4 h-4" />
                      </Button>
                  </div>
               </div>
            </div>
          </div>

        </article>
      </main>

      <Footer />
    </div>
  );
}
