/**
 * Template Page Component for SaaS Starter
 * Renders the full landing page with tenant-specific data
 */

import React from 'react';
import styled from 'styled-components';

interface TenantData {
  _id: string;
  branding?: {
    businessName?: string;
    logo?: string;
    tagline?: string;
  };
  theme?: {
    primaryColor?: string;
    secondaryColor?: string;
    fontFamily?: string;
  };
  contact?: {
    phone?: string;
    email?: string;
    address?: any;
  };
  social?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
  content?: {
    heroHeading?: string;
    heroSubheading?: string;
    heroDescription?: string;
    ctaButtonText?: string;
    ctaButtonLink?: string;
  };
  features?: Array<{
    id: string;
    title: string;
    description: string;
    icon?: string;
  }>;
  pricingPlans?: Array<{
    id: string;
    name: string;
    price: string;
    features: string[];
    highlighted?: boolean;
  }>;
  testimonials?: Array<{
    id: string;
    name: string;
    role?: string;
    company?: string;
    content: string;
    avatar?: string;
  }>;
}

interface Props {
  tenant: TenantData;
}

export default function TemplatePage({ tenant }: Props) {
  const primaryColor = tenant.theme?.primaryColor || '#6366f1';
  const businessName = tenant.branding?.businessName || 'SaaS Starter';
  const logo = tenant.branding?.logo;
  const tagline = tenant.branding?.tagline || '';

  const heroHeading = tenant.content?.heroHeading || `Welcome to ${businessName}`;
  const heroDescription = tenant.content?.heroDescription || `The ultimate solution for your business needs.`;
  const ctaButtonText = tenant.content?.ctaButtonText || 'Get Started';

  const features = tenant.features || [
    { id: '1', title: 'Fast Performance', description: 'Lightning-fast load times and optimal performance.' },
    { id: '2', title: 'Secure', description: 'Enterprise-grade security for your peace of mind.' },
    { id: '3', title: 'Scalable', description: 'Grows with your business seamlessly.' }
  ];

  const pricingPlans = tenant.pricingPlans || [
    {
      id: '1',
      name: 'Starter',
      price: '$29',
      features: ['Feature 1', 'Feature 2', 'Feature 3'],
      highlighted: false
    },
    {
      id: '2',
      name: 'Pro',
      price: '$79',
      features: ['All Starter features', 'Feature 4', 'Feature 5'],
      highlighted: true
    }
  ];

  const testimonials = tenant.testimonials || [
    {
      id: '1',
      name: 'John Doe',
      role: 'CEO',
      company: 'Tech Inc',
      content: 'This product has transformed our business!'
    }
  ];

  return (
    <Wrapper>
      {/* Hero Section */}
      <HeroSection>
        <Container>
          {logo && <Logo src={logo} alt={businessName} />}
          <HeroTitle>{heroHeading}</HeroTitle>
          {tagline && <HeroTagline style={{ color: primaryColor }}>{tagline}</HeroTagline>}
          <HeroDescription>{heroDescription}</HeroDescription>
          <CtaButton style={{ backgroundColor: primaryColor }}>{ctaButtonText}</CtaButton>
        </Container>
      </HeroSection>

      {/* Features Section */}
      {features.length > 0 && (
        <FeaturesSection>
          <Container>
            <SectionTitle>Our Features</SectionTitle>
            <FeaturesGrid>
              {features.map((feature) => (
                <FeatureCard key={feature.id}>
                  <FeatureIcon style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>
                    {feature.icon || '⭐'}
                  </FeatureIcon>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureDescription>{feature.description}</FeatureDescription>
                </FeatureCard>
              ))}
            </FeaturesGrid>
          </Container>
        </FeaturesSection>
      )}

      {/* Pricing Section */}
      {pricingPlans.length > 0 && (
        <PricingSection>
          <Container>
            <SectionTitle>Simple Pricing</SectionTitle>
            <PricingGrid>
              {pricingPlans.map((plan) => (
                <PricingCard key={plan.id} $highlighted={plan.highlighted} $primaryColor={primaryColor}>
                  {plan.highlighted && <PopularBadge style={{ backgroundColor: primaryColor }}>Popular</PopularBadge>}
                  <PlanName>{plan.name}</PlanName>
                  <PlanPrice>{plan.price}<span>/month</span></PlanPrice>
                  <FeaturesList>
                    {plan.features.map((feature, index) => (
                      <FeatureItem key={index}>✓ {feature}</FeatureItem>
                    ))}
                  </FeaturesList>
                  <PlanButton style={plan.highlighted ? { backgroundColor: primaryColor, color: 'white' } : {}}>
                    Get Started
                  </PlanButton>
                </PricingCard>
              ))}
            </PricingGrid>
          </Container>
        </PricingSection>
      )}

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <TestimonialsSection>
          <Container>
            <SectionTitle>What Our Clients Say</SectionTitle>
            <TestimonialsGrid>
              {testimonials.slice(0, 3).map((testimonial) => (
                <TestimonialCard key={testimonial.id}>
                  <TestimonialContent>"{testimonial.content}"</TestimonialContent>
                  <TestimonialAuthor>
                    <AuthorName>{testimonial.name}</AuthorName>
                    {testimonial.role && (
                      <AuthorRole>
                        {testimonial.role}{testimonial.company && ` at ${testimonial.company}`}
                      </AuthorRole>
                    )}
                  </TestimonialAuthor>
                </TestimonialCard>
              ))}
            </TestimonialsGrid>
          </Container>
        </TestimonialsSection>
      )}

      {/* Contact Section */}
      <ContactSection>
        <Container>
          <SectionTitle>Get In Touch</SectionTitle>
          <ContactGrid>
            {tenant.contact?.email && (
              <ContactItem>
                <ContactIcon style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>
                  ✉️
                </ContactIcon>
                <ContactLabel>Email</ContactLabel>
                <ContactLink href={`mailto:${tenant.contact.email}`}>{tenant.contact.email}</ContactLink>
              </ContactItem>
            )}
            {tenant.contact?.phone && (
              <ContactItem>
                <ContactIcon style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>
                  📞
                </ContactIcon>
                <ContactLabel>Phone</ContactLabel>
                <ContactLink href={`tel:${tenant.contact.phone}`}>{tenant.contact.phone}</ContactLink>
              </ContactItem>
            )}
          </ContactGrid>
        </Container>
      </ContactSection>

      {/* Footer */}
      <Footer>
        <Container>
          <FooterContent>
            <Copyright>© {new Date().getFullYear()} {businessName}. All rights reserved.</Copyright>
            {tenant.social && (
              <SocialLinks>
                {tenant.social.facebook && <SocialLink href={tenant.social.facebook}>Facebook</SocialLink>}
                {tenant.social.twitter && <SocialLink href={tenant.social.twitter}>Twitter</SocialLink>}
                {tenant.social.linkedin && <SocialLink href={tenant.social.linkedin}>LinkedIn</SocialLink>}
              </SocialLinks>
            )}
          </FooterContent>
        </Container>
      </Footer>
    </Wrapper>
  );
}

