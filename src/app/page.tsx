"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { CheckCircle, Clock, MapPin } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSmallSizeLargeTitles"
        background="blurBottom"
        cardStyle="outline"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="RecoverMobile"
      button={{
        text: "Book Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="RecoverMobile"
      description="Professional sports massage therapy, delivered directly to your home. Expert recovery for athletes and active individuals, tailored to your schedule."
      buttons={[
        {
          text: "Book Your Session",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-making-natural-face-mask_23-2148883845.jpg",
          imageAlt: "Mobile sports massage therapy home visit",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-is-relaxing-spa-complex-using-smartphone_169016-22728.jpg",
          imageAlt: "A young woman is relaxing in a spa complex and using a smartphone",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-with-grayish-hair-tattoo-practicing-yoga-using-smartphone_343059-955.jpg",
          imageAlt: "Young female with grayish hair and tattoo practicing yoga and using the smartphone",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/mature-woman-looking-her-tablet-home_23-2148404450.jpg",
          imageAlt: "Mature woman looking on her tablet at home",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-resting-sofa_1098-17589.jpg",
          imageAlt: "Beautiful woman resting on sofa",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Why Choose RecoverMobile"
      metrics={[
        {
          icon: CheckCircle,
          label: "Qualified Therapists",
          value: "100%",
        },
        {
          icon: Clock,
          label: "Years Experience",
          value: "10+",
        },
        {
          icon: MapPin,
          label: "Areas Covered",
          value: "20+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          label: "Performance",
          title: "Athletic Maintenance",
          items: [
            "Deep Tissue release",
            "Trigger point therapy",
            "Pre-event preparation",
          ],
        },
        {
          id: "f2",
          label: "Recovery",
          title: "Injury Rehabilitation",
          items: [
            "Post-injury support",
            "Chronic pain relief",
            "Joint mobility improvement",
          ],
        },
        {
          id: "f3",
          label: "General",
          title: "Wellness & Relaxation",
          items: [
            "Stress reduction therapy",
            "Muscle tension relief",
            "Custom therapeutic plans",
          ],
        },
      ]}
      title="Our Specialized Recovery Services"
      description="Expertly designed massage techniques to enhance performance, reduce soreness, and accelerate injury recovery from the comfort of your home."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Quick Recovery",
          price: "$75",
          variant: "30 Min",
          imageSrc: "http://img.b2bpic.net/free-photo/man-having-body-massage-spa-salon_1098-2211.jpg",
        },
        {
          id: "p2",
          name: "Performance Tune-Up",
          price: "$120",
          variant: "60 Min",
          imageSrc: "http://img.b2bpic.net/free-photo/deep-quad-pressure-massage-post-workout-recovery_169016-69196.jpg",
        },
        {
          id: "p3",
          name: "Total Deep Reset",
          price: "$180",
          variant: "90 Min",
          imageSrc: "http://img.b2bpic.net/free-photo/doctor-checks-collarbone-shoulder-female-patient-rehab-pain-assessment_169016-71289.jpg",
        },
        {
          id: "p4",
          name: "Maintenance Series",
          price: "$300",
          variant: "3 Sessions",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-man-getting-massage_23-2150649759.jpg",
        },
        {
          id: "p5",
          name: "Athlete Intensive",
          price: "$450",
          variant: "5 Sessions",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-working-spa_23-2150911779.jpg",
        },
        {
          id: "p6",
          name: "Weekend Warrior",
          price: "$140",
          variant: "75 Min",
          imageSrc: "http://img.b2bpic.net/free-photo/therapist-undergoing-physical-therapy-with-female-patient_23-2148836550.jpg",
        },
      ]}
      title="Available Recovery Packages"
      description="Select from our structured recovery plans designed to suit different athletic and relaxation needs."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "basic",
          badge: "Essential",
          price: "$75",
          subtitle: "For quick relief",
          buttons: [
            {
              text: "Book Now",
              href: "#contact",
            },
          ],
          features: [
            "30 mins session",
            "Consultation",
            "Mobile travel fee included",
          ],
        },
        {
          id: "pro",
          badge: "Most Popular",
          price: "$120",
          subtitle: "For full recovery",
          buttons: [
            {
              text: "Book Now",
              href: "#contact",
            },
          ],
          features: [
            "60 mins session",
            "Tailored treatment",
            "Mobile travel fee included",
          ],
        },
        {
          id: "expert",
          badge: "Best Value",
          price: "$180",
          subtitle: "For deepest healing",
          buttons: [
            {
              text: "Book Now",
              href: "#contact",
            },
          ],
          features: [
            "90 mins session",
            "Custom plan",
            "Mobile travel fee included",
          ],
        },
      ]}
      title="Affordable At-Home Recovery"
      description="Transparent pricing for high-quality recovery services at your doorstep."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          role: "Marathon Runner",
          company: "Local Athlete",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-working-spa_23-2150911764.jpg",
        },
        {
          id: "2",
          name: "David Chen",
          role: "Cyclist",
          company: "Pro Rider",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-is-relaxing-spa-complex-using-smartphone_169016-22511.jpg",
        },
        {
          id: "3",
          name: "Elena Rodriguez",
          role: "Yoga Instructor",
          company: "Studio Owner",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/view-unshaven-woman-home-daily-life-scene_23-2150168742.jpg",
        },
        {
          id: "4",
          name: "James Wilson",
          role: "Crossfit Athlete",
          company: "Member",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/first-aid-box-healthcare-treatment-graphic_53876-123816.jpg",
        },
        {
          id: "5",
          name: "Lisa Wang",
          role: "Triathlete",
          company: "Pro Team",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-sitting-with-mobile-phone-waiting-area_107420-95838.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "500+",
          label: "Home Sessions",
        },
        {
          value: "99%",
          label: "Satisfaction Rate",
        },
        {
          value: "150+",
          label: "Active Athletes",
        },
      ]}
      title="Client Recovery Stories"
      description="Real feedback from our satisfied athletic and wellness clients."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Is a table provided?",
          content: "Yes, we bring our own high-quality portable massage table and all necessary linens.",
        },
        {
          id: "q2",
          title: "What areas do you cover?",
          content: "We cover a 20-mile radius around the city center. Please check your zip code during booking.",
        },
        {
          id: "q3",
          title: "Can I cancel my session?",
          content: "We offer a flexible cancellation policy up to 24 hours before your scheduled session.",
        },
      ]}
      sideTitle="Commonly Asked Questions"
      sideDescription="Everything you need to know about our mobile service."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Get in touch"
      title="Book Your Home Recovery"
      description="Ready to get back to peak performance? Fill in your details to book your session today."
      imageSrc="http://img.b2bpic.net/free-photo/cosmetic-products-hair-desk_23-2148547453.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="RecoverMobile"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
