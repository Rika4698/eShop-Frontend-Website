

// import Image from "next/image";
// import BlogCard from "./BlogCard";

// const BlogPage = () => {
//   const blogPosts = [
//     {
//       image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
//       title: "10 Superfoods You Should Add to Your Diet Today",
//       paragraph: "Discover the power of nutrient-dense superfoods that can boost your energy, improve immunity, and enhance overall wellness. From quinoa to blueberries, learn how these foods can transform your health.",
//       readMore: "Read More",
//       date: "Dec 5, 2025",
//       category: "Food & Nutrition",
//       tags: "healthy eating, superfoods",
//     },
//     {
//       image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80",
//       title: "Must-Read Books That Will Change Your Perspective",
//       paragraph: "Explore our curated list of transformative books spanning fiction, self-help, and philosophy. These compelling reads will inspire you to think differently and grow personally.",
//       readMore: "Read More",
//       date: "Dec 4, 2025",
//       category: "Books & Literature",
//       tags: "reading, book recommendations",
//     },
//     {
//       image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
//       title: "Winter Fashion Trends 2025: Stay Warm and Stylish",
//       paragraph: "From cozy oversized coats to chic layering techniques, discover the hottest winter fashion trends. Learn how to combine comfort with elegance this season.",
//       readMore: "Read More",
//       date: "Nov 2, 2025",
//       category: "Fashion & Style",
//       tags: "winter fashion, trends",
//     },
//     {
//       image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&q=80",
//       title: "Complete Guide to Pet Care for First-Time Owners",
//       paragraph: "Everything you need to know about welcoming a new pet into your home. From nutrition and training to healthcare and creating a safe environment for your furry friend.",
//       readMore: "Read More",
//       date: "Dec 6, 2025",
//       category: "Pet Care",
//       tags: "pets, pet health",
//     },
//     {
//       image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
//       title: "Easy Meal Prep Ideas for Busy Professionals",
//       paragraph: "Save time and eat healthy with these simple meal prep strategies. Learn how to prepare delicious, nutritious meals for the entire week in just a few hours.",
//       readMore: "Read More",
//       date: "Oct 1, 2025",
//       category: "Food & Cooking",
//       tags: "meal prep, cooking tips",
//     },
//     {
//       image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80",
//       title: "The Rise of Digital Reading: E-Books vs Physical Books",
//       paragraph: "Explore the ongoing debate between digital and physical books. We examine the benefits and drawbacks of each format and help you decide what works best for you.",
//       readMore: "Read More",
//       date: "Nov 30, 2025",
//       category: "Books & Technology",
//       tags: "e-books, reading",
//     },
//   ];

//   const trendingProducts = [
//     {
//       name: "Organic Green Tea Collection",
//       price: "850 TK",
//       image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80"
//     },
//     {
//       name: "Premium Leather Handbag",
//       price: "3,200 TK",
//       image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80"
//     },
//     {
//       name: "Natural Shampoo Set",
//       price: "650 TK",
//       image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&q=80"
//     },
//     {
//       name: "Bestseller Book Bundle",
//       price: "1,500 TK",
//       image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&q=80"
//     },
//   ];

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       <div className="container mx-auto px-4 py-8">
//         {/* Blog Page Layout */}
//         <div className="grid grid-cols-1 lg:grid-cols-7 gap-8">
//           {/* Main Content Area */}
//           <div className="lg:col-span-5">
//             <h1 className="text-4xl font-bold mb-8 text-gray-800">Our Latest Blogs</h1>
//             <div className="space-y-8">
//               {blogPosts.map((item, idx) => (
//                 <BlogCard item={item} key={idx} />
//               ))}
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="lg:col-span-2 ">

            
//             {/* Popular Posts */}
//             <div className="bg-white p-6 rounded-lg shadow-md mb-6">
//               <h2 className="text-2xl font-semibold mb-6 text-gray-800">Popular Posts</h2>
//               <div className="space-y-4">
//                 {blogPosts.slice(0, 4).map((item, idx) => (
//                   <div key={idx} className="flex items-start gap-3 pb-4 border-b border-gray-200 last:border-0 cursor-pointer hover:opacity-80 transition">
//                     <Image 
//                       src={item.image} 
//                       alt={item.title}
//                       width={80}
//                       height={80}
//                       className="rounded-lg w-20 h-20 object-cover flex-shrink-0"
//                     />
//                     <div>
//                       <h3 className="text-sm font-medium text-gray-800 hover:text-[#7fad39] transition line-clamp-2">
//                         {item.title}
//                       </h3>
//                       <p className="text-xs text-gray-500 mt-1">{item.date}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Ad Banner */}
//           <div className="mt-4">
//                     <Image src="/book.png" width={350} height={300} alt="" className=' h-full rounded-lg' />
//                 </div>

