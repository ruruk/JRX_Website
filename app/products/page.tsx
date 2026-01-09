"use client";

import { useState } from "react";
import {
  SlidersHorizontal,
  ChevronDown,
  X,
  Search,
  Grid2X2,
  Package,
  Layers,
  Shield,
  FileText,
  Printer,
  Hand,
  Cpu,
  Flame,
  Sparkles,
  TrendingUp,
  Rocket,
} from "lucide-react";
import { ProductCard, type Product } from "@/components/product-card";

// SEO optimized products page with comprehensive metadata and structured data;

const categories = [
  { id: "all", name: "All Products", count: 48, icon: Grid2X2 },
  { id: "pla", name: "PLA Prints", count: 18, icon: Package },
  { id: "petg", name: "PETG Prints", count: 12, icon: Layers },
  { id: "abs", name: "ABS Prints", count: 8, icon: Shield },
  { id: "design-files", name: "Design Files", count: 10, icon: FileText },
];

const productTypes = [
  { id: "3d-print", label: "3D Printed", icon: Printer },
  { id: "stl-file", label: "STL Files", icon: FileText },
  { id: "handcrafted", label: "Handcrafted", icon: Hand },
  { id: "electronic", label: "Electronics", icon: Cpu },
];

const quickFilters = [
  {
    id: "bestseller",
    label: "Bestsellers",
    icon: TrendingUp,
    badge: "BESTSELLER",
  },
  { id: "new", label: "New Arrivals", icon: Sparkles, badge: "NEW" },
  { id: "hot", label: "Hot Drops", icon: Flame, badge: "HOT" },
  { id: "trending", label: "Trending", icon: Rocket, badge: "TRENDING" },
];

