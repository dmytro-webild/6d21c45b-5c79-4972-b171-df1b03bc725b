"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmallSizeMediumTitles"
        background="floatingGradient"
        cardStyle="inset"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Support",
          id: "contact",
        },
      ]}
      brandName="GenAI Hub"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={true}
      background="gradient-bars"
      title="Creative Power for the AI Era"
      description="Unlock infinite possibilities with our AI engine. Generate stunning videos, images, and stories with just one prompt."
      testimonials={[
        {
          name: "Alex R.",
          handle: "@gen_creator",
          testimonial: "The video generation is beyond my wildest dreams!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/remote-woman-working-modern-house-giving-voice-command-tablet-with-smart-home-application-lights-turning_482257-2265.jpg?_wi=1",
          imageAlt: "ai art dashboard dark ui",
        },
        {
          name: "Sarah L.",
          handle: "@digital_artist",
          testimonial: "Incredible image quality in seconds.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/examining-moleculat-model_1098-19569.jpg?_wi=1",
          imageAlt: "ai art dashboard dark ui",
        },
        {
          name: "Mike D.",
          handle: "@ai_enthusiast",
          testimonial: "My story workflow just got a major upgrade.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-bokeh-background-with-star-shaped-lights_23-2147815135.jpg?_wi=1",
          imageAlt: "ai art dashboard dark ui",
        },
        {
          name: "Emily C.",
          handle: "@design_pro",
          testimonial: "The community challenges are truly inspiring.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/ai-robotic-operations-tablet_1387-649.jpg?_wi=1",
          imageAlt: "ai art dashboard dark ui",
        },
        {
          name: "Tom K.",
          handle: "@tech_wiz",
          testimonial: "Best AI creative suite on the web today.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/natural-rock-formations-landscape_23-2151723077.jpg?_wi=1",
          imageAlt: "ai art dashboard dark ui",
        },
      ]}
      buttons={[
        {
          text: "Start Generating",
          href: "#",
        },
        {
          text: "View Trends",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/remote-woman-working-modern-house-giving-voice-command-tablet-with-smart-home-application-lights-turning_482257-2265.jpg?_wi=2"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/artificial-intelligence-concept_23-2151977493.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cyber-security-experts-working-with-tech-devices-neon-lights_23-2151645652.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/server-room-computer-controlling-devices-used-high-speed-data-transfers_482257-124282.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-typing-laptop-working-from-home-with-automation-lighting-system-using-voice-controlled-app-tablet-switching-light_482257-2270.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-using-digital-tablet-holding-stylus-pen-working-office_169016-47360.jpg",
          alt: "User 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "AI Powered",
        },
        {
          type: "text",
          text: "Community Driven",
        },
        {
          type: "text",
          text: "High Performance",
        },
        {
          type: "text",
          text: "Seamless Generation",
        },
        {
          type: "text",
          text: "Future Ready",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "AI Image Generation",
          description: "High-quality, prompt-to-image conversion.",
          imageSrc: "http://img.b2bpic.net/free-photo/examining-moleculat-model_1098-19569.jpg?_wi=2",
        },
        {
          title: "AI Video Engine",
          description: "Bring your ideas to life with cinematic AI video generation.",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-bokeh-background-with-star-shaped-lights_23-2147815135.jpg?_wi=2",
        },
        {
          title: "Short Story Crafting",
          description: "Generate unique narrative content in seconds.",
          imageSrc: "http://img.b2bpic.net/free-photo/ai-robotic-operations-tablet_1387-649.jpg?_wi=2",
        },
      ]}
      title="Built for Creators"
      description="Powerful tools designed to turn your imagination into reality seamlessly."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Dream Landscape",
          price: "AI-Gen",
          imageSrc: "http://img.b2bpic.net/free-photo/natural-rock-formations-landscape_23-2151723077.jpg?_wi=2",
        },
        {
          id: "p2",
          name: "Future Cyber",
          price: "AI-Gen",
          imageSrc: "http://img.b2bpic.net/free-photo/illustration-cool-geometric-shapes-with-neon-laser-lights-great-background_181624-26469.jpg",
        },
        {
          id: "p3",
          name: "Cosmic Art",
          price: "AI-Gen",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-background-with-shimmering-yellow-blue-sphere_23-2148235899.jpg",
        },
        {
          id: "p4",
          name: "Urban Future",
          price: "AI-Gen",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-city-manhattan-night_181624-625.jpg",
        },
        {
          id: "p5",
          name: "Mechanical Life",
          price: "AI-Gen",
          imageSrc: "http://img.b2bpic.net/free-photo/mix-bright-foam_23-2147798019.jpg",
        },
        {
          id: "p6",
          name: "Liquid Gold",
          price: "AI-Gen",
          imageSrc: "http://img.b2bpic.net/free-photo/orange-crystal-background_1017-3751.jpg",
        },
      ]}
      title="Trending Creations"
      description="Discover what the community is creating right now."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "1.2M",
          title: "Prompts Shared",
          items: [
            "High quality",
            "Top rated",
          ],
        },
        {
          id: "m2",
          value: "500K",
          title: "Active Users",
          items: [
            "Creators",
            "Artists",
          ],
        },
        {
          id: "m3",
          value: "85%",
          title: "Community Growth",
          items: [
            "Fast paced",
            "Trending",
          ],
        },
      ]}
      title="Prompt Leaderboard"
      description="Compete with top creators for the most popular prompts."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "free",
          badge: "Essential",
          price: "$0",
          subtitle: "For curious creators",
          features: [
            "10 prompts/day",
            "Community access",
          ],
          buttons: [
            {
              text: "Get Started",
              href: "#",
            },
          ],
        },
        {
          id: "pro",
          badge: "Pro",
          price: "$29",
          subtitle: "For pro artists",
          features: [
            "Unlimited prompts",
            "Priority generation",
            "Trending page ad-free",
          ],
          buttons: [
            {
              text: "Go Pro",
              href: "#",
            },
          ],
        },
      ]}
      title="Flexible Plans"
      description="Start for free or upgrade to unlock unlimited potential."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "John Doe",
          role: "Creative Lead",
          company: "Studio X",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-senior-engineer-solar-panels-plant-reading-documentation_482257-120499.jpg",
        },
        {
          id: "2",
          name: "Jane Smith",
          role: "Digital Artist",
          company: "Creative Minds",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/professional-female-painter-sitting-chair-art-studio-keeping-hands-pockets-her-shirt-smiling-gently-while-resting-after-drawing-picture-with-watercolors-people-hobby-painting-concept_273609-907.jpg",
        },
        {
          id: "3",
          name: "Alex Johnson",
          role: "Developer",
          company: "Dev Solutions",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-business-coach-posing-training-room_74855-3026.jpg",
        },
        {
          id: "4",
          name: "Sara Wilson",
          role: "Designer",
          company: "Art Collective",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/manufacturing-analyst-reviewing-solar-panel-production-workflow_482257-125954.jpg",
        },
        {
          id: "5",
          name: "Mike Davis",
          role: "Tech Founder",
          company: "AI Start",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-senior-engineer-solar-panels-plant-reading-documentation_482257-120604.jpg",
        },
      ]}
      title="Community Love"
      description="See why thousands of creators prefer our platform."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "How many free prompts do I get?",
          content: "You get 10 free prompts every single day.",
        },
        {
          id: "q2",
          title: "How does paid membership work?",
          content: "Paid members get unlimited generations and ad-free browsing.",
        },
        {
          id: "q3",
          title: "Can I share my prompts?",
          content: "Absolutely! Share them on the trending page to compete.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about our service."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Need Help?"
      description="Get in touch with our team for any support questions."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we help?",
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/optical-fiber-background_23-2149301539.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="GenAI Hub"
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