//             {/* Trending Now */}
//             <div className="bg-white p-6 rounded-lg shadow-md my-4">
//               <h2 className="text-2xl font-semibold mb-6 text-gray-800">Trending Now</h2>
//               <div className="space-y-4">
//                 {trendingProducts.map((product, index) => (
//                   <div
//                     key={index}
//                     className="group cursor-pointer border border-gray-200 hover:border-[#7fad39] shadow-sm hover:shadow-md duration-200 p-4 rounded-lg bg-white flex items-center gap-4"
//                   >
//                     {/* Image */}
//                     <div className="overflow-hidden rounded-md flex-shrink-0">
//                       <Image
//                         src={product.image}
//                         alt={product.name}
//                         width={80}
//                         height={80}
//                         className="h-20 w-20 object-cover group-hover:scale-110 duration-300"
//                       />
//                     </div>

//                     {/* Product Details */}
//                     <div className="flex flex-col flex-grow">
//                       <h3 className="text-base font-medium text-gray-800 hover:text-[#7fad39] transition line-clamp-2">
//                         {product.name}
//                       </h3>
//                       <p className="text-lg font-semibold text-[#7fad39] mt-1">
//                         {product.price}
//                       </p>

//                       {/* Rating */}
//                       <div className="flex items-center mt-2">
//                         {Array(5)
//                           .fill(null)
//                           .map((_, i) => (
//                             <svg
//                               key={i}
//                               className="w-4 h-4"
//                               fill="#fbbf24"
//                               viewBox="0 0 20 20"
//                               xmlns="http://www.w3.org/2000/svg"
//                             >
//                               <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                             </svg>
//                           ))}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BlogPage;

"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Flame,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  User,
  X,
} from "lucide-react";
import BlogCard, { BlogPostItem } from "./BlogCard";