const products: Product[] = [
  {
    id: 1,
    name: "Phone Stand Pro",
    price: "R149",
    badge: "BESTSELLER",
    image: "/3d-printed-phone-stand.jpg",
    category: "pla",
    type: "3d-print",
    color: "primary",
    rating: 4,
    reviews: 150,
    sales: 300,
  },
  {
    id: 2,
    name: "Cable Organizer Set",
    price: "R89",
    badge: "HOT",
    image: "/cable-organizer.jpg",
    category: "pla",
    type: "3d-print",
    color: "primary",
    rating: 3,
    reviews: 100,
    sales: 200,
  },
  {
    id: 3,
    name: "Desk Organizer",
    price: "R199",
    badge: "NEW",
    image: "/desk-organizer.jpg",
    category: "petg",
    type: "handcrafted",
    color: "secondary",
    rating: 5,
    reviews: 200,
    sales: 100,
  },
  {
    id: 4,
    name: "Custom Keychain",
    price: "R45",
    badge: "TRENDING",
    image: "/custom-keychain.jpg",
    category: "pla",
    type: "3d-print",
    color: "secondary",
    rating: 2,
    reviews: 50,
    sales: 150,
  },
  {
    id: 5,
    name: "Modular Drawer System STL",
    price: "R79",
    badge: "DIGITAL",
    image: "/modular-drawer-system-3d-model.jpg",
    category: "design-files",
    type: "stl-file",
    color: "primary",
    rating: 4,
    reviews: 120,
    sales: 250,
  },
  {
    id: 6,
    name: "Wall Mount Bracket",
    price: "R129",
    badge: "NEW",
    image: "/wall-mount-bracket-3d-print.jpg",
    category: "abs",
    type: "3d-print",
    color: "primary",
    rating: 5,
    reviews: 180,
    sales: 80,
  },
  {
    id: 7,
    name: "Headphone Stand STL",
    price: "R59",
    badge: "POPULAR",
    image: "/headphone-stand-3d-model.jpg",
    category: "design-files",
    type: "stl-file",
    color: "secondary",
    rating: 3,
    reviews: 90,
    sales: 110,
  },
  {
    id: 8,
    name: "Tool Holder",
    price: "R169",
    badge: "HOT",
    image: "/tool-holder-3d-print.jpg",
    category: "petg",
    type: "3d-print",
    color: "secondary",
    rating: 4,
    reviews: 130,
    sales: 70,
  },
  {
    id: 9,
    name: "Arduino Case",
    price: "R99",
    badge: "NEW",
    image: "/arduino-case.jpg",
    category: "abs",
    type: "electronic",
    color: "primary",
    rating: 5,
    reviews: 170,
    sales: 90,
  },
  {
    id: 10,
    name: "LED Mount Kit",
    price: "R129",
    badge: "HOT",
    image: "/led-mount.jpg",
    category: "petg",
    type: "electronic",
    color: "secondary",
    rating: 4,
    reviews: 140,
    sales: 60,
  },
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const maxPrice = 500;
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxPrice]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedBadges, setSelectedBadges] = useState<string[]>([]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesType =
      selectedTypes.length === 0 || selectedTypes.includes(product.type);
    const matchesBadge =
      selectedBadges.length === 0 ||
      (product.badge && selectedBadges.includes(product.badge));
    const matchesPriceRange =
      Number.parseInt(product.price.replace(/\D/g, "")) >= priceRange[0] &&
      Number.parseInt(product.price.replace(/\D/g, "")) <= priceRange[1];
    return (
      matchesCategory &&
      matchesSearch &&
      matchesType &&
      matchesBadge &&
      matchesPriceRange
    );
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return (
          Number.parseInt(a.price.replace(/\D/g, "")) -
          Number.parseInt(b.price.replace(/\D/g, ""))
        );
      case "price-high":
        return (
          Number.parseInt(b.price.replace(/\D/g, "")) -
          Number.parseInt(a.price.replace(/\D/g, ""))
        );
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleBadge = (badge: string) => {
    setSelectedBadges((prev) =>
      prev.includes(badge)
        ? prev.filter((item) => item !== badge)
        : [...prev, badge]
    );
  };

  const activeFilters =
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedTypes.length > 0 ? 1 : 0) +
    (selectedBadges.length > 0 ? 1 : 0) +
    (searchQuery.length > 0 ? 1 : 0) +
    (priceRange[1] < maxPrice ? 1 : 0);

  return (
    <div className="min-h-screen bg-background pt-6 sm:pt-10">
      {/* SEO structured data for products */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "3D Printed Products & Design Files",
            description:
              "Browse our collection of 3D printed products, STL files, and custom designs",
            url: "https://jrxstudios.co.za/products",
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: products.length,
              itemListElement: products.map((product, index) => ({
                "@type": "Product",
                position: index + 1,
                name: product.name,
                description: `Professional 3D printed ${product.name.toLowerCase()}`,
                image: `https://jrxstudios.co.za${product.image}`,
                offers: {
                  "@type": "Offer",
                  price: product.price.replace("R", ""),
                  priceCurrency: "ZAR",
                  availability: "https://schema.org/InStock",
                  seller: {
                    "@type": "Organization",
                    name: "JRX Studios",
                  },
                },
                brand: {
                  "@type": "Brand",
                  name: "JRX Studios",
                },
                category: product.category,
              })),
            },
          }),
        }}
      />

      <section className="container mx-auto px-4 sm:px-6 pb-6 sm:pb-8 pt-6">
        <div className="rounded-3xl border-2 border-border bg-gradient-to-br from-background via-card to-primary/10 px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                JRX Marketplace
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
                {products.length} items
              </span>
            </div>
            <div className="space-y-2">
              <h1 className="font-pixel text-3xl sm:text-5xl text-foreground">
                PRODUCTS
              </h1>
              <p className="font-mono text-sm sm:text-lg text-muted-foreground max-w-3xl">
                Shop premium 3D prints, digital files, and custom electronics.
                Built in Pretoria, shipped fast, and made to last.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-mono text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1">
                Free shipping over R500
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1">
                24-48h turnaround
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1">
                Premium PLA, PETG, ABS
              </span>
            </div>
          </div>
        </div>
      </section>

      {isFilterOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsFilterOpen(false)}
        />
      )}

      <div className="sticky top-[88px] sm:top-[104px] z-30 bg-background/95 backdrop-blur-sm border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-3 sm:px-4 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-background transition-all font-pixel text-xs sm:text-lg py-1"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
              <div className="hidden md:flex items-center gap-3 font-mono text-xs sm:text-sm text-muted-foreground">
                <span>{sortedProducts.length} products</span>
                {activeFilters > 0 && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-primary">
                    {activeFilters} active filters
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search products"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border-2 border-border bg-card pl-9 pr-4 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-all"
                />
              </div>
              <div className="relative flex-shrink-0">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-4 py-2 pr-10 rounded-full border-2 border-border bg-card text-foreground font-pixel cursor-pointer hover:border-primary transition-all text-xs sm:text-base"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex gap-8">
          <aside
            className={`
              w-80 flex-shrink-0 bg-background
              lg:sticky lg:top-[150px] lg:self-start lg:h-[calc(100vh-150px)] lg:overflow-y-auto
              fixed top-0 left-0 h-full z-50 overflow-y-auto lg:pt-0 lg:px-0 lg:border-r lg:border-border lg:pr-6
              transition-transform duration-300 ease-out
              ${
                isFilterOpen
                  ? "translate-x-0"
                  : "-translate-x-full lg:translate-x-0"
              }
            `}
          >
            <div className="flex h-full flex-col">
              <div className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur px-6 py-4 lg:px-0 lg:py-0 lg:pb-4 lg:border-none">
                <div className="flex items-center justify-between">
                  <h2 className="font-pixel text-2xl text-foreground">
                    Filters
                  </h2>
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="lg:hidden p-2 rounded-full border-2 border-border hover:border-primary text-muted-foreground hover:text-primary transition-all"
                    aria-label="Close filters"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setSelectedTypes([]);
                      setSelectedBadges([]);
                      setPriceRange([0, maxPrice]);
                      setSearchQuery("");
                    }}
                    className="font-mono text-xs text-primary hover:underline"
                  >
                    Clear All
                  </button>
                  {activeFilters > 0 && (
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-1 text-xs font-mono text-primary">
                      {activeFilters} active
                    </span>
                  )}
                </div>
              </div>

              <div className="flex-1 space-y-6 px-6 pb-6 pt-6 lg:px-0 lg:pb-0">
                <div className="rounded-2xl border border-border bg-card/60 p-4">
                  <h3 className="font-pixel text-lg text-foreground mb-3">
                    Category
                  </h3>
                  <div className="space-y-2">
                    {categories.map((category) => {
                      const isActive = selectedCategory === category.id;
                      const Icon = category.icon;
                      return (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`w-full text-left px-4 py-2 rounded-xl border-2 font-mono text-sm transition-all ${
                            isActive
                              ? "bg-primary/10 border-primary text-primary"
                              : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2">
                              <Icon className="h-4 w-4" />
                              {category.name}
                            </span>
                            <span className="text-xs">{category.count}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card/60 p-4">
                  <h3 className="font-pixel text-lg text-foreground mb-3">
                    Product Type
                  </h3>
                  <div className="space-y-2">
                    {productTypes.map((type) => {
                      const isSelected = selectedTypes.includes(type.id);
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.id}
                          onClick={() => toggleType(type.id)}
                          className={`w-full text-left px-4 py-2 rounded-xl border-2 font-mono text-sm transition-all ${
                            isSelected
                              ? "bg-secondary/10 border-secondary text-secondary"
                              : "border-border text-muted-foreground hover:border-secondary/50 hover:text-foreground"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Icon className="h-4 w-4" />
                            <span>{type.label}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card/60 p-4">
                  <h3 className="font-pixel text-lg text-foreground mb-3">
                    Price Range
                  </h3>
                  <div className="px-3 py-3 rounded-xl border border-border bg-background/60">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-sm text-muted-foreground">
                        R{priceRange[0]}
                      </span>
                      <span className="font-mono text-sm text-muted-foreground">
                        R{priceRange[1]}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max={maxPrice}
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([0, Number.parseInt(e.target.value)])
                      }
                      className="w-full accent-primary"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card/60 p-4">
                  <h3 className="font-pixel text-lg text-foreground mb-3">
                    Quick Filters
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {quickFilters.map((filter) => {
                      const Icon = filter.icon;
                      const isActive = selectedBadges.includes(filter.badge);
                      return (
                        <button
                          key={filter.id}
                          onClick={() => toggleBadge(filter.badge)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border-2 font-mono text-xs transition-all ${
                            isActive
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {filter.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <section aria-label="Product catalog">
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {sortedProducts.map((product) => (
                  <article key={product.id} className="product-item">
                    <ProductCard
                      product={product}
                      onClick={() =>
                        console.log("[v0] Product clicked:", product.name)
                      }
                    />
                  </article>
                ))}
              </div>

              {sortedProducts.length === 0 && (
                <div
                  className="text-center py-16"
                  role="status"
                  aria-live="polite"
                >
                  <p className="font-pixel text-2xl text-muted-foreground mb-2">
                    No products found
                  </p>
                  <p className="font-mono text-sm text-muted-foreground">
                    Try adjusting your filters
                  </p>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