// Styled Components
const Wrapper = styled.div`
  width: 100%;
  background: #ffffff;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const HeroSection = styled.section`
  padding: 120px 0 80px;
  text-align: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
`;

const Logo = styled.img`
  height: 60px;
  margin-bottom: 20px;
`;

const HeroTitle = styled.h1`
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 16px;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 36px;
  }
`;

const HeroTagline = styled.p`
  font-size: 24px;
  font-weight: 500;
  margin-bottom: 16px;
`;

const HeroDescription = styled.p`
  font-size: 20px;
  margin-bottom: 32px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const CtaButton = styled.button`
  background: #ffffff;
  color: #667eea;
  padding: 16px 48px;
  font-size: 18px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
  }
`;

const FeaturesSection = styled.section`
  padding: 80px 0;
  background: #f8f9fa;
`;

const SectionTitle = styled.h2`
  font-size: 36px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 48px;
  color: #1a202c;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
`;

const FeatureCard = styled.div`
  text-align: center;
  padding: 24px;
`;

const FeatureIcon = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  margin: 0 auto 20px;
`;

const FeatureTitle = styled.h3`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #1a202c;
`;

const FeatureDescription = styled.p`
  font-size: 16px;
  color: #4a5568;
  line-height: 1.6;
`;

const PricingSection = styled.section`
  padding: 80px 0;
`;

const PricingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
  max-width: 900px;
  margin: 0 auto;
`;

const PricingCard = styled.div<{ $highlighted?: boolean; $primaryColor: string }>`
  border: ${props => props.$highlighted ? `2px solid ${props.$primaryColor}` : '1px solid #e2e8f0'};
  border-radius: 12px;
  padding: 32px;
  position: relative;
  background: white;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const PopularBadge = styled.div`
  position: absolute;
  top: -12px;
  right: 20px;
  padding: 6px 16px;
  border-radius: 20px;
  color: white;
  font-size: 14px;
  font-weight: 600;
`;

const PlanName = styled.h3`
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 16px;
  color: #1a202c;
`;

const PlanPrice = styled.div`
  font-size: 40px;
  font-weight: 700;
  margin-bottom: 24px;
  color: #1a202c;

  span {
    font-size: 16px;
    color: #4a5568;
    font-weight: 400;
  }
`;

const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px 0;
`;

const FeatureItem = styled.li`
  padding: 8px 0;
  color: #4a5568;
  font-size: 16px;
`;

const PlanButton = styled.button`
  width: 100%;
  padding: 12px;
  border: 2px solid #6366f1;
  background: white;
  color: #6366f1;
  font-size: 16px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #6366f1;
    color: white;
  }
`;

const TestimonialsSection = styled.section`
  padding: 80px 0;
  background: #f8f9fa;
`;

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
`;

const TestimonialCard = styled.div`
  background: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const TestimonialContent = styled.p`
  font-size: 16px;
  font-style: italic;
  color: #4a5568;
  margin-bottom: 20px;
  line-height: 1.6;
`;

const TestimonialAuthor = styled.div``;

const AuthorName = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #1a202c;
`;

const AuthorRole = styled.div`
  font-size: 14px;
  color: #718096;
`;

const ContactSection = styled.section`
  padding: 80px 0;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
  max-width: 600px;
  margin: 0 auto;
`;

const ContactItem = styled.div`
  text-align: center;
`;

const ContactIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  margin: 0 auto 16px;
`;

const ContactLabel = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #1a202c;
  margin-bottom: 8px;
`;

const ContactLink = styled.a`
  font-size: 16px;
  color: #6366f1;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Footer = styled.footer`
  background: #1a202c;
  color: white;
  padding: 40px 0;
`;

const FooterContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
`;

const Copyright = styled.div`
  font-size: 14px;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 20px;
`;

const SocialLink = styled.a`
  color: white;
  text-decoration: none;
  font-size: 14px;

  &:hover {
    opacity: 0.8;
  }
`;