const BLOG_POSTS: BlogPostItem[] = [
  {
    id: "superfoods-guide",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1000&q=80",
    title: "10 Superfoods You Should Add to Your Daily Diet",
    paragraph:
      "Discover the power of nutrient-dense superfoods that boost your energy, improve immunity, and enhance overall wellness — from organic quinoa to fresh berries.",
  
    fullContent: [
      "Building a healthier lifestyle starts with what you put on your plate every day. Nutrient-dense superfoods deliver concentrated vitamins, minerals, and antioxidants without unnecessary calories.",
      "Start with leafy greens like spinach and kale, pair them with antioxidant-rich blueberries, and swap refined grains for organic quinoa or oats. Adding a handful of walnuts or chia seeds provides plant-based omega-3 fatty acids for sustained focus.",
      "On EShop, verified local organic vendors restock fresh harvest bundles daily — making it effortless to bring farm-fresh nutrition straight to your kitchen.",
    ],
  
    takeaway:
      "Combine 2 servings of colorful fresh produce with whole grains and healthy fats every day for lasting energy.",
    
    readMore: "Read Article",
    readTime: "5 min read",
    author: "EShop Nutrition Team",
    date: "Dec 5, 2025",
    category: "Food & Nutrition",
    tags: "healthy eating, organic",
  },
  {
    id: "must-read-books",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1000&q=80",
    title: "Must-Read Books That Will Transform Your Perspective",

    paragraph:
      "Explore our curated list of transformative books spanning fiction, productivity, and philosophy that inspire deeper thinking and continuous personal growth.",
    
    fullContent: [
      "Great books act as quiet mentors. Whether you are looking to build sharper daily habits, understand human psychology, or unwind with rich storytelling, the right book leaves a lasting imprint.",
      "We recommend keeping a balanced reading shelf: pair one practical non-fiction title with an immersive classic novel. Reading even 20 pages before bed reduces screen fatigue and improves sleep quality.",
      "Browse our Books & Literature vendors on EShop to discover curated bundles and student discounts.",
    ],
 
    takeaway:
      "Just 20 minutes of daily reading compounds into 15–20 completed books every year.",

    readMore: "Read Article",
    readTime: "4 min read",
    
    author: "Editorial Desk",
    date: "Dec 4, 2025",
    category: "Books & Literature",
    tags: "reading, bestsellers",
  },
  {
    id: "winter-fashion-trends",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=80",
    title: "Seasonal Fashion Trends: Effortless Layering & Comfort",
    titleBn: "মৌসুমি ফ্যাশন ট্রেন্ড: আরাম ও স্টাইলের নিখুঁত সমন্বয়",
    paragraph:
      "From structured denim jackets to breathable knitwear and earth-tone layering, discover how to build a versatile wardrobe without overspending.",
    paragraphBn:
      "স্টাইলিশ ডেনিম জ্যাকেট থেকে শুরু করে আরামদায়ক নিটওয়্যার — বাজেটের মধ্যেই কীভাবে তৈরি করবেন আধুনিক ও পরিপাটি পোশাকের সংগ্রহ।",
    fullContent: [
      "Modern seasonal style is all about smart layering and timeless silhouettes. Instead of chasing fast-fading trends, invest in versatile staples like a classic denim jacket, neutral hoodies, and durable footwear.",
      "Stick to a cohesive three-color palette so every piece in your closet mixes and matches effortlessly. Pair warm earthy tones with crisp whites or deep emerald accents for an elevated everyday look.",
      "Check out EShop's Fashion Trends flash deals to save up to 50% on verified boutique collections.",
    ],
    fullContentBn: [
      "আধুনিক ফ্যাশনের মূল মন্ত্র হলো স্মার্ট লেয়ারিং এবং টেকসই ক্ল্যাসিক পোশাক বেছে নেওয়া।",
      "ডেনিম জ্যাকেট, আরামদায়ক হুডি এবং মানসম্মত জুতা একসাথে থাকলে সহজেই যেকোনো অনুষ্ঠানের জন্য নিজেকে সাজিয়ে নেওয়া যায়।",
      "EShop-এর ফ্যাশন ভেন্ডরদের ফ্ল্যাশ সেলে ৫০% পর্যন্ত ছাড়ে পছন্দের পোশাক সংগ্রহ করুন।",
    ],
    takeaway:
      "Build a capsule wardrobe around 3 neutral base colors and 2 statement outerwear pieces.",
    takeawayBn:
      "৩টি নিউট্রাল রঙ ও ২টি মানানসই জ্যাকেট দিয়ে সহজেই স্টাইলিশ ক্যাপসুল ওয়ারড্রোব তৈরি করুন।",
    readMore: "Read Article",
    readTime: "6 min read",
    readTimeBn: "৬ মিনিট পাঠ",
    author: "Style Studio",
    date: "Nov 28, 2025",
    category: "Fashion & Style",
    categoryBn: "ফ্যাশন ও স্টাইল",
    tags: "fashion, wardrobe",
  },
  {
    id: "pet-care-guide",
    image:
      "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1000&q=80",
    title: "Complete Guide to Pet Care for Happy, Healthy Companions",
    titleBn: "পোষা প্রাণীর সুস্থ ও আনন্দময় যত্নের সম্পূর্ণ গাইড",
    paragraph:
      "Everything first-time and experienced pet parents should know about balanced nutrition, gentle grooming, interactive play, and safe home essentials.",
    paragraphBn:
      "নতুন বা অভিজ্ঞ পোষা প্রাণীর অভিভাবকদের জন্য সুষম খাবার, গ্রুমিং, খেলনা এবং নিরাপদ যত্নের প্রয়োজনীয় সব পরামর্শ।",
    fullContent: [
      "Welcoming a pet into your home brings endless joy — and an important responsibility for their daily wellbeing. Balanced nutrition tailored to your pet's age and breed is the foundation of a long, active life.",
      "Establish a predictable routine for meals, hydration, and interactive playtime. Regular brushing keeps coats healthy while strengthening your bond.",
      "Explore EShop's Pet Essentials category for vet-approved treats, gentle shampoos, and durable toys delivered right to your door.",
    ],
    fullContentBn: [
      "পোষা প্রাণী পরিবারের আনন্দের উৎস, আর তাদের সুস্থতার জন্য সঠিক খাবার ও নিয়মিত যত্ন অপরিহার্য।",
      "নিয়মিত খাবার, পরিষ্কার পানি, গ্রুমিং এবং খেলার সময় নির্ধারণ করলে আপনার পোষা প্রাণী থাকবে চঞ্চল ও সুস্থ।",
      "EShop-এর পেট কেয়ার সেকশনে মানসম্মত খাবার, শ্যাম্পু ও খেলনা সহজেই অর্ডার করতে পারেন।",
    ],
    takeaway:
      "Consistent feeding schedules, fresh water, and 20 minutes of daily play keep pets thriving.",
    takeawayBn:
      "নির্দিষ্ট সময়ে খাবার, তাজা পানি এবং প্রতিদিন অন্তত ২০ মিনিট খেলাধুলা পোষা প্রাণীর সুস্থতার চাবিকাঠি।",
    readMore: "Read Article",
    readTime: "5 min read",
    readTimeBn: "৫ মিনিট পাঠ",
    author: "Pet Care Corner",
    date: "Dec 6, 2025",
    category: "Pet Care",
    categoryBn: "পেট কেয়ার",
    tags: "pets, pet health",
  },
  {
    id: "meal-prep-ideas",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000&q=80",
    title: "Smart Weekly Meal Prep Ideas for Busy Professionals",
    titleBn: "ব্যস্ত পেশাজীবীদের জন্য স্মার্ট সাপ্তাহিক মিল প্রেপ আইডিয়া",
    paragraph:
      "Save hours every week and eat fresher home-cooked meals with simple batch-cooking techniques, smart grocery lists, and fresh produce storage tips.",
    paragraphBn:
      "সহজ ব্যাচ-কুকিং কৌশল ও সঠিক বাজার তালিকার মাধ্যমে প্রতি সপ্তাহে সময় বাঁচিয়ে ঘরে তৈরি স্বাস্থ্যকর খাবার উপভোগ করুন।",
    fullContent: [
      "Busy workweeks shouldn't force you to rely on last-minute takeout. Spending just 90 minutes on the weekend prepping core ingredients saves hours from Monday to Friday.",
      "Wash and chop vegetables right after your EShop grocery delivery arrives, roast two trays of protein, and store grains in airtight glass containers so weekday meals assemble in under 10 minutes.",
    ],
    fullContentBn: [
      "ব্যস্ত কর্মসপ্তাহেও ঘরে তৈরি স্বাস্থ্যকর খাবার খাওয়া সম্ভব, যদি সপ্তাহান্তে মাত্র ৯০ মিনিট আগে থেকে উপকরণ গুছিয়ে রাখা যায়।",
      "তাজা সবজি কেটে সংরক্ষণ করলে এবং মূল উপকরণ প্রস্তুত রাখলে মাত্র ১০ মিনিটেই প্রতিদিনের পুষ্টিকর খাবার তৈরি করা যায়।",
    ],
    takeaway:
      "Prep 2 versatile proteins, 3 chopped veggies, and 1 grain base every weekend.",
    takeawayBn:
      "সপ্তাহান্তে ২টি প্রোটিন, ৩ ধরনের কাটা সবজি ও ১টি শস্য আগে থেকেই প্রস্তুত রাখুন।",
    readMore: "Read Article",
    readTime: "4 min read",
    readTimeBn: "৪ মিনিট পাঠ",
    author: "Kitchen & Pantry",
    date: "Oct 18, 2025",
    category: "Food & Nutrition",
    categoryBn: "খাদ্য ও পুষ্টি",
    tags: "meal prep, cooking",
  },
  {
    id: "ebooks-vs-print",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1000&q=80",
    title: "Digital vs Print Reading: Finding Your Ideal Reading Ritual",
    titleBn: "ই-বুক বনাম ছাপা বই: আপনার জন্য কোনটি সেরা?",
    paragraph:
      "We compare focus, retention, portability, and eye comfort across physical paperbacks and e-books so you can build the reading routine that fits your lifestyle.",
    paragraphBn:
      "মনোযোগ, স্মরণশক্তি এবং বহনযোগ্যতার দিক থেকে ছাপা বই ও ডিজিটাল বইয়ের তুলনামূলক বিশ্লেষণ।",
    fullContent: [
      "Readers today enjoy more choice than ever before. Digital books make commuting and travel effortless by putting a whole library in your pocket.",
      "Meanwhile, physical books still shine for deep study, screen-free relaxation, and gifting. Many avid readers pair both formats: print editions at home and digital summaries on the go.",
    ],
    fullContentBn: [
      "ভ্রমণের সময় ই-বুক যেমন পুরো লাইব্রেরি পকেটে নিয়ে চলার সুবিধা দেয়, তেমনি গভীর পড়াশোনা ও চোখের আরামের জন্য ছাপা বই আজও অনন্য।",
      "অনেক পাঠকই বাসায় ছাপা বই এবং বাইরে ডিজিটাল বই — দুই মাধ্যমই ব্যবহার করেন।",
    ],
    takeaway:
      "Use print books for deep focus and bedtime reading, and digital formats for travel.",
    takeawayBn:
      "গভীর মনোযোগের জন্য ছাপা বই এবং ভ্রমণের জন্য ই-বুক ব্যবহার করুন।",
    readMore: "Read Article",
    readTime: "5 min read",
    readTimeBn: "৫ মিনিট পাঠ",
    author: "Editorial Desk",
    date: "Nov 30, 2025",
    category: "Books & Literature",
    categoryBn: "বই ও সাহিত্য",
    tags: "e-books, reading",
  },
];

