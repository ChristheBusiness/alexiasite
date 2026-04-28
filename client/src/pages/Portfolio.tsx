import { SEO } from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Search } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { useEffect } from "react";

export default function Portfolio() {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["all", "French", "Nail Art", "Long Nails", "Bold Sets", "Short Nails"];

  const projects = [
    {
      id: 1,
      title: "Water Waves",
      category: ["Bold Sets", "Short Nails"],
      image: "/p1.png",
      description: "",
      link: "https://www.youtube.com/",
    },
    {
      id: 2,
      title: "Flying Pigeon",
      category: ["Nail Art", "Short Nails"],
      image: "/p2.jpg",
      description: "",
      link: "#",
    },
    {
      id: 3,
      title: "Dark Goo",
      category: ["Bold Sets", "Long Nails"],
      image: "/p3.png",
      description: "",
      link: "#",
    },
    {
      id: 4,
      title: "Zebra Stripes",
      category: ["Bold Sets", "Long Nails"],
      image: "/p4.jpg",
      description: "",
      link: "#",
    },
    {
      id: 5,
      title: "Red Stars",
      category: ["Short Nails", "Nail Art"],
      image: "/p5.jpg",
      description: "",
      link: "#",
    },
    {
      id: 6,
      title: "Red Stripes",
      category: ["Nail Art", "Bold Sets", "Short Nails"],
      image: "/p6.jpg",
      description: "",
      link: "#",
    },
    {
      id: 7,
      title: "Blueyes",
      category: ["French", "Nail Art", "Bold Sets", "Long Nails"],
      image: "/p7.jpg",
      description: "",
      link: "#",
    },
    {
      id: 8,
      title: "Greece Tangerines",
      category: ["Bold Sets", "Nail Art", "Long Nails"],
      image: "/p8.jpg",
      description: "",
      link: "#",
    },
        {
      id: 9,
      title: "Sunflower Showcase",
      category: ["Nail Art", "Bold Sets", "Long Nails"],
      image: "/p9.jpg",
      description: "",
      link: "#",
    },
    {
      id: 10,
      title: "French Flowers",
      category: ["French", "Nail Art", "Long Nails"],
      image: "/p11.jpg",
      description: "",
      link: "#",
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = filter === "all" || project.category.includes(filter);
    const matchesSearch =
      searchQuery === "" ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEO
        title="Portfolio - Featured Web Design Projects by Chris"
        description="Explore Chris Design's portfolio of stunning websites and digital experiences. From e-commerce to SaaS platforms, corporate sites to mobile apps - see how award-winning design brings brands to life and drives results."
        keywords="chris design portfolio, web design projects, UI/UX case studies, website examples, design showcase, responsive websites"
      />
      <div className="min-h-screen pt-20 md:pt-24">
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <Badge variant="outline" className="mb-4" data-testid="badge-portfolio">
                Portfolio
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Featured <span className="text-primary">Projects</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A curated selection of my best work.
              </p>
            </div>

            <div className="mb-8 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={filter === category ? "default" : "outline"}
                    onClick={() => setFilter(category)}
                    className="capitalize"
                    data-testid={`button-filter-${category}`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project, index) => (
                  <Card
                    key={project.id}
                    className="group overflow-hidden hover-elevate transition-all duration-300"
                    style={{
                      animationDelay: `${index * 50}ms`,
                    }}
                    data-testid={`card-project-${project.id}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                        <Button size="sm" variant="secondary" asChild data-testid={`button-view-${project.id}`}>
                          <a href={project.link} className="flex items-center gap-2 no-underline">
                            View Project
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-3" data-testid={`badge-category-${project.id}`}>
                        {project.category[0]}
                      </Badge>
                      <h3 className="text-xl font-bold mb-2" data-testid={`text-title-${project.id}`}>
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="col-span-full text-center py-16">
                  <p className="text-muted-foreground text-lg">No projects found matching your criteria.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