const TRENDING_PRODUCTS = [
  {
    name: "Organic Green Tea Collection",
    nameBn: "অর্গানিক গ্রিন টি কালেকশন",
    price: "850 TK",
    image:
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80",
  },
  {
    name: "Premium Leather Handbag",
    nameBn: "প্রিমিয়াম লেদার হ্যান্ডব্যাগ",
    price: "3,200 TK",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80",
  },
  {
    name: "Natural Body & Face Care Set",
    nameBn: "ন্যাচারাল বডি ও ফেস কেয়ার সেট",
    price: "650 TK",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&q=80",
  },
  {
    name: "Bestseller Book Bundle",
    nameBn: "বেস্টসেলার বুক বান্ডেল",
    price: "1,500 TK",
    image:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&q=80",
  },
];

const CATEGORIES = [
  { key: "ALL", en: "All Stories", bn: "সব আর্টিকেল" },
  { key: "Food & Nutrition", en: "Food & Nutrition", bn: "খাদ্য ও পুষ্টি" },
  { key: "Books & Literature", en: "Books & Literature", bn: "বই ও সাহিত্য" },
  { key: "Fashion & Style", en: "Fashion & Style", bn: "ফ্যাশন ও স্টাইল" },
  { key: "Pet Care", en: "Pet Care", bn: "পেট কেয়ার" },
];

const BlogPage = () => {


  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePost, setActivePost] = useState<BlogPostItem | null>(null);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === "ALL" || post.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.paragraph.toLowerCase().includes(q) ||
        post.tags.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        (post.titleBn && post.titleBn.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPost = BLOG_POSTS[0];

  return (
    <div className="notranslate min-h-screen bg-gradient-to-b from-emerald-50/40 via-slate-50 to-white py-6 sm:py-8">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
        {/* 3D Emerald Editorial Hero Header */}
        <section
          className="relative rounded-3xl overflow-hidden text-white border border-emerald-500/25 shadow-[0_24px_60px_-18px_rgba(4,47,30,0.45)]"
          style={{
            background:
              "linear-gradient(135deg, #022c22 0%, #064e3b 52%, #042f2e 100%)",
          }}
        >
          {/* Grid & Volumetric Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:22px_22px] opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-16 w-80 h-80 rounded-full bg-emerald-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-lime-400/15 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
            {/* Left Copy & Search */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-lime-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  "EShop Journal & Lifestyle Guides"
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
               
                    Stories for{" "}
                    <span className="text-lime-400">Smart Living</span> &amp;
                    Better Shopping
               
              </h1>

              <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
                 "Curated guides on organic nutrition, seasonal style, inspiring reads, pet wellness, and smart multi-vendor shopping."
              </p>

              {/* Recessed Search Bar */}
              <div className="relative max-w-lg pt-1">
                <Search className="w-4 h-4 text-emerald-200 absolute left-4 top-1/2 -translate-y-1/2 mt-0.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles, topics, or tags..."
                  
                  className="w-full h-12 rounded-full bg-slate-950/45 border border-white/20 pl-11 pr-10 text-sm text-white placeholder:text-emerald-200/65 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/25 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear blog search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 mt-0.5 w-6 h-6 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Right 3D Floating Featured Story Card */}
            <div className="hidden lg:flex lg:col-span-5 justify-end">
              <div
                onClick={() => setActivePost(featuredPost)}
                className="relative w-full max-w-[390px] cursor-pointer group"
                style={{ perspective: "1000px" }}
              >
                {/* Stacked Back Depth Card */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm"
                />
                <div className="relative rounded-3xl bg-white/15 backdrop-blur-xl border border-white/25 p-4 shadow-2xl transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="relative h-44 w-full rounded-2xl overflow-hidden">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      priority
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-lime-400 text-emerald-950 text-[11px] font-extrabold shadow-md">
                      {"Editor's Pick"}
                    </span>
                  </div>
                  <div className="pt-3.5 px-1">
                    <div className="flex items-center gap-3 text-xs text-emerald-200">
                      <span>{featuredPost.date}</span>
                      <span>•</span>
                      <span>
                        { featuredPost.readTime}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white mt-1 line-clamp-2 group-hover:text-lime-300 transition-colors">
                      {featuredPost.title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 3D Category Filter Pills */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-emerald-600 text-white border-b-2 border-emerald-900/40 shadow-md -translate-y-0.5"
                      : "bg-white text-slate-700 border border-slate-200 border-b-2 border-b-slate-300 hover:border-emerald-300 hover:text-emerald-700"
                  }`}
                >
                  { cat.en}
                </button>
              );
            })}
          </div>

          <span className="text-xs sm:text-sm font-semibold text-slate-500">
            {`Showing ${filteredPosts.length} articles`}
          </span>
        </div>

        {/* Main Content + Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Articles Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {filteredPosts.length > 0 ? (
              <>
                {/* Featured Lead Article */}
                <BlogCard
                  item={filteredPosts[0]}
                  featured
                  
                  onReadMore={setActivePost}
                />

                {/* 2-Column 3D Article Grid */}
                {filteredPosts.length > 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredPosts.slice(1).map((item) => (
                      <BlogCard
                        key={item.id}
                        item={item}
                       
                        onReadMore={setActivePost}
                      />
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white rounded-3xl border border-emerald-100 p-12 text-center shadow-sm">
                <BookOpen className="w-12 h-12 mx-auto text-emerald-300 mb-3" />
                <h3 className="text-lg font-bold text-slate-800">
                  {"No matching articles found"}
                </h3>
                <p className="text-sm text-slate-500 mt-1 mb-5">
                  { "Try clearing your search or choosing a different category."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("ALL");
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  {"Reset Filters"}
                </button>
              </div>
            )}
          </div>

          {/* Sticky 3D Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
            {/* Popular Posts Card */}
            <div className="bg-white rounded-3xl border border-emerald-100 border-b-[3px] border-b-emerald-200/80 p-6 shadow-[0_18px_40px_-20px_rgba(6,78,59,0.2)]">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <span className="w-2 h-5 rounded-full bg-emerald-500 inline-block" />
                  { "Popular Posts"}
                </h2>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>

              <div className="space-y-4">
                {BLOG_POSTS.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePost(item)}
                    className="w-full text-left flex items-start gap-3.5 pb-4 border-b border-slate-100 last:border-0 last:pb-0 group cursor-pointer"
                  >
                    <div className="relative w-18 h-18 w-[72px] h-[72px] rounded-2xl overflow-hidden shrink-0 shadow-sm">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] font-bold text-emerald-600 uppercase">
                        {item.category}
                      </span>
                      <h3 className="text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition-colors line-clamp-2 mt-0.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">{item.date}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3D Flash Sale Spotlight Banner Card */}
            <div
              className="relative rounded-3xl overflow-hidden p-6 text-white border border-emerald-400/30 shadow-[0_20px_45px_-15px_rgba(6,78,59,0.45)]"
              style={{
                background:
                  "linear-gradient(135deg, #064e3b 0%, #047857 55%, #0f766e 100%)",
              }}
            >
              <div
                aria-hidden="true"
                className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-lime-400/20 blur-2xl"
              />
              <div className="relative z-10 space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-lime-300 text-[11px] font-extrabold uppercase">
                  <Flame className="w-3.5 h-3.5" />
                  {"Limited Offer"}
                </span>
                <h3 className="text-xl font-extrabold leading-snug">
                  { "Save Up to 50% on Flash Deals"}
                </h3>
                <p className="text-xs text-emerald-100/90 leading-relaxed">
                  {"Grab curated book bundles, organic superfoods, and trending styles today."}
                </p>
                <Link
                  href="/flashSale"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-emerald-950 font-extrabold text-xs sm:text-sm border-b-2 border-emerald-900/30 shadow-lg transition-all hover:-translate-y-0.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{"Explore Flash Sale"}</span>
                </Link>
              </div>
            </div>

            {/* Trending Storefront Products */}
            <div className="bg-white rounded-3xl border border-emerald-100 border-b-[3px] border-b-emerald-200/80 p-6 shadow-[0_18px_40px_-20px_rgba(6,78,59,0.2)]">
              <h2 className="text-lg font-extrabold text-slate-900 mb-5 flex items-center gap-2">
                <span className="w-2 h-5 rounded-full bg-amber-400 inline-block" />
                {"Trending Now"}
              </h2>

              <div className="space-y-3.5">
                {TRENDING_PRODUCTS.map((product) => (
                  <Link
                    key={product.name}
                    href="/all-products"
                    className="group flex items-center gap-3.5 p-3 rounded-2xl border border-slate-100 hover:border-emerald-300 hover:bg-emerald-50/40 transition-all duration-200"
                  >
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition-colors truncate">
                        { product.name}
                      </h3>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-sm font-extrabold text-emerald-600">
                          {product.price}
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-amber-400 text-xs font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span className="text-slate-600 ml-0.5">4.9</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Interactive Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-[240] bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[88vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-emerald-100"
            >
              {/* Modal Image Header */}
              <div className="relative h-56 sm:h-64 w-full shrink-0">
                <Image
                  src={activePost.image}
                  alt={activePost.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                <button
                  type="button"
                  aria-label="Close article"
                  onClick={() => setActivePost(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <span className="inline-block px-3 py-1 rounded-full bg-lime-400 text-emerald-950 text-xs font-extrabold mb-2">
                    {activePost.category}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                    { activePost.title}
                  </h2>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-100">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                    <User className="w-3.5 h-3.5 text-emerald-600" />
                    {activePost.author}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    {activePost.date} •{" "}
                    {activePost.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-emerald-600" />
                    {activePost.tags}
                  </span>
                </div>

                <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
                  {(activePost.fullContentBn
                    ? activePost.fullContentBn
                    : activePost.fullContent
                  ).map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                {/* Key Takeaway Box */}
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-1">
                    {"Key Takeaway"}
                  </p>
                  <p className="text-sm font-medium text-emerald-950">
                    {activePost.takeawayBn
                      ? activePost.takeawayBn
                      : activePost.takeaway}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setActivePost(null)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-semibold cursor-pointer"
                  >
                    {"Close"}
                  </button>
                  <Link
                    href="/all-products"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md transition-colors"
                  >
                    <span>
                      {"Shop Related Products"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BlogPage;
